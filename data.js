/**
 * Data Resmi Organisasi Siswa & Ekstrakurikuler
 * SMK HARAPAN BANGSA — Tahun Ajaran 2026
 */

const PORTAL_DATA = [
  // ==========================================
  // A. KATEGORI ORGANISASI (6 Item)
  // ==========================================
  {
    id: 'osis',
    nama: 'OSIS',
    namaLengkap: 'OSIS (Organisasi Siswa Intra Sekolah)',
    jenis: 'ORGANISASI',
    subKategori: 'Kepemimpinan & Manajemen',
    ikon: 'award',
    pembina: 'Aditya Mahendra, S.Pd.',
    hariSingkat: 'Rabu (+ Piket & Rapat Event)',
    hariList: ['Rabu'],
    jadwalLengkap:
      'Pertemuan rutin setiap hari Rabu, pembagian jadwal piket mingguan, serta rapat khusus menjelang setiap event sekolah.',
    ringkasan:
      'Motor penggerak utama berbagai acara bergengsi sekolah mulai dari MPLS, classmeeting, hingga pentas seni akbar.',
    kegiatan:
      'Sebagai jantung pergerakan siswa di SMK Harapan Bangsa, OSIS menjadi motor penggerak dan eksekutor acara-acara besar sekolah seperti Masa Pengenalan Lingkungan Sekolah (MPLS), classmeeting antarjurusan, peringatan hari besar, hingga pentas seni tahunan. Kamu juga akan terlibat langsung dalam koordinasi piket mingguan dan rapat strategis lintas divisi.',
    kelebihan: [
      'Melatih mental baja dan ketangguhan saat memimpin acara berskala sekolah.',
      'Mengasah kemampuan manajemen event, penyusunan proposal, hingga eksekusi teknis.',
      'Membangun jiwa kepemimpinan dan keterampilan komunikasi publik yang persuasif.',
      'Menumbuhkan kesiapan menerima arahan, kritik, dan masukan secara profesional.'
    ]
  },
  {
    id: 'mpk',
    nama: 'MPK',
    namaLengkap: 'MPK (Majelis Perwakilan Kelas)',
    jenis: 'ORGANISASI',
    subKategori: 'Legislatif & Aspirasi Siswa',
    ikon: 'scale',
    pembina: 'Clarissa Aurelia, S.Pd.',
    hariSingkat: 'Senin',
    hariList: ['Senin'],
    jadwalLengkap: 'Pertemuan rutin setiap hari Senin.',
    ringkasan:
      'Lembaga legislatif siswa yang menampung aspirasi setiap kelas sekaligus mengawasi kinerja program kerja OSIS.',
    kegiatan:
      'MPK berperan sebagai lembaga legislatif tertinggi di tingkat siswa. Di sini kamu aktif menjaring aspirasi, ide, dan masukan dari seluruh perwakilan kelas, merumuskan aturan organisasi bersama, serta melakukan fungsi pengawasan dan evaluasi objektif terhadap pelaksanaan program kerja OSIS agar tetap berdampak bagi seluruh warga sekolah.',
    kelebihan: [
      'Melatih pola pikir kritis, analitis, dan solutif terhadap dinamika kehidupan sekolah.',
      'Mengasah kemampuan diplomasi, negosiasi, dan teknik bersidang yang tertib.',
      'Membiasakan budaya musyawarah mufakat yang adil dan demokratis.',
      'Menjadi penyambung suara resmi perwakilan siswa di hadapan manajemen sekolah.'
    ]
  },
  {
    id: 'pramuka',
    nama: 'PRAMUKA',
    namaLengkap: 'PRAMUKA (Praja Muda Karana)',
    jenis: 'ORGANISASI',
    subKategori: 'Kepanduan & Pengabdian',
    ikon: 'compass',
    pembina: 'Alesha Humaira, S.Pd.',
    hariSingkat: 'Kamis & Jumat',
    hariList: ['Kamis', 'Jumat'],
    jadwalLengkap:
      'Pertemuan rutin internal setiap hari Kamis, serta kegiatan membimbing adik-adik ekstrakurikuler Pramuka setiap hari Jumat.',
    ringkasan:
      'Wadah pendidikan kepanduan, kepemimpinan lapangan, teknik survival alam terbuka, dan pengabdian masyarakat.',
    kegiatan:
      'Dewan Ambalan Pramuka SMK Harapan Bangsa menggelar pendidikan kepanduan modern yang memadukan kedisiplinan, kepemimpinan lapangan, keterampilan tali-temali, navigasi dan survival alam terbuka, hingga aksi bakti sosial. Setiap hari Kamis difokuskan untuk penguatan internal pengurus, dan pada hari Jumat anggota turun langsung membimbing adik-adik ekstrakurikuler Pramuka.',
    kelebihan: [
      'Membentuk kemandirian sejati dan kemampuan bertahan dalam berbagai situasi lapangan.',
      'Menempa karakter tangguh, jujur, disiplin, dan bertanggung jawab.',
      'Melatih jiwa kepemimpinan sekaligus kemampuan mentoring saat membimbing adik kelas di hari Jumat.',
      'Memperluas jaringan persaudaraan antar-penegak melalui perkemahan dan bakti masyarakat.'
    ]
  },
  {
    id: 'pmr',
    nama: 'PMR',
    namaLengkap: 'PMR (Palang Merah Remaja)',
    jenis: 'ORGANISASI',
    subKategori: 'Kesehatan & Kemanusiaan',
    ikon: 'heart-pulse',
    pembina: 'Naura Azzahra, S.Kep.',
    hariSingkat: 'Selasa',
    hariList: ['Selasa'],
    jadwalLengkap: 'Pertemuan dan latihan rutin setiap hari Selasa.',
    ringkasan:
      'Garda terdepan pertolongan pertama (P3K) sekolah, tim medis upacara maupun event, dan duta edukasi hidup sehat.',
    kegiatan:
      'Anggota PMR Wira SMK Harapan Bangsa merupakan garda terdepan kemanusiaan di lingkungan sekolah. Kamu akan berlatih praktik pertolongan pertama pada kecelakaan (P3K), penanganan cedera ringan hingga evakuasi darurat, bertugas sebagai tim kesehatan siaga saat upacara dan event olahraga sekolah, serta mengampanyekan pola hidup bersih dan sehat.',
    kelebihan: [
      'Menguasai ilmu medis dasar dan teknik P3K yang sangat berguna seumur hidup.',
      'Melatih kesigapan, ketenangan, dan ketepatan bertindak dalam kondisi darurat.',
      'Menumbuhkan rasa empati, kepedulian sosial, dan semangat kerelawanan yang tinggi.',
      'Mendapatkan pengalaman langsung bertugas di tim kesehatan berbagai acara resmi.'
    ]
  },
  {
    id: 'rohis',
    nama: 'ROHIS',
    namaLengkap: 'ROHIS (Kerohanian Islam)',
    jenis: 'ORGANISASI',
    subKategori: 'Spiritual & Karakter',
    ikon: 'book-open',
    pembina: 'Ustadz Ahmad Fauzi, S.Pd.I.',
    hariSingkat: 'Selasa',
    hariList: ['Selasa'],
    jadwalLengkap: 'Pertemuan rutin setiap hari Selasa.',
    ringkasan:
      'Pusat syiar remaja melalui kajian keislaman inspiratif, tilawah/tahsin Al-Qur\'an, PHBI, dan aksi sosial penuh berkah.',
    kegiatan:
      'ROHIS menjadi rumah bagi pelajar muslim untuk bertumbuh bersama dalam kebaikan. Kegiatannya mencakup kajian keislaman yang relevan dengan dunia remaja SMK, kelas tilawah dan perbaikan bacaan (tahsin) Al-Qur\'an, kepanitiaan Peringatan Hari Besar Islam (PHBI) seperti Maulid Nabi dan Ramadhan Fest, serta gerakan infak dan bakti sosial.',
    kelebihan: [
      'Menghadirkan lingkungan pergaulan yang positif, suportif, dan saling menguatkan.',
      'Memperdalam pemahaman agama secara moderat, sejuk, dan aplikatif.',
      'Melatih keterampilan public speaking islami sebagai MC, moderator, maupun dai muda.',
      'Membangun fondasi akhlak mulia yang selaras dengan etos kerja profesional.'
    ]
  },
  {
    id: 'paskibra',
    nama: 'PASKIBRA',
    namaLengkap: 'PASKIBRA (Pasukan Pengibar Bendera)',
    jenis: 'ORGANISASI',
    subKategori: 'Kedisiplinan & Tata Upacara',
    ikon: 'flag',
    pembina: 'Raka Adhitama, S.Pd.',
    hariSingkat: 'Senin',
    hariList: ['Senin'],
    jadwalLengkap: 'Latihan rutin setiap hari Senin.',
    ringkasan:
      'Pasukan elite sekolah dalam Peraturan Baris-Berbaris (PBB), tata upacara bendera presisi, dan pembinaan fisik prima.',
    kegiatan:
      'PASKIBRA SMK Harapan Bangsa menempa siswa menjadi pribadi berkarakter kuat melalui pelatihan Peraturan Baris-Berbaris (PBB) tingkat lanjut, penguasaan formasi pasukan pengibar bendera, tata laksana upacara bendera resmi sekolah, serta program pembinaan ketahanan fisik dan mental yang terukur.',
    kelebihan: [
      'Membentuk kedisiplinan tinggi, manajemen waktu ketat, dan kepatuhan pada komando.',
      'Melatih postur tubuh yang tegap, bugar, dan berwibawa.',
      'Membangun kekompakan tim tingkat tinggi di mana satu gerakan adalah cerminan bersama.',
      'Membuka peluang emas mengikuti seleksi Paskibraka tingkat kota/kabupaten, provinsi, hingga nasional.'
    ]
  },

  // ==========================================
  // B. KATEGORI EKSTRAKURIKULER (8 Item)
  // ==========================================
  {
    id: 'tari',
    nama: 'TARI',
    namaLengkap: 'Ekstrakurikuler Seni Tari',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Seni & Musik',
    ikon: 'sparkles',
    pembina: 'Naresha Adeline, S.Sn.',
    hariSingkat: 'Rabu',
    hariList: ['Rabu'],
    jadwalLengkap: 'Latihan rutin setiap hari Rabu.',
    ringkasan:
      'Eksplorasi keindahan tari tradisional Nusantara dan tari kreasi modern untuk pentas seni maupun penyambutan tamu kehormatan.',
    kegiatan:
      'Di ekskul Tari, kamu diajak mengeksplorasi kekayaan gerak tari tradisional Nusantara yang dipadukan dengan koreografi tari kreasi modern yang dinamis. Tim Tari rutin tampil memukau pada gelaran pentas seni sekolah, acara pelepasan siswa, penyambutan tamu penting industri, hingga festival seni antar-pelajar.',
    kelebihan: [
      'Menyalurkan bakat seni gerak dan ekspresi kreatif secara terarah.',
      'Melatih kelenturan tubuh, keseimbangan, dan kepekaan terhadap irama musik.',
      'Meningkatkan rasa percaya diri untuk tampil mempesona di atas panggung besar.',
      'Ikut ambil bagian aktif dalam melestarikan warisan budaya Nusantara.'
    ]
  },
  {
    id: 'marching-band',
    nama: 'MARCHING BAND',
    namaLengkap: 'Ekstrakurikuler Marching Band',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Seni & Musik',
    ikon: 'music',
    pembina: 'Celine Adhisty, S.Sn.',
    hariSingkat: 'Senin',
    hariList: ['Senin'],
    jadwalLengkap: 'Latihan rutin setiap hari Senin.',
    ringkasan:
      'Perpaduan megah harmoni musik tiup, dentuman perkusi, dan baris-berbaris dalam formasi display untuk parade dan seremoni.',
    kegiatan:
      'Marching Band SMK Harapan Bangsa menggabungkan keahlian memainkan instrumen musik tiup (brass), instrumen perkusi (battery & pit), serta color guard dalam formasi baris-berbaris yang megah. Setiap latihan membangun sinkronisasi aransemen lagu dan pola langkah untuk memeriahkan parade daerah maupun seremoni akbar sekolah.',
    kelebihan: [
      'Mengasah musikalitas, pembacaan partitur, dan kepekaan tempo secara mendalam.',
      'Melatih konsentrasi tinggi karena memadukan teknik musik sekaligus pergerakan formasi.',
      'Mempererat kekompakan dan sinergi puluhan personel dalam satu harmoni utuh.',
      'Menumbuhkan kebanggaan tampil sebagai ikon kemeriahan dan prestise sekolah.'
    ]
  },
  {
    id: 'futsal',
    nama: 'FUTSAL',
    namaLengkap: 'Ekstrakurikuler Futsal (Putra & Putri)',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Olahraga',
    ikon: 'trophy',
    pembina: 'Daffa Alfariz, S.Pd.',
    hariSingkat: 'Rabu (Putra) & Kamis (Putri)',
    hariList: ['Rabu', 'Kamis'],
    jadwalLengkap:
      'Latihan rutin setiap hari Rabu (Tim Putra) dan hari Kamis (Tim Putri).',
    ringkasan:
      'Pembinaan teknik olah bola, taktik permainan cepat, penguatan fisik, dan sparring kompetitif menuju turnamen antar-SMK.',
    kegiatan:
      'Ekskul Futsal membuka ruang seluas-luasnya bagi siswa putra maupun putri yang haus prestasi di lapangan. Sesi latihan meliputi penguatan teknik dasar (passing, control, shooting), skema taktik bertahan dan menyerang, latihan daya tahan fisik, hingga laga uji coba (sparring) rutin sebagai persiapan menghadapi turnamen bergengsi antar-SMK.',
    kelebihan: [
      'Menjaga kebugaran fisik, kecepatan lari, dan daya tahan tubuh tetap prima.',
      'Menjadi wadah resmi pembinaan prestasi olahraga bagi siswa putra maupun putri.',
      'Melatih sportivitas, mental juara, dan pengambilan keputusan cepat di lapangan.',
      'Membangun persahabatan solid melalui kerja sama tim yang intens.'
    ]
  },
  {
    id: 'badminton',
    nama: 'BADMINTON',
    namaLengkap: 'Ekstrakurikuler Badminton',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Olahraga',
    ikon: 'feather',
    pembina: 'Alvaro Danendra, S.Pd.',
    hariSingkat: 'Sabtu',
    hariList: ['Sabtu'],
    jadwalLengkap: 'Latihan rutin setiap hari Sabtu.',
    ringkasan:
      'Pelatihan teknik pukulan presisi, kelincahan footwork, strategi tunggal/ganda, dan turnamen internal di akhir pekan.',
    kegiatan:
      'Ekstrakurikuler Badminton melatih penguasaan teknik pukulan lengkap mulai dari servis, lob, dropshot, net play, hingga smash bertenaga. Siswa juga dibimbing menguasai pola footwork yang efisien untuk nomor tunggal maupun ganda, lengkap dengan sesi pertandingan internal berkala untuk menguji jam terbang bertanding.',
    kelebihan: [
      'Melatih kelincahan refleks mata-tangan dan kecepatan perubahan arah gerak.',
      'Mengasah fokus, ketenangan, dan strategi membaca permainan lawan.',
      'Meningkatkan stamina kardio di akhir pekan tanpa mengganggu jadwal jam belajar utama.',
      'Menyiapkan bibit atlet bulu tangkis untuk kejuaraan tingkat pelajar.'
    ]
  },
  {
    id: 'vollyball',
    nama: 'VOLLYBALL',
    namaLengkap: 'Ekstrakurikuler Vollyball (Putra & Putri)',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Olahraga',
    ikon: 'medal',
    pembina: 'Alvaro Danendra, S.Pd.',
    hariSingkat: 'Rabu (Putra) & Kamis (Putri)',
    hariList: ['Rabu', 'Kamis'],
    jadwalLengkap:
      'Latihan rutin setiap hari Rabu (Tim Putra) dan hari Kamis (Tim Putri).',
    ringkasan:
      'Latihan terpadu passing, smash eksplosif, blocking kokoh, rotasi taktis, serta persiapan kejuaraan bola voli pelajar.',
    kegiatan:
      'Dengan pembagian jadwal khusus Tim Putra dan Tim Putri, ekstrakurikuler Vollyball melatih fundamental bola voli secara intensif: akurasi passing bawah dan atas, ketajaman umpan tosser, lompatan smash, teknik blocking di net, hingga koordinasi rotasi formasi tim guna menghadapi kejuaraan bola voli antar-pelajar.',
    kelebihan: [
      'Membangun komunikasi cepat, tegas, dan saling percaya di tengah tensi pertandingan.',
      'Meningkatkan kekuatan otot tubuh bagian atas, lompatan vertikal, dan kelenturan.',
      'Memperkuat solidaritas tim baik di skuad putra maupun skuad putri.',
      'Membuka peluang berprestasi di kompetisi bola voli tingkat daerah hingga provinsi.'
    ]
  },
  {
    id: 'komputer',
    nama: 'KOMPUTER',
    namaLengkap: 'Ekstrakurikuler Komputer & IT Club',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Teknologi & Bahasa',
    ikon: 'cpu',
    pembina: 'Kenzo Alexander, S.Kom.',
    hariSingkat: 'Selasa',
    hariList: ['Selasa'],
    jadwalLengkap: 'Pertemuan dan praktik rutin setiap hari Selasa.',
    ringkasan:
      'Praktik skill digital kekinian, pemrograman web/aplikasi, desain grafis kreatif, troubleshooting PC, hingga persiapan LKS.',
    kegiatan:
      'IT Club SMK Harapan Bangsa adalah laboratorium inovasi bagi calon talenta digital. Setiap minggunya kamu akan praktik langsung membuat website dan aplikasi modern, merancang karya desain grafis UI/UX, melakukan perakitan dan troubleshooting perangkat keras PC, serta mengikuti pembinaan intensif untuk Lomba Kompetensi Siswa (LKS).',
    kelebihan: [
      'Materi praktik sangat relevan dengan kebutuhan nyata industri digital dan teknologi.',
      'Membantu siswa membangun portofolio proyek teknologi profesional sejak bangku SMK.',
      'Membuka peluang luas karier IT, freelance digital, hingga juara LKS tingkat nasional.',
      'Mengasah kemampuan problem solving logis dan kolaborasi berbasis proyek.'
    ]
  },
  {
    id: 'english-club',
    nama: 'ENGLISH CLUB',
    namaLengkap: 'Ekstrakurikuler English Club',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Teknologi & Bahasa',
    ikon: 'globe',
    pembina: 'Renata Calista, S.Pd.',
    hariSingkat: 'Rabu',
    hariList: ['Rabu'],
    jadwalLengkap: 'Pertemuan rutin setiap hari Rabu.',
    ringkasan:
      'Latihan bahasa Inggris aktif dan seru lewat public speaking, debat kompetitif, storytelling ekspresif, dan game edukatif.',
    kegiatan:
      'Lupakan cara belajar bahasa yang kaku! Di English Club, kamu diajak mempraktikkan bahasa Inggris secara aktif dan menyenangkan melalui sesi public speaking, debat ala parlemen, storytelling penuh penghayatan, diskusi topik global, serta permainan edukatif interaktif yang membuat kosakata dan pelafalanmu berkembang pesat.',
    kelebihan: [
      'Menghilangkan rasa gugup dan takut salah saat berbicara dalam bahasa Inggris.',
      'Meningkatkan daya saing lulusan SMK di dunia kerja perusahaan multinasional.',
      'Mempersiapkan kesiapan wawancara kerja berbahasa Inggris dan seleksi beasiswa.',
      'Melatih logika argumentasi dan kefasihan presentasi di hadapan audiens.'
    ]
  },
  {
    id: 'japanese-club',
    nama: 'JAPANESE CLUB',
    namaLengkap: 'Ekstrakurikuler Japanese Club (Nihongo)',
    jenis: 'EKSTRAKURIKULER',
    subKategori: 'Teknologi & Bahasa',
    ikon: 'languages',
    pembina: 'Keisha Anindya, S.Pd.',
    hariSingkat: 'Selasa',
    hariList: ['Selasa'],
    jadwalLengkap: 'Pertemuan rutin setiap hari Selasa.',
    ringkasan:
      'Pembelajaran aksara Hiragana & Katakana, percakapan praktis, eksplorasi budaya Jepang, serta wawasan karier industri Jepang.',
    kegiatan:
      'Japanese Club memfasilitasi siswa mengenal bahasa dan etos kerja Negeri Sakura secara terstruktur. Mulai dari penguasaan penulisan huruf Hiragana dan Katakana, praktik percakapan sehari-hari (kaiwa), pengenalan tradisi dan budaya modern Jepang, hingga pembekalan wawasan peluang magang dan karier resmi di perusahaan Jepang.',
    kelebihan: [
      'Membuka wawasan global dan pemahaman lintas budaya kerja internasional.',
      'Menjadi bekal awal yang sangat berharga bagi siswa SMK yang berminat magang atau bekerja ke Jepang.',
      'Melatih ketekunan dan etika komunikasi sopan ala budaya profesional Jepang.',
      'Belajar bahasa asing baru dengan suasana klub yang akrab dan penuh antusiasme.'
    ]
  }
];
