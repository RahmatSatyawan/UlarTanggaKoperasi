# 🎲 Ular Tangga Koperasi

**Media Edukasi Interaktif tentang Koperasi Indonesia**

Ular Tangga Koperasi adalah aplikasi pembelajaran gamifikasi yang menggabungkan permainan tradisional "Ular Tangga" dengan kuis dan wawasan mendalam tentang sistem koperasi di Indonesia, khususnya **Koperasi Desa Merah Putih (KDMP)** dan **Koperasi Nelayan Merah Putih (KNMP)**.

---

## 🎯 Fitur Utama

### 1. **Mode Permainan Dual Sektor**

- **KDMP (Koperasi Desa Merah Putih)** - Fokus pada koperasi pertanian dan swasembada pangan
- **KNMP (Koperasi Nelayan Merah Putih)** - Fokus pada koperasi perikanan dan maritim

### 2. **Sistem Kuis Interaktif**

- **Soal Umum Koperasi** (200+ pertanyaan) - Konsep dasar perkoperasian universal
- **Soal Khusus KDMP** (30+ pertanyaan) - Topik agrikultur, lumbung pangan, unit usaha pertanian
- **Soal Khusus KNMP** (25+ pertanyaan) - Topik perikanan, SPBN, cold storage, nelayan modern
- Sistem penilaian otomatis dengan umpan balik instan

### 3. **Jendela Wawasan**

Konten edukatif mendalam yang mencakup:

- Strategi bisnis koperasi (Build by Self, Acquisition, Partnership)
- Manajemen keuangan (SHU, Cash Flow, NPV, BEP, PEARLS)
- Struktur organisasi dan tata kelola koperasi
- Kisah sukses dan model bisnis konsolidator

### 4. **Gamifikasi Penuh**

- Papan permainan dinamis dengan tangga (maju) dan ular (mundur)
- Sistem poin SHU (Sisa Hasil Usaha) yang terakumulasi
- Buku rekening virtual untuk melacak simpanan dan pinjaman anggota
- Papan rekor (leaderboard) untuk kompetisi sehat antar pemain
- Event random untuk dinamika permainan

### 5. **Kontrol Audio-Visual**

- Toggle musik latar dan efek suara
- Animasi dadu yang responsif
- Desain UI yang terinspirasi identitas merah-putih koperasi Indonesia

---

## 🛠️ Teknologi

- **HTML5** - Struktur markup semantik
- **CSS3** - Styling responsif dengan CSS variables untuk tema dinamis
- **JavaScript Vanilla** - Logic permainan, quiz engine, dan data management
- **SVG** - Rendering papan permainan dan overlay dinamis
- **Web Audio API** - Pemutaran sound effects dan musik

---

## 📁 Struktur File

```
UlarTangga/
├── index.html              # Halaman utama permainan
├── wawasan.html           # Halaman library wawasan penuh
├── about.html             # Halaman tentang proyek
├── pengembangan.html      # Halaman roadmap pengembangan
│
├── style.css              # Stylesheet utama dengan CSS variables
├── script.js              # Logic permainan, quiz handler, rendering
├── dataset.js             # Bank soal kuis dan konten wawasan
│
├── assets/
│   ├── audio/
│   │   ├── bg_music.m4a         # Musik latar ambient
│   │   ├── dice_roll.wav        # Efek suara dadu
│   │   ├── ladder_up.wav        # Efek suara naik tangga
│   │   ├── snake_down.wav       # Efek suara turun ular
│   │   ├── correct.wav          # Efek jawaban benar
│   │   └── wrong.wav            # Efek jawaban salah
│   │
│   └── images/
│       ├── koperasi_bg.jpg              # Background papan utama
│       ├── koperasi_bg_wawasan.jpg      # Background halaman wawasan
│       ├── koperasi_bg_about.jpg        # Background halaman about
│       └── koperasi_bg_pengembangan.jpg # Background halaman roadmap
│
└── README.md              # File ini
```

---

## 🎮 Mekanika Permainan

### Setup Awal

1. Pilih mode sektor koperasi (KDMP atau KNMP)
2. Tentukan tingkat kesulitan: Mudah (25), Sedang (49), Sulit (100)
3. Masukkan jumlah pemain (2-4) dan nama setiap pemain
4. Klik "Mulai Permainan"

### Alur Permainan

1. **Lempar Dadu** - Pemain secara bergantian melempar dadu
2. **Jalankan Token** - Token pemain bergerak sesuai angka dadu
3. **Selesaikan Kuis** - Jika mendarat di kotak kuis (emas), jawab pertanyaan koperasi
   - ✅ Jawaban benar → tetap di kotak, dapat bonus SHU
   - ❌ Jawaban salah → kembali 3 kotak, kehilangan SHU
4. **Manfaatkan Wawasan** - Kotak wawasan (biru) memberikan pengetahuan bonus
5. **Naik Tangga / Turun Ular** - Event special yang bergerak otomatis sesuai peta
6. **Cek Rekening** - Pantau simpanan, pinjaman, dan akumulasi SHU Anda

### Kondisi Menang

- Pemain pertama yang mencapai kotak **100** dengan **total SHU tertinggi** menjadi pemenang
- Sistem perangkingan berdasarkan:
  - Jumlah SHU terkumpul
  - Kecepatan mencapai finish
  - Bonus dari jawaban kuis

---

## 📊 Konten Kuis & Wawasan

### Bank Soal (dataset.js)

#### GENERAL_QUIZ (Soal Umum - 25 soal)

Mencakup:

- Sejarah koperasi Indonesia (Mohammad Hatta, Rochdale, Raiffeisen)
- Prinsip-prinsip koperasi universal
- Struktur organisasi dan tata kelola
- Manajemen keuangan (SHU, Modal Sendiri, Simpanan)
- Indikator kesehatan koperasi (PEARLS)
- Model bisnis dan strategi pengembangan

#### KDMP_QUIZ (Soal Koperasi Desa - 30 soal)

Fokus pada:

- Unit usaha pertanian (Saprodi, Waserda, Lumbung Pangan)
- Sistem rantai pasok agrikultur
- Teknologi lumbung digital
- Efisiensi alat bersama (traktor, mesin, drone)
- Target 80.000 KDMP (Inpres No. 9 Tahun 2025)
- Model Koperasi Multi Pihak (KMP)
- Strategi bisnis D2C dan B2B
- Evaluasi kelayakan proyek (BEP, NPV, ROI)

#### KNMP_QUIZ (Soal Koperasi Nelayan - 25 soal)

Fokus pada:

- Unit SPBN (Solar bersubsidi)
- Cold storage dan pengawetan ikan
- Platform e-TPI (Tempat Pelelangan Ikan elektronik)
- Kredit alat tangkap ramah lingkungan
- Asuransi nelayan dan dana solidaritas
- Strategi konsolidator vs tengkulak
- Manajemen biaya produksi maritim
- Aplikasi Core Banking dan POS

#### Wawasan KDMP & KNMP

Insights mendalam dengan penjelasan teknis tentang:

- Strategi pengembangan usaha
- Manajemen keuangan operasional
- Inovasi digital dan teknologi
- Best practices dari koperasi sukses
- Integrasi dengan kebijakan pemerintah

---

## 🚀 Cara Menggunakan

### 1. Membuka Aplikasi

Buka file `index.html` di browser modern (Chrome, Firefox, Safari, Edge)

### 2. Navigasi Halaman

- **Papan Utama** - Permainan interaktif
- **Materi Wawasan** - Library lengkap konten edukatif
- **Tentang** - Informasi proyek, tim, dan konteks Hackathon Koperasi
- **Pengembangan** - Roadmap fitur masa depan

### 3. Setting Permainan

- Gunakan segmented control untuk memilih mode dan tingkat kesulitan
- Input nama pemain di form yang tersedia
- Klik "Mulai Permainan" untuk memulai sesi

### 4. Gameplay Tips

- Dengarkan audio untuk pengalaman immersive (aktifkan suara)
- Baca wawasan dengan seksama untuk memperdalam pengetahuan
- Pantau buku rekening untuk strategi finansial
- Perhatikan leaderboard untuk kompetisi antar pemain

---

## 📖 Panduan Soal & Jawaban

Semua soal dan jawaban tersimpan dalam format JSON di `dataset.js`:

```javascript
{
  q: "Pertanyaan koperasi",
  o: ["Opsi A", "Opsi B", "Opsi C"],
  a: 0  // Indeks jawaban benar (0 = Opsi A, 1 = Opsi B, dst)
}
```

**Cara Menambah Soal:**

1. Edit file `dataset.js`
2. Tambahkan object soal ke array `GENERAL_QUIZ`, `KDMP_QUIZ`, atau `KNMP_QUIZ`
3. Simpan file dan reload halaman permainan

---

## 💾 Penyimpanan Data

- **Local Storage** - Data pemain sesi saat ini (nama, skor, posisi token)
- **Leaderboard** - Rekor skor tertinggi tersimpan di browser lokal
- **Tidak Ada Server** - Aplikasi berjalan 100% client-side (offline-first)

---

## 🎨 Customization

### Mengubah Warna Tema

Edit variabel CSS di `style.css`:

```css
:root {
	--accent-leaf: #2ecc71; /* Warna tangga (hijau) */
	--accent-terracotta: #e74c3c; /* Warna ular (merah) */
	--accent-gold: #f39c12; /* Warna kuis */
	--accent-insight: #3498db; /* Warna wawasan (biru) */
	/* ... variabel lainnya */
}
```

### Menambah Musik / Sound Effect

1. Tambahkan file audio ke folder `assets/audio/`
2. Update referensi di `script.js` pada objek `sounds`

---

## 🤝 Kontribusi

### Cara Berkontribusi

1. **Tambah Soal** - Edit `dataset.js` dengan soal baru yang akurat
2. **Perbaiki Wawasan** - Update konten di `WAWASAN_KDMP` atau `WAWASAN_KNMP`
3. **Laporkan Bug** - Dokumentasikan error atau behavior tidak diinginkan
4. **Saran Fitur** - Lihat halaman "Pengembangan" untuk roadmap

### Standar Kualitas

- Soal harus akurat berdasarkan regulasi terbaru (UU No. 25/1992, Inpres No. 9/2025)
- Jawaban benar hanya 1 dari 3 opsi
- Opsi salah harus plausibel untuk membuat soal lebih menantang
- Wawasan harus terverifikasi dan memiliki konteks praktis

---

## 📚 Referensi & Sumber

### Regulasi Terbaru

- UU No. 25 Tahun 1992 tentang Perkoperasian
- UU No. 11 Tahun 2020 tentang Cipta Kerja (deregulasi koperasi)
- Inpres No. 9 Tahun 2025 (Target 80.000 Koperasi Desa Merah Putih)

### Organisasi Koperasi

- Kementerian Koperasi dan UKM RI
- Inkopindo (Ikatan Koperasi Indonesia)
- Kospin Jasa (Koperasi Simpan Pinjam sukses di Pekalongan)

### Literatur

- Sistem PEARLS (Credit Union Performance Analysis and Reporting System)
- Model Bisnis Kanvas (Business Model Canvas)
- Ekonomi Pancasila (Human Rationality vs Profit Maximization)

---

## 📝 Lisensi & Kredit

**Proyek:** Ular Tangga Koperasi  
**Tahun:** 2026  
**Konteks:** Media Pembelajaran Interaktif - Hackathon Koperasi Indonesia

**Dikembangkan dengan:**

- Referensi data dari Kementerian Koperasi dan UKM RI
- Konsep permainan Snakes & Ladders (adaptasi tradisional)
- Desain UI dengan warna merah-putih Indonesia

---

## 🐛 Known Issues & Troubleshooting

### Issue: Audio tidak terputar

- **Solusi:** Periksa browser permissions untuk autoplay audio
- Gunakan manual toggle (🎵 Musik, 🔊 Suara) di header

### Issue: Permainan terasa lag

- **Solusi:** Tutup tab/aplikasi lain
- Gunakan browser terbaru (Chrome 90+, Firefox 88+)

### Issue: Leaderboard kosong

- **Solusi:** Clear browser cache jika perlu, atau lanjutkan bermain untuk generate rekor

---

## 📞 Support & Feedback

Untuk pertanyaan, saran, atau laporan bug:

### Hubungi Tim Pengembang

**✉️ Email:** [satyawan.rahmat@gmail.com](mailto:satyawan.rahmat@gmail.com)

Mohon sertakan informasi berikut agar kami dapat membantu lebih cepat:

- Deskripsi masalah yang Anda hadapi
- Browser dan versi yang Anda gunakan
- Langkah-langkah untuk mereproduksi masalah (jika ada)
- Screenshot atau video (jika diperlukan)

### Cara Lain

1. Kunjungi halaman **"Tentang"** di aplikasi untuk informasi contact
2. Lihat halaman **"Pengembangan"** untuk roadmap fitur dan timeline
3. Baca **"Materi Wawasan"** untuk FAQ dan penjelasan mendalam

---

**Happy Learning! 🎓 Semoga Ular Tangga Koperasi membantu Anda memahami spirit perkoperasian Indonesia.** 🇮🇩
