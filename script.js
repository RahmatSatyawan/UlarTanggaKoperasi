// Ular Tangga Koperasi - Game Controller
// Mengatur alur permainan, level kesulitan dinamis, simulasi keuangan, suara, dan leaderboard lokal

const AVATARS = ["👨‍🌾", "👩‍🍳", "👨‍🔧", "👩‍💼", "👷", "👨‍🎨"];

// Konfigurasi Tangga & Ular Berdasarkan Ukuran Papan (Persegi Sempurna)
const LADDERS_CONFIG = {
	25: { 3: 11, 8: 18, 15: 22 },
	49: { 4: 18, 9: 31, 20: 38, 28: 45 },
	100: { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 51: 67, 63: 81, 71: 91 },
};

const SNAKES_CONFIG = {
	25: { 12: 2, 19: 7, 24: 14 },
	49: { 17: 7, 34: 16, 43: 22, 48: 33 },
	100: { 17: 7, 54: 34, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 98: 79 },
};

// Konfigurasi Kotak Spesial Berdasarkan Ukuran Papan
const SPECIAL_SQUARES_CONFIG = {
	25: {
		quiz: [4, 9, 13, 21],
		wawasan: [6, 16, 23],
	},
	49: {
		quiz: [3, 13, 23, 33, 42, 47],
		wawasan: [8, 19, 27, 37, 46],
	},
	100: {
		quiz: [3, 13, 23, 33, 42, 47, 53, 65, 75, 85, 94, 99],
		wawasan: [8, 19, 27, 37, 48, 58, 69, 79, 89],
	},
};

let players = [],
	currentTurn = 0,
	gameOver = false,
	rolling = false;

let maxCells = 100; // Ukuran papan aktif (25, 49, atau 100)
let wawasanTimerId = null;
let soundEnabled = true;
let currentTheme = "default"; // "default" (KDMP - Merah) atau "knmp" (KNMP - Biru)

// Deklarasi Bank Soal & Wawasan Ter-shuffle
let shuffledQuizzes = [];
let shuffledWawasans = [];
let quizPointer = 0;
let wawasanPointer = 0;

// Fungsi Helper Pengocok (Shuffle) Array
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Format Rupiah
function formatRupiah(amount) {
	if (amount === undefined || amount === null) return "Rp 0";
	const num = typeof amount === "number" ? amount : parseFloat(amount) || 0;
	return "Rp " + num.toLocaleString("id-ID");
}

// Suara Sintetis
function playSound(soundName) {
	if (!soundEnabled) return;
	const audio = new Audio(`assets/audio/${soundName}.wav`);
	audio.volume = 0.5;
	audio.play().catch((e) => console.log("Gagal memutar audio:", e));
}

// Koordinat grid sel (dinamis terhadap maxCells untuk grid persegi)
function cellPosition(n, maxVal = 100) {
	const c = maxVal === 25 ? 5 : maxVal === 49 ? 7 : 10;
	const r = maxVal === 25 ? 5 : maxVal === 49 ? 7 : 10;

	const row = Math.floor((n - 1) / c);
	let col = (n - 1) % c;
	if (row % 2 === 1) col = c - 1 - col;
	return { gridRow: r - row, gridCol: col + 1 };
}

function cellPercent(n, maxVal = 100) {
	const p = cellPosition(n, maxVal);
	const c = maxVal === 25 ? 5 : maxVal === 49 ? 7 : 10;
	const r = maxVal === 25 ? 5 : maxVal === 49 ? 7 : 10;
	return {
		left: (p.gridCol - 0.5) * (100 / c),
		top: (p.gridRow - 0.5) * (100 / r),
	};
}

// Render sel-sel papan secara dinamis
function renderBoardCells() {
	const boardEl = document.getElementById("board");
	boardEl.innerHTML = "";

	const c = maxCells === 25 ? 5 : maxCells === 49 ? 7 : 10;
	const r = maxCells === 25 ? 5 : maxCells === 49 ? 7 : 10;
	boardEl.style.gridTemplateRows = `repeat(${r}, 1fr)`;
	boardEl.style.gridTemplateColumns = `repeat(${c}, 1fr)`;

	const activeLadders = LADDERS_CONFIG[maxCells] || {};
	const activeSnakes = SNAKES_CONFIG[maxCells] || {};
	const specials = SPECIAL_SQUARES_CONFIG[maxCells] || {
		quiz: [],
		wawasan: [],
	};

	for (let n = 1; n <= maxCells; n++) {
		const pos = cellPosition(n, maxCells);
		const div = document.createElement("div");
		div.className = "cell";
		div.style.gridArea = `${pos.gridRow} / ${pos.gridCol}`;
		div.id = "cell-" + n;
		div.innerHTML = `<span style="font-weight:bold;">${n}</span>`;

		if (activeLadders[n]) div.classList.add("ladder-start");
		if (activeSnakes[n]) div.classList.add("snake-start");
		if (specials.quiz.includes(n)) div.classList.add("q");
		if (specials.wawasan.includes(n)) div.classList.add("w");

		boardEl.appendChild(div);
	}
}

// Menggambar Tangga 3D dan Ular Wavy Slithering yang Keren
function renderOverlay() {
	const svg = document.getElementById("overlay");
	svg.innerHTML = "";
	svg.setAttribute("viewBox", "0 0 100 100");
	const ns = "http://www.w3.org/2000/svg";

	const c = maxCells === 25 ? 5 : maxCells === 49 ? 7 : 10;
	const r = maxCells === 25 ? 5 : maxCells === 49 ? 7 : 10;

	function getSvgPoint(n) {
		const p = cellPosition(n, maxCells);
		return {
			x: (p.gridCol - 0.5) * (100 / c),
			y: (p.gridRow - 0.5) * (100 / r),
		};
	}

	const activeLadders = LADDERS_CONFIG[maxCells] || {};
	const activeSnakes = SNAKES_CONFIG[maxCells] || {};

	// Gambar Tangga Kayu Cantik
	Object.entries(activeLadders).forEach(([from, to]) => {
		const a = getSvgPoint(+from),
			b = getSvgPoint(+to);
		drawSvgLadder(svg, ns, a, b);
	});

	// Gambar Ular Wavy Cantik
	Object.entries(activeSnakes).forEach(([from, to]) => {
		const a = getSvgPoint(+from), // Kepala (from)
			b = getSvgPoint(+to); // Ekor (to)
		drawSvgSnake(svg, ns, a, b);
	});
}

// Helper menggambar tangga 3D dengan rungs kayu
function drawSvgLadder(svg, ns, a, b) {
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	const len = Math.sqrt(dx * dx + dy * dy);
	if (len === 0) return;

	const ux = -dy / len;
	const uy = dx / len;

	// Lebar tangga (disesuaikan dengan ukuran sel agar proporsional)
	const w = maxCells === 25 ? 3.0 : maxCells === 49 ? 2.0 : 1.3;

	// Rail Kiri
	const r1x1 = a.x + w * ux;
	const r1y1 = a.y + w * uy;
	const r1x2 = b.x + w * ux;
	const r1y2 = b.y + w * uy;

	// Rail Kanan
	const r2x1 = a.x - w * ux;
	const r2y1 = a.y - w * uy;
	const r2x2 = b.x - w * ux;
	const r2y2 = b.y - w * uy;

	// Gambar Rail Kiri (Warna Cokelat Kayu)
	let railL = document.createElementNS(ns, "line");
	railL.setAttribute("x1", r1x1);
	railL.setAttribute("y1", r1y1);
	railL.setAttribute("x2", r1x2);
	railL.setAttribute("y2", r1y2);
	railL.setAttribute("stroke", "#855e42");
	railL.setAttribute(
		"stroke-width",
		maxCells === 25 ? "1.2" : maxCells === 49 ? "0.8" : "0.5",
	);
	railL.setAttribute("stroke-linecap", "round");
	svg.appendChild(railL);

	// Gambar Rail Kanan
	let railR = document.createElementNS(ns, "line");
	railR.setAttribute("x1", r2x1);
	railR.setAttribute("y1", r2y1);
	railR.setAttribute("x2", r2x2);
	railR.setAttribute("y2", r2y2);
	railR.setAttribute("stroke", "#855e42");
	railR.setAttribute(
		"stroke-width",
		maxCells === 25 ? "1.2" : maxCells === 49 ? "0.8" : "0.5",
	);
	railR.setAttribute("stroke-linecap", "round");
	svg.appendChild(railR);

	// Gambar Rungs (Anak Tangga warna Emas Cerah)
	const numRungs = Math.max(
		3,
		Math.floor(len / (maxCells === 25 ? 8 : maxCells === 49 ? 6 : 4.5)),
	);
	for (let i = 1; i < numRungs; i++) {
		const t = i / numRungs;
		const p1x = r1x1 + t * (r1x2 - r1x1);
		const p1y = r1y1 + t * (r1y2 - r1y1);
		const p2x = r2x1 + t * (r2x2 - r2x1);
		const p2y = r2y1 + t * (r2y2 - r2y1);

		let rung = document.createElementNS(ns, "line");
		rung.setAttribute("x1", p1x);
		rung.setAttribute("y1", p1y);
		rung.setAttribute("x2", p2x);
		rung.setAttribute("y2", p2y);
		rung.setAttribute("stroke", "#f39c12");
		rung.setAttribute(
			"stroke-width",
			maxCells === 25 ? "1.0" : maxCells === 49 ? "0.6" : "0.4",
		);
		svg.appendChild(rung);
	}
}

// Helper menggambar ular berkelok-kelok (wavy slithering) dengan kepala & mata
function drawSvgSnake(svg, ns, a, b) {
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	const len = Math.sqrt(dx * dx + dy * dy);
	if (len === 0) return;

	const ux = -dy / len;
	const uy = dx / len;

	const numSegments = 20;
	let points = [];

	for (let i = 0; i <= numSegments; i++) {
		const t = i / numSegments;
		const lx = a.x + t * dx;
		const ly = a.y + t * dy;

		// Wave berkelok menggunakan sin-wave dengan amplitude mengecil di ekor
		const waveFreq = 2.5 * 2 * Math.PI;
		const waveAmp =
			(maxCells === 25 ? 4.5 : maxCells === 49 ? 3.0 : 2.0) *
			Math.sin(t * Math.PI);
		const offset = Math.sin(t * waveFreq) * waveAmp;

		const sx = lx + offset * ux;
		const sy = ly + offset * uy;
		points.push(`${sx},${sy}`);
	}

	// Gambar Badan Ular (Warna Merah Coral Tebal)
	let body = document.createElementNS(ns, "polyline");
	body.setAttribute("points", points.join(" "));
	body.setAttribute("stroke", "#e74c3c");
	body.setAttribute(
		"stroke-width",
		maxCells === 25 ? "2.5" : maxCells === 49 ? "1.8" : "1.2",
	);
	body.setAttribute("fill", "none");
	body.setAttribute("stroke-linecap", "round");
	body.setAttribute("stroke-linejoin", "round");
	svg.appendChild(body);

	// Gambar Kepala Ular (Lingkaran Merah Tua di Titik Mulai A)
	const headRadius = maxCells === 25 ? "3.5" : maxCells === 49 ? "2.5" : "1.7";
	let head = document.createElementNS(ns, "circle");
	head.setAttribute("cx", a.x);
	head.setAttribute("cy", a.y);
	head.setAttribute("r", headRadius);
	head.setAttribute("fill", "#c0392b");
	svg.appendChild(head);

	// Gambar Mata Ular (Kuning bersinar)
	const eyeOffset = maxCells === 25 ? 1.0 : maxCells === 49 ? 0.7 : 0.4;
	const eyeRadius = maxCells === 25 ? "0.8" : maxCells === 49 ? "0.6" : "0.35";

	let eye1 = document.createElementNS(ns, "circle");
	eye1.setAttribute("cx", a.x - eyeOffset * ux + 0.3 * (dx / len));
	eye1.setAttribute("cy", a.y - eyeOffset * uy + 0.3 * (dy / len));
	eye1.setAttribute("r", eyeRadius);
	eye1.setAttribute("fill", "#f1c40f");
	svg.appendChild(eye1);

	let eye2 = document.createElementNS(ns, "circle");
	eye2.setAttribute("cx", a.x + eyeOffset * ux + 0.3 * (dx / len));
	eye2.setAttribute("cy", a.y + eyeOffset * uy + 0.3 * (dy / len));
	eye2.setAttribute("r", eyeRadius);
	eye2.setAttribute("fill", "#f1c40f");
	svg.appendChild(eye2);
}

// Mengatur posisi token
function setTokenPos(player, n, mode = "snap") {
	const pct = cellPercent(Math.max(1, Math.min(maxCells, n)), maxCells);
	const offsets = [
		[-10, -10],
		[10, -10],
		[-10, 10],
		[10, 10],
	];
	const off = offsets[players.indexOf(player) % 4];

	player.el.classList.remove("step", "sliding");
	void player.el.offsetWidth; // trigger reflow
	if (mode === "step") player.el.classList.add("step");
	if (mode === "slide") player.el.classList.add("sliding");

	player.el.style.left = `calc(${pct.left}% + ${off[0]}px)`;
	player.el.style.top = `calc(${pct.top}% + ${off[1]}px)`;
}

// Fungsi merender token default pada kotak nomor 1 sebelum permainan dimulai
function setupDefaultTokens(count) {
	players = [];
	document.getElementById("tokensLayer").innerHTML = "";
	for (let i = 0; i < count; i++) {
		let p = {
			name: `Anggota ${i + 1}`,
			avatar: AVATARS[i % AVATARS.length],
			pos: 1,
			el: document.createElement("div"),
		};
		p.el.className = "token";
		p.el.textContent = p.avatar;
		p.el.style.zIndex = 10 + i;
		document.getElementById("tokensLayer").appendChild(p.el);
		players.push(p);
		setTokenPos(p, 1, "snap");
	}
}

// Setup input nama pemain
document.getElementById("playerCount").addEventListener("change", function () {
	const el = document.getElementById("playerInputs");
	el.innerHTML = "";
	for (let i = 0; i < this.value; i++) {
		el.innerHTML += `
      <div class="player-input" style="display:flex; gap:6px; margin-bottom:8px;">
        <select id="pavatar-${i}" style="width: 70px;">
          ${AVATARS.map((av, idx) => `<option ${idx === i ? "selected" : ""}>${av}</option>`).join("")}
        </select>
        <input type="text" placeholder="Anggota ${i + 1}" id="pname-${i}" style="flex:1;" value="Anggota ${i + 1}">
      </div>
    `;
	}
	setupDefaultTokens(parseInt(this.value));
});

// Awal Permainan
document.getElementById("startBtn").addEventListener("click", () => {
	const count = document.getElementById("playerCount").value;
	players = [];
	document.getElementById("tokensLayer").innerHTML = "";

	// Set ukuran papan dinamis berdasarkan pilihan tingkat kesulitan
	maxCells = parseInt(document.getElementById("difficultySelect").value) || 100;

	for (let i = 0; i < count; i++) {
		let p = {
			name: document.getElementById(`pname-${i}`)?.value || `Anggota ${i + 1}`,
			avatar:
				document.getElementById(`pavatar-${i}`)?.value ||
				AVATARS[i % AVATARS.length],
			pos: 1,
			pokok: 100000,
			wajib: 20000,
			sukarela: 10000,
			pinjaman: 0,
			shu: 15000,
			el: document.createElement("div"),
		};
		p.el.className = "token";
		p.el.textContent = p.avatar;
		p.el.style.zIndex = 10 + i;
		document.getElementById("tokensLayer").appendChild(p.el);
		players.push(p);
		setTokenPos(p, 1, "snap");
	}

	currentTurn = 0;
	gameOver = false;
	rolling = false;

	// Set Tema Visual & Mode Sektor
	currentTheme = document.getElementById("themeSelect").value;
	if (currentTheme === "knmp") {
		document.body.classList.add("theme-knmp");
		document.getElementById("modeBadge").textContent = "KNMP";
	} else {
		document.body.classList.remove("theme-knmp");
		document.getElementById("modeBadge").textContent = "KDMP";
	}

	// Buat Deck Acak (Shuffle) untuk Sesi Ini
	const baseQuiz = [...GENERAL_QUIZ, ...(currentTheme === "knmp" ? KNMP_QUIZ : KDMP_QUIZ)];
	shuffledQuizzes = shuffleArray(baseQuiz);
	quizPointer = 0;

	const baseWawasan = currentTheme === "knmp" ? WAWASAN_KNMP : WAWASAN_KDMP;
	shuffledWawasans = shuffleArray(baseWawasan);
	wawasanPointer = 0;

	document.getElementById("setupPanel").style.display = "none";
	document.getElementById("playPanel").style.display = "block";
	document.getElementById("dicePanel").style.display = "block";
	document.getElementById("logPanel").style.display = "flex";
	document.getElementById("legendPanel").style.display = "block";

	renderBoardCells();
	renderOverlay();
	updatePlayerList();

	const diffLabel =
		maxCells === 25
			? "Mudah (25 Kotak)"
			: maxCells === 49
				? "Sedang (49 Kotak)"
				: "Sulit (100 Kotak)";
	logMsg(
		`Sesi dimulai! Tingkat Kesulitan: <b>${diffLabel}</b>. Semua anggota menyetorkan Simpanan Pokok Rp 100.000.`,
	);
	updateTurnUI();
});

// Update daftar pemain di sidebar
function updatePlayerList() {
	const listEl = document.getElementById("playerList");
	listEl.innerHTML = "";
	players.forEach((p, idx) => {
		const activeClass = idx === currentTurn && !gameOver ? "active" : "";
		const totalAssets = p.pokok + p.wajib + p.sukarela + p.shu - p.pinjaman;

		const div = document.createElement("div");
		div.className = `player-card ${activeClass}`;
		div.style.cursor = "pointer";
		div.title = "Klik untuk membuka Buku Rekening";
		div.innerHTML = `
      <div style="font-size: 20px; margin-right: 8px;">${p.avatar}</div>
      <div style="flex:1;">
        <div class="pname">${p.name}</div>
        <div class="pscore" style="font-size: 11px;">SHU: <strong style="color:var(--accent-gold);">${formatRupiah(p.shu)}</strong></div>
      </div>
      <div style="font-size: 10px; color: var(--cream-dim); text-align:right;">
        Sel: ${p.pos}<br>
        Aset: ${formatRupiah(totalAssets)}
      </div>
    `;

		div.addEventListener("click", () => {
			openRekening(p);
		});
		listEl.appendChild(div);
	});
}

// Buka Rekening
function openRekening(p) {
	document.getElementById("rekName").textContent = p.name + " " + p.avatar;
	document.getElementById("rekPokok").textContent = formatRupiah(p.pokok);
	document.getElementById("rekWajib").textContent = formatRupiah(p.wajib);
	document.getElementById("rekSukarela").textContent = formatRupiah(p.sukarela);
	document.getElementById("rekPinjaman").textContent = formatRupiah(p.pinjaman);
	document.getElementById("rekSHU").textContent = formatRupiah(p.shu);
	document.getElementById("rekeningBackdrop").classList.add("show");
}

document.getElementById("rekeningClose").addEventListener("click", () => {
	document.getElementById("rekeningBackdrop").classList.remove("show");
});

function updateTurnUI() {
	if (gameOver) return;
	const p = players[currentTurn];
	document.getElementById("turnChip").textContent =
		`GILIRAN: ${p.name.toUpperCase()}`;
	document.getElementById("turnIndicator").textContent =
		`Giliran ${p.avatar} ${p.name} (Sel ${p.pos} / ${maxCells})`;
}

// Lempar Dadu dengan Animasi Perubahan Angka Cepat
document.getElementById("rollBtn").addEventListener("click", () => {
	if (rolling || gameOver) return;
	rolling = true;
	document.getElementById("dice").classList.add("rolling");
	playSound("dice_roll");

	// Jalankan interval pergantian angka dadu secara cepat selama rolling
	let tickCount = 0;
	const rollInterval = setInterval(() => {
		const tempVal = Math.floor(Math.random() * 6) + 1;
		showDicePips(tempVal);
		tickCount++;
	}, 50);

	setTimeout(() => {
		clearInterval(rollInterval); // Hentikan animasi angka cepat
		document.getElementById("dice").classList.remove("rolling");

		let steps = Math.floor(Math.random() * 6) + 1;
		showDicePips(steps);

		let p = players[currentTurn];
		logMsg(`${p.avatar} ${p.name} mengocok dadu: <b>${steps}</b>`);

		let currentStep = 0;

		function moveStep() {
			if (currentStep < steps && p.pos < maxCells) {
				p.pos++;
				currentStep++;
				setTokenPos(p, p.pos, "step");
				playSound("dice_roll");
				setTimeout(moveStep, 150);
			} else {
				checkSquare(p);
			}
		}
		moveStep();
	}, 600);
});

// Tampilkan titik dadu
function showDicePips(n) {
	const pips = {
		1: [5],
		2: [3, 7],
		3: [3, 5, 7],
		4: [1, 3, 7, 9],
		5: [1, 3, 5, 7, 9],
		6: [1, 3, 4, 6, 7, 9],
	};

	for (let i = 1; i <= 9; i++) {
		const pipEl = document.getElementById("p" + i);
		if (pips[n] && pips[n].includes(i)) {
			pipEl.classList.add("on");
		} else {
			pipEl.classList.remove("on");
		}
	}
}

// Cek Kotak Papan
function checkSquare(p) {
	const activeLadders = LADDERS_CONFIG[maxCells] || {};
	const activeSnakes = SNAKES_CONFIG[maxCells] || {};
	const specials = SPECIAL_SQUARES_CONFIG[maxCells] || {
		quiz: [],
		wawasan: [],
	};

	if (p.pos >= maxCells) {
		p.shu += 100000;
		logMsg(
			`🏆 ${p.avatar} ${p.name} adalah anggota pertama yang mencapai Kotak Akhir ${maxCells}! Bonus SHU Rp 100.000.`,
		);
		triggerWin();
		return;
	}

	// Tangga
	if (activeLadders[p.pos]) {
		const next = activeLadders[p.pos];
		logMsg(
			`📈 ${p.avatar} ${p.name} mendarat di tangga sel ${p.pos}! Investasi kolektif sukses, melaju ke sel ${next} (+Rp 50.000 SHU).`,
		);
		p.pos = next;
		p.shu += 50000;
		setTimeout(() => {
			setTokenPos(p, p.pos, "slide");
			playSound("ladder_up");
			updatePlayerList();
			if (p.pos >= maxCells) {
				triggerWin();
			} else {
				finishTurn();
			}
		}, 400);
		return;
	}

	// Ular
	if (activeSnakes[p.pos]) {
		const next = activeSnakes[p.pos];
		logMsg(
			`📉 ${p.avatar} ${p.name} mendarat di ular sel ${p.pos}! Kendala operasional, mundur ke sel ${next} (Mengambil pinjaman darurat Rp 50.000).`,
		);
		p.pos = next;
		p.pinjaman += 50000;
		p.shu = Math.max(0, p.shu - 20000);
		setTimeout(() => {
			setTokenPos(p, p.pos, "slide");
			playSound("snake_down");
			updatePlayerList();
			finishTurn();
		}, 400);
		return;
	}

	// Kuis Koperasi
	if (specials.quiz.includes(p.pos)) {
		openQuiz(p);
		return;
	}

	// Wawasan
	if (specials.wawasan.includes(p.pos)) {
		openWawasan(p);
		return;
	}

	// Kotak Biasa
	p.wajib += 5000;
	logMsg(`${p.avatar} ${p.name} mengiur Simpanan Wajib rutin Rp 5.000.`);
	updatePlayerList();
	finishTurn();
}

function finishTurn() {
	rolling = false;
	nextTurn();
	updateTurnUI();
}

function nextTurn() {
	currentTurn = (currentTurn + 1) % players.length;
}

function logMsg(html) {
	const logEl = document.getElementById("log");
	logEl.innerHTML = `<div>${html}</div>` + logEl.innerHTML;
}

// Tombol suara
document.getElementById("soundToggle").addEventListener("click", () => {
	soundEnabled = !soundEnabled;
	document.getElementById("soundToggle").textContent = soundEnabled
		? "🔊 Suara"
		: "🔇 Bisu";
	document
		.getElementById("soundToggle")
		.classList.toggle("muted", !soundEnabled);
});

// MODUL MUSIK BACKGROUND (LOCAL AUDIO)
let bgMusic = null;
let musicEnabled = false;

function initBgMusic() {
	bgMusic = new Audio("assets/audio/bg_music.m4a");
	bgMusic.loop = true;
	bgMusic.volume = 0.35;
}

// Tombol kontrol musik (Toggle On / Off)
const musicToggleBtn = document.getElementById("musicToggle");
if (musicToggleBtn) {
	musicToggleBtn.addEventListener("click", () => {
		if (!bgMusic) {
			initBgMusic();
		}
		musicEnabled = !musicEnabled;
		if (musicEnabled) {
			musicToggleBtn.textContent = "🎵 Musik: On";
			musicToggleBtn.classList.add("active");
			bgMusic.play().catch((e) => console.log("Gagal memutar musik:", e));
		} else {
			musicToggleBtn.textContent = "🎵 Musik: Off";
			musicToggleBtn.classList.remove("active");
			bgMusic.pause();
		}
	});
}

// Reset Sesi Game (Custom Modal)
document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("confirmBackdrop").classList.add("show");
});

document.getElementById("confirmCancel").addEventListener("click", () => {
  document.getElementById("confirmBackdrop").classList.remove("show");
});

document.getElementById("confirmYes").addEventListener("click", () => {
  location.reload();
});

// MODUL KUIS KOPERASI
function openQuiz(player) {
	if (shuffledQuizzes.length === 0 || quizPointer >= shuffledQuizzes.length) {
		const baseQuiz = [...GENERAL_QUIZ, ...(currentTheme === "knmp" ? KNMP_QUIZ : KDMP_QUIZ)];
		shuffledQuizzes = shuffleArray(baseQuiz);
		quizPointer = 0;
	}
	const quiz = shuffledQuizzes[quizPointer++];

	document.getElementById("quizQuestion").textContent = quiz.q;
	const optionsEl = document.getElementById("quizOptions");
	optionsEl.innerHTML = "";

	const feedbackEl = document.getElementById("quizFeedback");
	feedbackEl.style.display = "none";
	feedbackEl.className = "feedback";

	const continueBtn = document.getElementById("quizContinue");
	continueBtn.style.display = "none";

	document.getElementById("quizBackdrop").classList.add("show");

	quiz.o.forEach((optText, idx) => {
		const btn = document.createElement("button");
		btn.className = "opt";
		btn.textContent = optText;

		btn.onclick = () => {
			Array.from(optionsEl.children).forEach((b) => (b.disabled = true));

			if (idx === quiz.a) {
				btn.classList.add("correct");
				feedbackEl.innerHTML = `🎉 <b>BENAR!</b> Anda mendapatkan tambahan Simpanan Sukarela Rp 50.000 dan SHU Rp 20.000.`;
				feedbackEl.className = "feedback show correct-text";
				feedbackEl.style.color = "#27ae60";
				player.sukarela += 50000;
				player.shu += 20000;
				playSound("correct");
			} else {
				btn.classList.add("wrong");
				optionsEl.children[quiz.a].classList.add("correct");
				feedbackEl.innerHTML = `❌ <b>SALAH!</b> Jawaban benar: <i>${quiz.o[quiz.a]}</i>. SHU dipotong Rp 20.000 untuk perbaikan risiko.`;
				feedbackEl.className = "feedback show wrong-text";
				feedbackEl.style.color = "#c0392b";
				player.shu = Math.max(0, player.shu - 20000);
				playSound("wrong");
			}

			feedbackEl.style.display = "block";
			updatePlayerList();
			continueBtn.style.display = "inline-block";
		};
		optionsEl.appendChild(btn);
	});

	continueBtn.onclick = () => {
		document.getElementById("quizBackdrop").classList.remove("show");
		finishTurn();
	};
}

// MODUL WAWASAN
function openWawasan(player) {
	const btn = document.getElementById("wawasanContinue");
	const prog = document.getElementById("wawasanProgress");
	const textEl = document.getElementById("wawasanText");

	btn.disabled = true;
	btn.onclick = null;
	clearInterval(wawasanTimerId);

	if (shuffledWawasans.length === 0 || wawasanPointer >= shuffledWawasans.length) {
		const baseWawasan = currentTheme === "knmp" ? WAWASAN_KNMP : WAWASAN_KDMP;
		shuffledWawasans = shuffleArray(baseWawasan);
		wawasanPointer = 0;
	}
	const wawasan = shuffledWawasans[wawasanPointer++];
	textEl.innerHTML = wawasan;

	document.getElementById("wawasanBackdrop").classList.add("show");

	prog.style.transition = "none";
	prog.style.width = "0%";
	setTimeout(() => {
		prog.style.transition = "width 10s linear";
		prog.style.width = "100%";
	}, 50);

	let timeLeft = 10;
	btn.textContent = `Membaca… ${timeLeft}s`;

	wawasanTimerId = setInterval(() => {
		timeLeft--;
		if (timeLeft > 0) {
			btn.textContent = `Membaca… ${timeLeft}s`;
		} else {
			clearInterval(wawasanTimerId);
			btn.textContent = "Lanjut · +Rp 30.000 Tabungan Sukarela 💡";
			btn.disabled = false;
			playSound("correct");

			btn.onclick = () => {
				document.getElementById("wawasanBackdrop").classList.remove("show");
				player.sukarela += 30000;
				player.shu += 10000;
				logMsg(
					`💡 ${player.avatar} ${player.name} menyerap wawasan digitalisasi koperasi desa dan memperoleh tambahan Rp 30.000.`,
				);
				updatePlayerList();
				finishTurn();
			};
		}
	}, 1000);
}

// KEMENANGAN & LEADERBOARD
function triggerWin() {
	gameOver = true;
	playSound("win");

	const sorted = [...players].sort((a, b) => b.shu - a.shu);
	const winner = sorted[0];

	document.getElementById("winTitle").innerHTML =
		`Selamat kepada <b>${winner.name} ${winner.avatar}</b>!<br>Sebagai Anggota dengan SHU Tertinggi periode ini.`;

	const scoreEl = document.getElementById("scoreboard");
	scoreEl.innerHTML = `<h4>Laporan Keuangan Akhir:</h4>`;
	sorted.forEach((p, idx) => {
		const totalAssets = p.pokok + p.wajib + p.sukarela + p.shu - p.pinjaman;
		scoreEl.innerHTML += `
      <div style="display:flex; justify-content:space-between; margin-bottom: 6px; font-size:13px; border-bottom:1px solid rgba(128,128,128,0.2); padding-bottom:4px;">
        <span><b>#${idx + 1}</b> ${p.avatar} ${p.name} (Sel ${p.pos})</span>
        <span>SHU: <b>${formatRupiah(p.shu)}</b> | Aset: <b>${formatRupiah(totalAssets)}</b></span>
      </div>
    `;
	});

	document.getElementById("winBackdrop").classList.add("show");
	saveLeaderboardRecord(winner.name, winner.shu);
}

function saveLeaderboardRecord(name, shu) {
	let records = [];
	try {
		records = JSON.parse(localStorage.getItem("simkopdes_records")) || [];
	} catch (e) {
		records = [];
	}

	records.push({
		name: name,
		shu: shu,
		date: new Date().toLocaleDateString("id-ID"),
	});

	records.sort((a, b) => b.shu - a.shu);
	records = records.slice(0, 5);

	localStorage.setItem("simkopdes_records", JSON.stringify(records));
	renderLeaderboard();
}

function renderLeaderboard() {
	const listEl = document.getElementById("leaderboardList");
	if (!listEl) return;
	let records = [];
	try {
		records = JSON.parse(localStorage.getItem("simkopdes_records")) || [];
	} catch (e) {
		records = [];
	}

	if (records.length === 0) {
		listEl.innerHTML = `<p style="font-size:11px;color:var(--cream-dim);margin:0;text-align:center;">Belum ada rekor tercatat</p>`;
		return;
	}

	listEl.innerHTML = records
		.map(
			(rec, idx) => `
    <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px; padding:3px 6px; background:rgba(0,0,0,0.2); border-radius:4px;">
      <span><b>${idx + 1}.</b> ${rec.name}</span>
      <span style="color:var(--accent-gold); font-weight:bold;">${formatRupiah(rec.shu)} <span style="font-size:9px; font-weight:normal; color:#ccc;">(${rec.date})</span></span>
    </div>
  `,
		)
		.join("");
}

document.getElementById("playAgainBtn").addEventListener("click", () => {
	document.getElementById("winBackdrop").classList.remove("show");
	location.reload();
});

// Inisialisasi Segmented Controls (Toggle Selector)
function initToggles() {
	// Theme Toggle
	const themeButtons = document.querySelectorAll(
		"#themeToggleGroup .segment-btn",
	);
	themeButtons.forEach((btn) => {
		btn.addEventListener("click", () => {
			themeButtons.forEach((b) => b.classList.remove("active"));
			btn.classList.add("active");
			const val = btn.getAttribute("data-value");
			document.getElementById("themeSelect").value = val;
			document.getElementById("modeBadge").textContent = (val === "knmp") ? "KNMP" : "KDMP";

			// Ubah tema visual body seketika
			if (val === "knmp") {
				document.body.classList.add("theme-knmp");
			} else {
				document.body.classList.remove("theme-knmp");
			}
		});
	});

	// Difficulty Toggle
	const diffButtons = document.querySelectorAll(
		"#difficultyToggleGroup .segment-btn",
	);
	diffButtons.forEach((btn) => {
		btn.addEventListener("click", () => {
			diffButtons.forEach((b) => b.classList.remove("active"));
			btn.classList.add("active");
			const val = btn.getAttribute("data-value");
			document.getElementById("difficultySelect").value = val;

			// Update maxCells dan render ulang papan seketika!
			maxCells = parseInt(val) || 100;
			renderBoardCells();
			renderOverlay();

			// Kembalikan token ke kotak 1 sesuai jumlah pemain aktif
			const playerCountEl = document.getElementById("playerCount");
			if (playerCountEl) {
				setupDefaultTokens(parseInt(playerCountEl.value));
			}
		});
	});
}

// Inisialisasi awal aman (menangani DOMContentLoaded yang mungkin sudah terpicu)
function initAll() {
	try {
		initToggles();
	} catch (e) {
		console.error("Error in initToggles:", e);
	}

	try {
		renderLeaderboard();
	} catch (e) {
		console.error("Error in renderLeaderboard:", e);
	}

	// Baca nilai toggle default dari HTML (biasanya 100 kotak)
	const diffSelect = document.getElementById("difficultySelect");
	if (diffSelect) {
		maxCells = parseInt(diffSelect.value) || 100;
	}

	try {
		const playerCountEl = document.getElementById("playerCount");
		if (playerCountEl) {
			playerCountEl.dispatchEvent(new Event("change"));
		}
	} catch (e) {
		console.error("Error in playerCount change dispatch:", e);
	}

	try {
		renderBoardCells();
	} catch (e) {
		console.error("Error in renderBoardCells:", e);
	}

	try {
		renderOverlay();
	} catch (e) {
		console.error("Error in renderOverlay:", e);
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initAll);
} else {
	initAll();
}
