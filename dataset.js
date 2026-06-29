// Koperasi Board Game Dataset
// Berisi Bank Soal Kuis Koperasi (Umum, KDMP, KNMP) & Bank Wawasan KDMP dan KNMP

// Soal Umum Koperasi (digunakan di kedua tema)
const GENERAL_QUIZ = [
	{
		q: "Apa landasan idiil Koperasi di Indonesia?",
		o: ["Pancasila", "UUD 1945 Pasal 33", "Undang-Undang Nomor 25 Tahun 1992"],
		a: 0,
	},
	{
		q: "Siapakah tokoh pahlawan nasional yang dianugerahi gelar Bapak Koperasi Indonesia?",
		o: ["Drs. Mohammad Hatta", "Ir. Soekarno", "Ki Hajar Dewantara"],
		a: 0,
	},
	{
		q: "Koperasi konsumen pertama di dunia yang sukses menginspirasi gerakan global didirikan pada tahun 1844 di negara mana?",
		o: ["Jerman (Raiffeisen)", "Inggris (Rochdale)", "Spanyol (Mondragon)"],
		a: 1,
	},
	{
		q: "Koperasi Kredit (Credit Union) pertama di dunia dirintis oleh Raiffeisen di Jerman. Apa prinsip 3S yang digunakannya?",
		o: [
			"Self-help, Self-governance, Self-responsibility",
			"Self-service, Self-defense, Self-esteem",
			"Saving, Sharing, Supporting",
		],
		a: 0,
	},
	{
		q: "Mondragon Cooperative Group di Spanyol adalah contoh sukses konglomerasi dari jenis koperasi apa?",
		o: ["Koperasi Pertanian", "Koperasi Pekerja", "Koperasi Simpan Pinjam"],
		a: 1,
	},
	{
		q: "Dalam ideologi Ekonomi Pancasila, apa tujuan utama mengambil keputusan bisnis di koperasi (Human Rationality)?",
		o: [
			"Decision to maximize profit (memaksimalkan laba pemegang saham)",
			"Peace of mind (ketentraman hati dan manfaat sosial bersama)",
			"Monopoly of market (penguasaan pasar mutlak)",
		],
		a: 1,
	},
	{
		q: "Berdasarkan aturan terbaru tentang Perkoperasian, untuk membentuk Koperasi Primer dibutuhkan paling sedikit berapa orang pendiri?",
		o: ["3 orang", "9 orang", "20 orang"],
		a: 1,
	},
	{
		q: "Koperasi Multi Pihak (KMP) adalah model koperasi baru di Indonesia. Apa ciri khas KMP?",
		o: [
			"Mengelompokkan anggota berdasarkan peranan pihak dalam ekosistem bisnis (misal: gabungan produsen, konsumen, dan investor)",
			"Koperasi yang dimiliki oleh lebih dari tiga negara",
			"Koperasi yang hanya menjual saham di bursa efek",
		],
		a: 0,
	},
	{
		q: "Kekuasaan tertinggi dalam struktur organisasi koperasi berada pada...",
		o: ["Rapat Anggota", "Dewan Pengawas", "Pengurus Koperasi"],
		a: 0,
	},
	{
		q: "Apa kepanjangan dari SHU dalam laporan keuangan koperasi?",
		o: ["Surat Hak Usaha", "Sisa Hasil Usaha", "Saham Hasil Utama"],
		a: 1,
	},
	{
		q: "Bagaimana prinsip dasar pembagian SHU kepada anggota koperasi?",
		o: [
			"Dibagikan rata kepada seluruh warga desa tanpa terkecuali",
			"Dibagikan sebanding dengan jasa/partisipasi transaksi masing-masing anggota",
			"Dibagikan hanya berdasarkan besarnya modal saham awal",
		],
		a: 1,
	},
	{
		q: "Manakah yang BUKAN merupakan komponen dari Modal Sendiri Koperasi?",
		o: [
			"Simpanan Pokok dan Simpanan Wajib",
			"Dana Cadangan dan Hibah",
			"Kredit Investasi dari Bank",
		],
		a: 2,
	},
	{
		q: "Apa pengertian dari 'Simpanan Pokok' di Koperasi?",
		o: [
			"Uang yang disetor sekali saat mendaftar menjadi anggota dan tidak dapat diambil selama menjadi anggota",
			"Uang yang wajib disetor setiap bulan",
			"Uang yang bebas disetor dan ditarik kapan saja layaknya ATM",
		],
		a: 0,
	},
	{
		q: "Jika sebuah koperasi ingin beroperasi secara mandiri dan bebas dari intervensi pemerintah atau pemodal eksternal, koperasi tersebut mengamalkan prinsip apa?",
		o: [
			"Pendidikan Perkoperasian",
			"Kemandirian (Autonomy and Independence)",
			"Kerjasama Antarkoperasi",
		],
		a: 1,
	},
	{
		q: "Dalam sistem tata kelola, siapakah yang berwenang mengangkat 'Pengelola' (Manajer Profesional) untuk mengurus bisnis harian koperasi?",
		o: ["Rapat Anggota", "Pengurus Koperasi", "Kepala Daerah setempat"],
		a: 1,
	},
	{
		q: "Jenis koperasi yang menyelenggarakan kegiatan memproses bahan baku menjadi barang jadi (contoh: pabrik kopi) disebut...",
		o: ["Koperasi Produsen", "Koperasi Konsumen", "Koperasi Simpan Pinjam"],
		a: 0,
	},
	{
		q: "Salah satu kisah sukses Koperasi di Indonesia adalah Kospin Jasa. Di manakah koperasi ini pertama kali didirikan pada tahun 1973?",
		o: ["Pekalongan", "Sekadau", "Bandung"],
		a: 0,
	},
	{
		q: "Strategi pengembangan usaha di mana Koperasi membangun bisnis secara mandiri dari awal disebut?",
		o: ["Acquisition", "Build by Self", "Partnership"],
		a: 1,
	},
	{
		q: "Strategi di mana Koperasi membeli/mengambil alih perusahaan swasta yang sudah berjalan (misal pabrik ikan) untuk memperluas bisnis disebut?",
		o: ["Acquisition", "Co-Investment", "Build by Self"],
		a: 0,
	},
	{
		q: "Apa nama dokumen evaluasi tertulis 15-20 halaman yang diajukan koperasi ke bank/LPDB untuk mengajukan modal investasi?",
		o: [
			"Laporan Arus Kas",
			"Anggaran Dasar",
			"Proposal Bisnis (Business Plan)",
		],
		a: 2,
	},
	{
		q: "Dokumen presentasi visual (10-15 slide) yang memuat Masalah, Solusi, BMC, dan Proyeksi Keuangan untuk meyakinkan mitra atau investor disebut?",
		o: ["Brosur Koperasi", "Business Pitch Deck", "Buku Tamu"],
		a: 1,
	},
	{
		q: "Dalam evaluasi kelayakan finansial usaha, indikator yang menghitung 'Titik Impas' di mana perusahaan tidak untung dan tidak rugi disebut?",
		o: ["Break Even Point (BEP)", "Payback Period", "Net Present Value (NPV)"],
		a: 0,
	},
	{
		q: "Jika nilai Net Present Value (NPV) dari rencana proyek pembuatan pabrik koperasi > 0 (Lebih dari Nol), maka proyek tersebut dinilai...",
		o: [
			"Layak dilaksanakan (Feasible)",
			"Tidak Layak (Rugi)",
			"Dalam status Titik Impas",
		],
		a: 0,
	},
	{
		q: "Laporan keuangan yang menggambarkan penerimaan dan pengeluaran uang tunai secara riil selama periode tertentu disebut?",
		o: ["Neraca", "Laporan Arus Kas (Cash Flow)", "Laporan Laba Rugi"],
		a: 1,
	},
	{
		q: "Sistem pengawasan kesehatan keuangan koperasi secara internasional menggunakan standar akronim apa?",
		o: ["PEARLS", "SWOT", "SMART"],
		a: 0,
	},
	{
		q: "Dalam standar PEARLS, huruf 'P' merujuk pada 'Protection' yang artinya...",
		o: [
			"Melindungi gedung koperasi dengan satpam",
			"Perlindungan/memastikan ketersediaan dana cadangan kerugian piutang",
			"Melindungi hak cipta logo koperasi",
		],
		a: 1,
	},
	{
		q: "Penyusunan anggaran rencana kerja tahunan di koperasi dikenal dengan dokumen apa?",
		o: [
			"RAPBK (Rencana Anggaran Pendapatan dan Belanja Koperasi)",
			"AD/ART (Anggaran Dasar)",
			"SOP (Standard Operating Procedure)",
		],
		a: 0,
	},
	{
		q: "Dalam Model Bisnis Kanvas (BMC), elemen yang menjelaskan keunikan atau nilai unggul yang ditawarkan koperasi kepada pelanggan disebut?",
		o: ["Cost Structure", "Key Partners", "Value Propositions"],
		a: 2,
	},
	{
		q: "Di koperasi, konsep hak suara berbeda dengan PT (Perseroan Terbatas). Konsep yang berlaku di Koperasi adalah...",
		o: [
			"Satu saham satu suara",
			"Satu anggota satu suara (One man, one vote)",
			"Hanya pengurus yang berhak bersuara",
		],
		a: 1,
	},
	{
		q: "Dalam pembagian SHU, jika Koperasi menyisihkan 20% keuntungan sebelum dibagi ke anggota, dana tersebut biasanya dialokasikan untuk...",
		o: ["Dana Cadangan", "Bonus Pemerintah", "Beli aset spekulatif"],
		a: 0,
	},
];

// Soal Khusus KDMP (Koperasi Desa Merah Putih)
const KDMP_QUIZ = [
	{
		q: "Dalam koperasi desa agrikultur, unit usaha apakah yang membantu petani memperoleh pupuk murah?",
		o: [
			"Unit Simpan Pinjam",
			"Unit Waserda (Warung Serba Ada)",
			"Unit Penyedia Sarana Produksi Pertanian (Saprodi)",
		],
		a: 2,
	},
	{
		q: "Bagaimana Koperasi Desa (KDMP) memutus mata rantai tengkulak hasil pertanian?",
		o: [
			"Membeli langsung hasil panen gabah/sayur petani anggota dengan harga adil",
			"Melarang tengkulak masuk ke wilayah desa secara hukum",
			"Memaksa petani untuk menimbun hasil panen di rumah masing-masing",
		],
		a: 0,
	},
	{
		q: "Apa fungsi utama dari lumbung pangan digital yang dikelola KDMP?",
		o: [
			"Melacak stok pangan gudang secara real-time untuk cegah kelangkaan",
			"Menghitung biaya sewa drone pertanian",
			"Mengontrol cuaca dan curah hujan desa secara terpusat",
		],
		a: 0,
	},
	{
		q: "Bagaimana KDMP membantu efisiensi modal petani kecil dalam mengolah sawah?",
		o: [
			"Menyewakan traktor dan mesin perontok secara kolektif dengan tarif murah",
			"Meminjamkan traktor secara cuma-cuma tanpa perawatan",
			"Membagikan traktor gratis untuk setiap individu petani",
		],
		a: 0,
	},
	{
		q: "Di KDMP, pupuk bersubsidi didistribusikan kepada anggota berdasarkan...",
		o: [
			"Luas lahan dan jenis komoditas tanam yang terdaftar di sistem",
			"Siapa yang mengantre paling pagi di gudang",
			"Keputusan subjektif dari ketua koperasi",
		],
		a: 0,
	},
	{
		q: "Siapa yang diuntungkan dari sistem kemitraan B2B yang dikembangkan oleh KDMP?",
		o: [
			"Hanya pemilik gudang besar di kota",
			"Petani anggota karena hasil tani diserap langsung oleh supermarket kota tanpa perantara",
			"Pemerintah pusat karena pajak tanah dinaikkan",
		],
		a: 1,
	},
	{
		q: "Berdasarkan Inpres No. 9 Tahun 2025, berapa target jumlah Koperasi Desa/Kelurahan Merah Putih yang akan dibentuk di seluruh Indonesia?",
		o: ["50.000 Koperasi", "80.000 Koperasi", "100.000 Koperasi"],
		a: 1,
	},
	{
		q: "Sejalan dengan Asta Cita kedua pemerintah, pembentukan Koperasi Desa Merah Putih bertujuan untuk mendorong kemandirian bangsa melalui...",
		o: [
			"Swasembada energi",
			"Pembangunan tol lintas desa",
			"Swasembada pangan berkelanjutan",
		],
		a: 2,
	},
	{
		q: "Siapakah yang berhak menjadi anggota Koperasi Desa/Kelurahan Merah Putih?",
		o: [
			"Seluruh Warga Negara Indonesia di mana saja",
			"Warga yang berdomisili di desa atau kelurahan yang sama dan dibuktikan dengan Kartu Tanda Penduduk",
			"Hanya perangkat desa dan PNS",
		],
		a: 1,
	},
	{
		q: "Siapakah yang menjabat sebagai Ketua Pengawas secara Ex-Officio pada Koperasi Desa Merah Putih?",
		o: ["Ketua BPD", "Pejabat Kepala Desa / Lurah", "Tokoh Masyarakat"],
		a: 1,
	},
	{
		q: "Berapakah jumlah Pengurus Koperasi Desa/Kelurahan Merah Putih yang disyaratkan dalam struktur organisasi?",
		o: [
			"Harus genap, minimal 4 orang",
			"Harus ganjil dan paling sedikit 5 orang",
			"Bebas, tergantung keputusan Rapat Anggota",
		],
		a: 1,
	},
	{
		q: "Berapakah jumlah Dewan Pengawas Koperasi Desa/Kelurahan Merah Putih yang disyaratkan dalam struktur organisasi?",
		o: [
			"Ganjil dan paling sedikit 3 orang",
			"Genap dan paling sedikit 2 orang",
			"Hanya 1 orang tunggal",
		],
		a: 0,
	},
	{
		q: "Bagaimanakah format penamaan resmi yang benar untuk Koperasi Desa Merah Putih?",
		o: [
			"Koperasi [Nama Desa] Merah Putih",
			"Merah Putih Koperasi [Nama Desa]",
			"Koperasi Desa/Kelurahan Merah Putih [Nama Desa/Kelurahan]",
		],
		a: 2,
	},
	{
		q: "Skema apakah yang digunakan untuk mengaktifkan kembali koperasi di desa yang berstatus 'Tidak Aktif' menjadi Koperasi Desa Merah Putih?",
		o: ["Skema Pendirian Baru", "Skema Likuidasi", "Skema Revitalisasi"],
		a: 2,
	},
	{
		q: "Berdasarkan regulasi terbaru turunan UU Cipta Kerja, pembentukan Koperasi Primer membutuhkan paling sedikit berapa orang pendiri?",
		o: ["3 orang", "9 orang", "20 orang"],
		a: 1,
	},
	{
		q: "Kementerian Koperasi RI menggunakan Sistem Grading Sertifikat NIK. Syarat apa yang harus dipenuhi Koperasi Desa untuk mendapat Grade A?",
		o: [
			"Memiliki omzet lebih dari Rp 1 Miliar",
			"Melaporkan hasil Rapat Anggota Tahunan (RAT) 3 Tahun Buku Terakhir berturut-turut",
			"Mendapat subsidi pupuk terbesar di provinsi",
		],
		a: 1,
	},
	{
		q: "Model Koperasi di mana produsen, konsumen, dan investor dapat bergabung dalam satu ekosistem kelembagaan yang sama disebut?",
		o: [
			"Koperasi Simpan Pinjam",
			"Koperasi Multi Pihak (KMP)",
			"Koperasi Sekunder",
		],
		a: 1,
	},
	{
		q: "Apa yang membedakan perusahaan Agregator dengan Koperasi yang bertindak sebagai Konsolidator?",
		o: [
			"Agregator membeli hasil tani lebih mahal dari Konsolidator",
			"Keduanya sama-sama hanya fokus mencari untung perusahaan tanpa peduli petani",
			"Konsolidator memberi edukasi dan standar mutu agar posisi tawar anggota naik, bukan sekadar menampung",
		],
		a: 2,
	},
	{
		q: "Menurut ideologi Ekonomi Pancasila, apa tujuan utama (Human Rationality) dari keputusan bisnis Koperasi Desa?",
		o: [
			"Decision to maximize profit (memaksimalkan laba investor)",
			"Peace of mind (mencapai ketentraman hati dan manfaat sosial)",
			"Monopoly of market (menguasai pasar)",
		],
		a: 1,
	},
	{
		q: "Sebelum Sisa Hasil Usaha (SHU) dibagikan kepada anggota, berapakah persentase minimal yang lazimnya wajib disisihkan untuk Dana Cadangan Koperasi?",
		o: ["5%", "10%", "20%"],
		a: 2,
	},
	{
		q: "Manakah yang secara keseluruhan termasuk dalam komponen Modal Sendiri Koperasi?",
		o: [
			"Simpanan Pokok, Simpanan Wajib, Dana Cadangan, dan Hibah",
			"Kredit Investasi, Obligasi, dan Pinjaman Bank",
			"Penyertaan Modal Ventura dan Saham Publik",
		],
		a: 0,
	},
	{
		q: "Simpanan uang yang wajib dibayarkan saat pertama kali mendaftar sebagai anggota koperasi dan tidak dapat ditarik kembali disebut?",
		o: ["Simpanan Wajib", "Simpanan Pokok", "Simpanan Sukarela"],
		a: 1,
	},
	{
		q: "Pembagian Sisa Hasil Usaha (SHU) koperasi dilakukan berdasarkan prinsip patronase. Apa makna prinsip tersebut?",
		o: [
			"SHU dibagi rata sama besar ke semua anggota tanpa kecuali",
			"SHU dibagikan secara proporsional sesuai tingkat partisipasi transaksi belanja/usaha masing-masing anggota",
			"SHU hanya diberikan kepada anggota yang menjabat di pemerintahan desa",
		],
		a: 1,
	},
	{
		q: "Sebagai bentuk kejujuran (Honesty) dan transparansi pengelolaan dana anggota, hal wajib apa yang harus dimiliki di kantor Koperasi Desa?",
		o: [
			"Papan informasi keuangan dasar yang datanya diperbarui per bulan",
			"Mesin ATM eksklusif",
			"Fasilitas ruang tunggu VIP",
		],
		a: 0,
	},
	{
		q: "Jika unit bisnis Koperasi Desa sudah berjalan surplus dan berkembang pesat, siapakah yang dapat diangkat oleh Pengurus untuk mengelola operasional harian?",
		o: [
			"Kepala Desa",
			"Pengelola (Manajer) dari kalangan profesional non-anggota",
			"Dewan Pengawas",
		],
		a: 1,
	},
	{
		q: "Strategi di mana Koperasi Desa membangun sendiri pabrik penggilingan padi secara mandiri dari awal disebut strategi...",
		o: ["Acquisition", "Build by Self", "Partnership"],
		a: 1,
	},
	{
		q: "Saat Koperasi Desa mengajukan permodalan ke bank atau investor, dokumen visual 15-20 slide berisi proyeksi keuangan dan rencana bisnis disebut apa?",
		o: ["Business Pitch Deck", "Brosur Promosi", "Laporan RAT"],
		a: 0,
	},
	{
		q: "Dalam evaluasi proposal kelayakan pabrik koperasi, jika perhitungan Net Present Value (NPV) lebih besar dari 0 (>0), maka proyek tersebut dinilai...",
		o: [
			"Tidak layak dan merugi",
			"Layak dilaksanakan (feasible)",
			"Berada dalam posisi impas",
		],
		a: 1,
	},
	{
		q: "Indikator keuangan yang digunakan untuk mengukur berapa lama waktu yang dibutuhkan agar modal investasi awal Koperasi bisa kembali seutuhnya adalah...",
		o: [
			"Return on Investment (ROI)",
			"Break Even Point (BEP)",
			"Payback Period",
		],
		a: 2,
	},
	{
		q: "Bila Koperasi Desa menjual beras organik langsung ke konsumen rumah tangga perkotaan menggunakan aplikasi e-commerce tanpa distributor, model bisnis ini disebut...",
		o: ["Direct to Consumer (D2C)", "Freemium Model", "Franchise"],
		a: 0,
	},
];

// Soal Khusus KNMP (Koperasi Nelayan Merah Putih)
const KNMP_QUIZ = [
	{
		q: "Apa fungsi utama unit SPBN yang dikelola oleh Koperasi Nelayan Pesisir (KNMP)?",
		o: [
			"Menyalurkan solar bersubsidi secara adil dan transparan kepada nelayan anggota",
			"Menyewakan tempat parkir perahu",
			"Membeli kapal pesiar mewah",
		],
		a: 0,
	},
	{
		q: "Bagaimana KNMP mencegah anjloknya harga ikan di pasaran saat musim panen melimpah?",
		o: [
			"Membatasi nelayan melaut secara paksa",
			"Mengoperasikan gudang pendingin (cold storage) bersama untuk pembekuan ikan",
			"Membuang sebagian hasil tangkapan kembali ke laut",
		],
		a: 1,
	},
	{
		q: "Unit usaha apakah di KNMP yang memproduksi bahan pengawet kesegaran ikan selama nelayan melaut?",
		o: [
			"Pabrik es balok koperasi",
			"Pabrik garam rakyat",
			"Unit pengolahan keripik ikan",
		],
		a: 0,
	},
	{
		q: "Bagaimana KNMP membantu nelayan tradisional beralih ke alat tangkap modern yang ramah lingkungan?",
		o: [
			"Memberikan pembiayaan kredit bunga rendah untuk jaring ramah lingkungan",
			"Melarang keras nelayan melaut jika alatnya kuno",
			"Membagikan kapal motor gratis tanpa jaminan",
		],
		a: 0,
	},
	{
		q: "Apa itu platform e-TPI (Tempat Pelelangan Ikan Elektronik) yang dirintis Koperasi Nelayan?",
		o: [
			"Tempat lelang ikan di dunia virtual (metaverse)",
			"Sistem pelelangan ikan digital agar harga transparan dan langsung masuk rekening nelayan",
			"Website resep masakan ikan pesisir",
		],
		a: 1,
	},
	{
		q: "Kesejahteraan dan perlindungan nelayan di laut didukung oleh KNMP dengan memfasilitasi...",
		o: [
			"Asuransi nelayan kolektif dan pembagian alat keselamatan pelampung",
			"Pembelian bahan bakar kapal dari pasar gelap",
			"Jadwal libur hari minggu secara ketat",
		],
		a: 0,
	},
	{
		q: "Pembentukan Koperasi Nelayan Merah Putih merupakan implementasi dari Asta Cita Ketiga yang berfokus pada...",
		o: [
			"Pengembangan industri agro maritim dengan partisipasi aktif koperasi",
			"Pembangunan jalan tol lintas pesisir",
			"Swasembada energi fosil",
		],
		a: 0,
	},
	{
		q: "Jika Koperasi Nelayan ingin mengekspor udang beku, peran strategis apa yang harus dijalankan agar kualitas komoditas terjamin?",
		o: [
			"Menjadi Tengkulak",
			"Menjadi Agen Asuransi",
			"Menjadi Konsolidator yang mengagregasi kualitas hasil tangkapan nelayan",
		],
		a: 2,
	},
	{
		q: "Bila Koperasi Nelayan membeli atau mengambil alih pabrik sarden swasta yang sudah beroperasi untuk memperluas jangkauan pasarnya, strategi ini disebut...",
		o: ["Build by Self", "Acquisition (Akuisisi)", "Partnership"],
		a: 1,
	},
	{
		q: "Koperasi Nelayan Pesisir yang fokus menyerap ikan dari nelayan dan mengolahnya menjadi produk ikan kalengan secara massal termasuk ke dalam jenis...",
		o: ["Koperasi Produsen", "Koperasi Simpan Pinjam", "Koperasi Jasa"],
		a: 0,
	},
	{
		q: "Dalam operasional harian, biaya pembelian bahan bakar solar kapal, es balok, dan air digolongkan ke dalam beban apa?",
		o: [
			"Biaya Tetap (Fixed Cost)",
			"Investasi Aset Tidak Berwujud",
			"Biaya Variabel (Variable Cost) yang berfluktuasi mengikuti tingkat produksi",
		],
		a: 2,
	},
	{
		q: "Laporan yang wajib disusun Koperasi Nelayan untuk memperkirakan penerimaan (kas masuk) dan pengeluaran tunai dalam suatu periode tertentu adalah...",
		o: ["Neraca", "Laporan Arus Kas (Cash Flow)", "Laporan Laba Rugi"],
		a: 1,
	},
	{
		q: "Laporan keuangan yang menyajikan secara jelas posisi Aset (Harta), Liabilitas (Utang), dan Ekuitas (Modal) Koperasi pada akhir periode adalah...",
		o: ["Laporan Arus Kas", "Neraca", "Laporan Perhitungan Sisa Hasil Usaha"],
		a: 1,
	},
	{
		q: "Batas maksimal tarif suku bunga pinjaman bagi nelayan pada Unit Simpan Pinjam Koperasi ditetapkan tidak boleh melebihi...",
		o: ["10% per tahun", "24% per tahun", "36% per tahun"],
		a: 1,
	},
	{
		q: "Untuk mengawasi dan menilai kesehatan keuangan, Koperasi Nelayan direkomendasikan menggunakan sistem indikator internasional yang disebut dengan standar...",
		o: ["SMART", "SWOT", "PEARLS"],
		a: 2,
	},
	{
		q: "Dalam analisa keuangan PEARLS, huruf 'P' merujuk pada 'Protection' yang bermakna...",
		o: [
			"Memastikan lembaga menyisihkan cadangan yang cukup atas kerugian pinjaman/piutang",
			"Melindungi perahu nelayan dari kerusakan dengan cat anti karat",
			"Melindungi merek dagang ikan kaleng koperasi",
		],
		a: 0,
	},
	{
		q: "Untuk mencatat penjualan harian secara cepat dan mencegah kehilangan stok di unit toko sembako perbekalan nelayan (Waserda), aplikasi digital yang digunakan adalah...",
		o: [
			"Aplikasi Core System",
			"Aplikasi ERP Pabrik",
			"Sistem Kasir Digital (Point of Sale / POS)",
		],
		a: 2,
	},
	{
		q: "Aplikasi teknologi perbankan sentral (seperti SAKTI atau CUSO) yang digunakan koperasi untuk mencatat lalu lintas tabungan dan pinjaman anggota disebut...",
		o: [
			"Aplikasi Manajemen Stok",
			"Core System (Sistem Inti)",
			"Aplikasi Marketplace",
		],
		a: 1,
	},
	{
		q: "Koperasi Nelayan mempraktikkan konsep 'Socialized Profit'. Apa makna konsep tersebut bila dibandingkan dengan perusahaan swasta biasa?",
		o: [
			"Keuntungan hanya diberikan untuk pengurus dan kepala daerah",
			"Koperasi mendistribusikan aliran keuntungan secara merata kepada seluruh anggota yang aktif bertransaksi",
			"Koperasi menyumbangkan seluruh pendapatannya untuk negara",
		],
		a: 1,
	},
	{
		q: "Belajar dari krisis finansial global yang menimpa Koperasi Mondragon, apa keputusan luar biasa yang mereka ambil untuk menyelamatkan rekan kerjanya?",
		o: [
			"Melakukan PHK massal tanpa pesangon",
			"Menutup pabrik secara permanen",
			"Memutuskan untuk memotong/membekukan gaji secara kolektif demi menghindari PHK",
		],
		a: 2,
	},
	{
		q: "Jika Koperasi Nelayan memantau pergerakan pasokan bahan baku dari supplier (misalnya ketersediaan jaring atau perahu baru), ini merupakan bagian dari...",
		o: [
			"Upstream Supply Chain (Rantai Pasok Hulu)",
			"Downstream Supply Chain (Rantai Pasok Hilir)",
			"Internal Supply Chain",
		],
		a: 0,
	},
	{
		q: "Siapakah pemegang kekuasaan tertinggi di dalam Koperasi Nelayan yang berhak membubarkan atau memberhentikan Pengurus?",
		o: ["Rapat Anggota", "Dewan Pengawas", "Manajer Profesional"],
		a: 0,
	},
	{
		q: "Dalam penyusunan proposal pendanaan pabrik es, titik di mana perusahaan belum untung namun sudah tidak mengalami kerugian operasional disebut?",
		o: [
			"Net Present Value (NPV)",
			"Return on Investment (ROI)",
			"Break Even Point (BEP) atau Titik Impas",
		],
		a: 2,
	},
	{
		q: "Jika nilai Return on Investment (ROI) dari sebuah rencana investasi kapal motor Koperasi menunjukkan nilai negatif, hal ini menandakan bahwa...",
		o: [
			"Investasi tersebut menguntungkan dan wajib diteruskan",
			"Investasi tersebut mengalami kerugian finansial",
			"Investasi tersebut berada pada titik BEP",
		],
		a: 1,
	},
	{
		q: "Di Koperasi, kedaulatan berada di tangan anggota dengan prinsip...",
		o: [
			"Satu lembar saham satu suara",
			"Satu orang satu suara (One man, one vote)",
			"Hak veto eksklusif milik ketua",
		],
		a: 1,
	},
	{
		q: "Bila nelayan A sangat rajin menabung dan meminjam untuk modal usaha, sementara nelayan B pasif. Bagaimana prinsip pembagian SHU Koperasi mengatur ini?",
		o: [
			"Nelayan A menerima SHU lebih besar karena berpartisipasi aktif dalam transaksi usaha",
			"Keduanya menerima SHU yang jumlahnya persis sama rata",
			"Nelayan B menerima lebih besar karena tabungannya mengendap",
		],
		a: 0,
	},
	{
		q: "Untuk menyusun perencanaan tahunan, Koperasi Nelayan wajib membuat dokumen yang disebut RAPBK. Apa kepanjangannya?",
		o: [
			"Rencana Anggaran Pendapatan dan Belanja Koperasi",
			"Rapat Anggota Pengurus Badan Koperasi",
			"Rincian Aset Perusahaan dan Bukti Keuangan",
		],
		a: 0,
	},
	{
		q: "Siapakah pihak yang memiliki wewenang untuk menetapkan visi, misi, dan kebijakan strategis pengembangan usaha di Koperasi Nelayan?",
		o: [
			"Pengelola (Manajer)",
			"Dinas Kelautan setempat",
			"Pengurus (atas mandat dari Rapat Anggota)",
		],
		a: 2,
	},
	{
		q: "Jika Koperasi Nelayan memilih untuk berkolaborasi dengan eksportir luar dalam memasarkan udang beku dan sama-sama membagi risiko, strategi ini disebut...",
		o: ["Build by Self", "Partnership", "Akuisisi"],
		a: 1,
	},
	{
		q: "Dalam standar PEARLS, huruf 'S' merujuk pada 'Sign of Growth' yang dapat diartikan sebagai...",
		o: [
			"Tanda pertumbuhan aset, simpanan, dan keanggotaan yang menunjukkan koperasi berkembang sehat",
			"Tanda bahaya akan terjadinya kebangkrutan",
			"Standarisasi ukuran kapal tangkap nelayan",
		],
		a: 0,
	},
];

// Wawasan KDMP (Koperasi Desa Merah Putih)
const WAWASAN_KDMP = [
	"<b>Rantai Pasok Agrikultur:</b> Koperasi Desa (KDMP) memutus rantai tengkulak dengan membeli langsung hasil panen gabah/sayur dari petani anggota dengan harga adil dan kompetitif.",

	"<b>Efisiensi Alat Bersama:</b> Koperasi mengelola penyewaan traktor, mesin perontok, dan drone pemupuk secara kolektif, sehingga biaya operasional petani kecil terpangkas hingga 40%.",

	"<b>Lumbung Pangan Digital:</b> Dengan pencatatan inventaris digital, Koperasi Desa dapat melacak stok pangan di gudang secara real-time untuk mencegah kelangkaan dan menjaga stabilitas harga desa.",

	"<b>Saprodi Terjangkau:</b> Unit Penyedia Sarana Produksi Pertanian (Saprodi) Koperasi membeli pupuk dan benih unggul dalam skala besar langsung dari pabrik untuk disalurkan murah kepada anggota.",

	"<b>Kemitraan Distribusi B2B:</b> Platform digital menghubungkan produk hasil tani secara langsung ke jaringan supermarket kota tanpa perantara distributor serakah.",

	"<b>Target 80.000 Koperasi Desa:</b> Melalui Instruksi Presiden Nomor 9 Tahun 2025, pemerintah menargetkan pembentukan 80.000 Koperasi Desa/Kelurahan Merah Putih di seluruh Indonesia untuk mendorong swasembada pangan.",

	"<b>Ex-Officio Kepala Desa:</b> Untuk menyelaraskan program pembangunan desa dan koperasi, Pejabat Kepala Desa/Lurah secara otomatis (ex-officio) menjabat sebagai Ketua Pengawas Koperasi Desa Merah Putih.",

	"<b>Revitalisasi Koperasi Mati Suri:</b> Koperasi desa yang sudah tidak aktif dapat dihidupkan kembali melalui skema Revitalisasi dengan memperhatikan parameter aset dan kewajiban yang dimiliki koperasi tersebut.",

	"<b>Koperasi Sebagai Konsolidator:</b> Berbeda dengan tengkulak biasa, Koperasi Desa bertindak sebagai konsolidator yang turut mengedukasi dan menjaga standar mutu komoditas petani agar mendapatkan harga jual terbaik.",

	"<b>Papan Informasi Keuangan:</b> Sebagai bentuk transparansi dan kejujuran, Koperasi Desa wajib memiliki papan informasi laporan keuangan di kantor desa yang diperbarui setiap bulan.",

	"<b>Syarat Pendirian Koperasi:</b> Sesuai aturan terbaru (turunan UU Cipta Kerja), pendirian Koperasi Desa Merah Putih tingkat primer kini lebih mudah karena hanya membutuhkan kesepakatan minimal 9 orang pendiri.",

	"<b>Koperasi Multi Pihak (KMP):</b> Koperasi desa dapat mengadopsi model KMP yang menggabungkan petani, investor, pabrik pengolah, dan distributor dalam satu ekosistem kelembagaan yang saling menguntungkan.",

	"<b>Satu Anggota Satu Suara:</b> Dalam pengambilan keputusan di Rapat Anggota, hak suara tidak ditentukan oleh besarnya modal saham yang disetor, melainkan berasaskan keadilan kedaulatan satu orang satu suara.",

	"<b>Sistem Grade Sertifikat NIK:</b> Kementerian Koperasi memberikan sertifikat Grade A kepada Koperasi Desa yang disiplin dan rutin melaporkan Rapat Anggota Tahunan (RAT) 3 tahun buku berturut-turut.",

	"<b>Pengelola Bisnis Profesional:</b> Jika unit bisnis desa sudah berkembang besar dan mencetak omzet tinggi, pengurus diizinkan untuk merekrut Manajer Profesional dari luar anggota untuk mengelola operasional sehari-hari.",

	"<b>Model Bisnis Direct to Consumer (D2C):</b> Koperasi desa dapat menjual beras atau hasil panen petani langsung ke konsumen perkotaan melalui platform e-commerce, sehingga margin keuntungan jauh lebih optimal.",

	"<b>Ideologi Ekonomi Pancasila:</b> Koperasi Desa mengedepankan nalar kemanusiaan (Human Rationality) untuk mencapai ketentraman hati (peace of mind), bukan sekadar rakus memaksimalkan keuntungan uang semata.",

	"<b>Alokasi Dana Cadangan Wajib:</b> Sebelum Sisa Hasil Usaha (SHU) dibagikan menjadi uang tunai kepada anggota, lazimnya minimal 20% keuntungan wajib disisihkan ke laci Dana Cadangan untuk melindungi koperasi dari krisis.",

	"<b>Pembagian SHU Patronase:</b> Keuntungan koperasi (SHU) dibagikan secara adil dan proporsional berdasarkan besarnya partisipasi transaksi belanja anggota (Patronage Refund), bukan hanya dari kepemilikan modal.",

	"<b>Strategi Build by Self:</b> Koperasi Desa dapat menggunakan strategi membangun unit usaha (misal: pabrik penggilingan) secara mandiri dari awal, mulai dari membeli lahan, merekrut pekerja, hingga mencari pasar.",
];

// Wawasan KNMP (Koperasi Nelayan Merah Putih)
const WAWASAN_KNMP = [
	"<b>Stasiun Pengisian Bahan Bakar Nelayan (SPBN):</b> Koperasi Nelayan (KNMP) menyalurkan solar bersubsidi secara adil dan transparan kepada anggotanya, menghindari penyalahgunaan oleh calo di pesisir.",

	"<b>Cold Storage Bersama:</b> Koperasi mengoperasikan gudang pendingin (cold storage) untuk membekukan ikan hasil tangkapan nelayan saat panen melimpah, mencegah harga ikan anjlok di pasaran.",

	"<b>Kredit Alat Tangkap Ramah Lingkungan:</b> Unit Simpan Pinjam memberikan pembiayaan berbunga sangat rendah bagi nelayan untuk membeli jaring ramah lingkungan dan mesin perahu modern.",

	"<b>Pabrik Es Balok Desa:</b> Pabrik es milik koperasi desa pesisir memproduksi es bersih murah untuk kebutuhan nelayan menjaga kesegaran ikan selama berlayar berhari-hari di laut.",

	"<b>Lelang Ikan Digital (e-TPI):</b> Digitalisasi Tempat Pelelangan Ikan (TPI) oleh Koperasi Nelayan memastikan pencatatan harga ikan transparan dan pembayaran langsung masuk ke rekening nelayan.",

	"<b>Asta Cita Agro-Maritim:</b> Pembentukan Koperasi Nelayan Pesisir sangat sejalan dengan Asta Cita Ketiga pemerintah, yakni melakukan pengembangan industri agro maritim dengan partisipasi aktif koperasi.",

	"<b>Dana Solidaritas Nelayan:</b> Menyadari tingginya risiko iklim ekstrem di laut, Koperasi Nelayan memfasilitasi asuransi internal atau dana solidaritas untuk membantu keluarga nelayan yang mengalami kecelakaan.",

	"<b>Potensi Ekspor Perikanan:</b> Koperasi Nelayan Pesisir yang mengelola fasilitas Cold Storage bertindak sebagai konsolidator untuk membekukan udang dan ikan agar memenuhi standar mutu ekspor global.",

	"<b>Strategi Akuisisi Bisnis:</b> Koperasi nelayan yang memiliki kekuatan modal besar dapat mengakuisisi (membeli) pabrik pengolahan sarden swasta yang sudah berjalan agar langsung memiliki fasilitas siap pakai.",

	"<b>Strategi Kemitraan (Partnership):</b> Alih-alih membangun semuanya sendiri, Koperasi Nelayan berfokus memproduksi hasil tangkapan segar dan bekerja sama dengan perusahaan distributor besar untuk pemasaran.",

	"<b>Analisis Kelayakan NPV > 0:</b> Sebelum Koperasi Nelayan mendirikan pabrik es baru, mereka menghitung Net Present Value (NPV). Proyek dinilai 'Layak Diinvestasikan' jika hasil NPV lebih besar dari nol.",

	"<b>Menghitung Payback Period:</b> Koperasi mengukur indikator Payback Period untuk mengevaluasi butuh waktu berapa tahun agar modal investasi miliaran rupiah dari pembelian kapal motor dapat kembali seutuhnya.",

	"<b>Penggunaan Core System SAKTI:</b> Koperasi nelayan yang modern bertransformasi menggunakan aplikasi Core Banking seperti SAKTI atau CUSO agar pencatatan tabungan anggota aman layaknya standar perbankan komersial.",

	"<b>Aplikasi POS (Point of Sale):</b> Unit Waserda dan unit penyedia perbekalan nelayan menggunakan sistem kasir digital (POS) untuk mencatat penjualan harian secara real-time dan mengontrol laju pergerakan stok barang.",

	"<b>Analisis Kesehatan PEARLS:</b> Pengawas Koperasi Nelayan mengevaluasi dan mengaudit manajemen kinerja keuangannya secara akurat menggunakan metode standar internasional yang disebut PEARLS.",

	"<b>Manajemen Biaya Variabel:</b> Pembelian bahan bakar solar kapal dan es balok pengawet dihitung ke dalam biaya variabel koperasi, yang sifat biayanya naik-turun mengikuti intensitas nelayan melaut.",

	"<b>Strategi Co-Investment:</b> Jika modal awal terbatas, Koperasi Nelayan di pesisir dapat menggandeng investor eksternal untuk patungan mendanai pembangunan infrastruktur pabrik pengolahan hasil laut.",

	"<b>Laporan Neraca Koperasi:</b> Akuntabilitas Koperasi Nelayan disajikan secara profesional melalui Laporan Neraca yang wajib menunjukkan keseimbangan rasio antara jumlah Harta (Aset) dengan total Utang dan Modal.",

	"<b>Business Pitch Deck:</b> Saat mencari investor atau mengajukan pinjaman dana ke LPDB, Koperasi Nelayan wajib menyusun proposal presentasi visual 10-15 slide (Pitch Deck) yang berisikan proyeksi arus kas dan masalah.",

	"<b>Klinik Kesehatan Pesisir:</b> Sebagai wujud peran ganda bisnis dan sosial, Koperasi Nelayan yang mapan dapat mendirikan unit usaha klinik kesehatan desa untuk memberikan akses pengobatan murah bagi keluarga nelayan.",
];
