export const profile = {
  name: "Farhan Ra'uf Jufadli",

  roles: [
    "IT Support & Technical Support",
    "Network & Infrastructure Support",
    "Junior Web Developer",
  ],

  tagline:
    "Berfokus pada dukungan infrastruktur IT, konfigurasi jaringan, serta pengembangan aplikasi web yang efisien untuk menunjang operasional perusahaan.",

  bio: `Saya adalah lulusan Sarjana Terapan (D4) Teknologi Rekayasa Perangkat Lunak, Politeknik Negeri Padang (IPK 3,53) dengan kompetensi yang memadukan dukungan teknis infrastruktur IT dan pengembangan sistem informasi berbasis web.

Selama menempuh pendidikan dan pengalaman magang di PT Riau Sakti United Plantations (Sambu Group), saya terlibat langsung dalam membangun sistem informasi rekrutmen karyawan berbasis web menggunakan Laravel, PHP, dan MySQL mulai dari perancangan basis data hingga penerapan fitur pendukung seleksi kandidat. Di samping pengembangan aplikasi, saya juga terbiasa menangani instalasi perangkat keras dan sistem operasi, troubleshooting komputer, konfigurasi jaringan LAN, serta integrasi perangkat CCTV dan Internet of Things (IoT) di lapangan.

Saya terbiasa bekerja secara sistematis, teliti dalam menyusun dokumentasi teknis, dan cepat beradaptasi dengan teknologi baru untuk memberikan solusi yang andal bagi tim maupun pengguna.`,

  location: "Padang, Sumatera Barat",
  email: "farhanrauf2019@gmail.com",
  phone: "+62 895-3598-35741",
  whatsapp: "https://wa.me/62895359835741",
  linkedin: "https://www.linkedin.com/in/farhanrauf29",

  cv: "/CV_Farhan_Rauf_Jufadli.pdf",
  photo: "/profile.jpg",
};

export const interests = [
  "IT Support & Troubleshooting",
  "Computer Networking & Infrastructure",
  "Hardware & Software Installation",
  "Full-Stack Web Development (Laravel & PHP)",
  "Database Management (MySQL)",
  "System Development & Git",
];

export const education = [
  {
    period: "2022 - 2026",
    title: "Teknologi Rekayasa Perangkat Lunak",
    org: "Politeknik Negeri Padang",
    location: "Padang, Sumatera Barat",
    degree: "Diploma IV / Sarjana Terapan",
    gpa: "IPK 3,53 / 4,0",
    desc: "Lulusan Jurusan Teknologi Informasi, Program Studi Teknologi Rekayasa Perangkat Lunak. Memiliki dasar kuat dalam rekayasa perangkat lunak, pengembangan sistem berbasis web, basis data, komunikasi data, jaringan komputer, dan technopreneur.",
    tags: [
      "Software Engineering",
      "Networking",
      "Database",
      "Laravel",
      "MySQL",
      "System Analysis",
    ],
  },
  {
    period: "2017 - 2020",
    title: "Teknik Komputer dan Jaringan",
    org: "SMK Negeri 3 Padang",
    location: "Padang, Sumatera Barat",
    degree: "Sekolah Menengah Kejuruan",
    gpa: "Nilai Rata-rata 83,46 / 100",
    desc: "Mempelajari pemrograman dasar, sistem komputer, simulasi digital, desain grafis, teknologi WAN, serta teknologi layanan jaringan.",
    tags: [
      "Computer Networking",
      "Basic Programming",
      "System Computer",
      "Network Services",
      "Graphic Design",
    ],
  },
];

export const experience = [
  {
    type: "work",
    period: "Agu - Des 2025",
    title: "Magang Pengembangan Sistem",
    org: "PT Riau Sakti United Plantations (Sambu Grup)",
    desc: "Merancang dan membangun sistem rekrutmen karyawan berbasis web menggunakan Laravel. Mengelola basis data MySQL, mengimplementasikan data pelamar dan tahapan rekrutmen, serta melakukan pengujian dan pemeliharaan sistem.",
    tags: ["Laravel", "MySQL", "Sistem Rekrutmen"],
    link: "https://drive.google.com/file/d/1WExyXYaAuF5Z6JnvQRJATFfU99Mi5o2Q/view?usp=drive_link",
  },
  {
    type: "work",
    period: "Jul - Sep 2019",
    title: "Magang Administrasi",
    org: "Kantor Imigrasi Kelas I TPI Padang",
    desc: "Membantu penginputan dan pengelolaan data administrasi, dokumen, serta arsip secara terstruktur untuk mendukung operasional dan pelayanan administrasi.",
    tags: ["Administrasi", "Arsip", "Ketelitian"],
    link: "https://drive.google.com/file/d/1s-u-GCgwIQgUEcf4t76mDel4RDROYftZ/view?usp=drive_link",
  },
  {
    type: "work",
    period: "Jan - Mar 2019",
    title: "Magang IT Support",
    org: "Visio Intech Computindo",
    desc: "Melakukan instalasi dan konfigurasi sistem operasi, perakitan dan perawatan komputer, konfigurasi jaringan LAN, serta troubleshooting perangkat dan periferal.",
    tags: ["Hardware", "LAN", "Troubleshooting"],
    link: "https://drive.google.com/file/d/17RR3SM01a0HhuYqrk7_jNrT3F503Aiug/view?usp=drive_link",
  },
];

export const timeline = [
  ...education.map((item) => ({ ...item, type: "edu" })),
  ...experience,
];

export const projects = [
  {
    title: "Sistem Rekrutmen Karyawan PT Riau Sakti United Plantations",
    category: "Capstone Project",
    period: "Semester 8 (2025/2026)",
    role: "Full Stack Developer",
    image: "/projects/recruitment/cover.png",
    images: [
      "/projects/recruitment/screen-14.png",
      "/projects/recruitment/screen-02.png",
      "/projects/recruitment/screen-03.png",
      "/projects/recruitment/screen-04.png",
      "/projects/recruitment/screen-05.png",
      "/projects/recruitment/screen-06.png",
      "/projects/recruitment/screen-07.png",
      "/projects/recruitment/screen-08.png",
      "/projects/recruitment/screen-09.png",
      "/projects/recruitment/screen-10.png",
      "/projects/recruitment/screen-11.png",
      "/projects/recruitment/screen-12.png",
      "/projects/recruitment/screen-13.png",
      "/projects/recruitment/screen-15.png",
      "/projects/recruitment/screen-16.png",
      "/projects/recruitment/screen-17.png",
    ],
    githubUrl: "https://github.com/FarhanRauf29/recruitment-system",
    tech: ["Laravel", "MySQL", "Figma", "Google Colab"],
    icon: "users",
    desc: "Sistem web terintegrasi untuk mengelola rekrutmen dari pengelolaan lowongan dan pendaftaran pelamar hingga verifikasi berkas, psikotes, pemeriksaan kesehatan, dan wawancara. Modul Sistem Pendukung Keputusan menggunakan SAW dan TOPSIS untuk membantu penilaian serta pemeringkatan kandidat.",
    overview:
      "Sistem rekrutmen terpadu yang membantu proses pencarian kandidat hingga penilaian akhir melalui satu platform berbasis web.",
    problem:
      "Proses rekrutmen sebelumnya memerlukan pencatatan berulang, pengelolaan berkas secara terpisah, serta penilaian kandidat yang sulit dipantau secara konsisten.",
    solution:
      "Membangun aplikasi Laravel yang mengintegrasikan lowongan, pendaftaran, tahapan seleksi, pengunggahan berkas, dan perankingan kandidat menggunakan metode SAW dan TOPSIS.",
    features: [
      "Pengelolaan lowongan dan kandidat",
      "Seleksi administrasi dan psikotes",
      "Penjadwalan wawancara",
      "Pemeriksaan kesehatan",
      "Perankingan kandidat SAW dan TOPSIS",
      "Dashboard monitoring rekrutmen",
    ],
    process: [
      "Analisis alur proses rekrutmen",
      "Perancangan antarmuka dengan Figma",
      "Pengembangan sistem menggunakan Laravel",
      "Pengelolaan data kandidat dengan MySQL",
      "Pengujian alur rekrutmen",
      "Pemeliharaan dan penyempurnaan fitur",
    ],
    challenges: [
      "Menyeragamkan tahapan seleksi",
      "Menjaga ketepatan perankingan kandidat",
      "Mengelola data pelamar dalam volume besar",
    ],
    result:
      "Mendukung proses rekrutmen yang lebih terstruktur, terdokumentasi, mudah dipantau, dan dapat dipertanggungjawabkan.",
  },
  {
    title: "Pengelolaan Stok Gudang Frozen Food (K-Means)",
    category: "Capstone Project",
    period: "Semester 6 (2025/2026)",
    role: "Full Stack Developer",
    image: "/projects/frozen-stock/landing-cover.png",
    images: [
      "/projects/frozen-stock/kmeans-analysis.png",
      "/projects/frozen-stock/register.png",
      "/projects/frozen-stock/login.png",
      "/projects/frozen-stock/admin-dashboard.png",
      "/projects/frozen-stock/products.png",
      "/projects/frozen-stock/stock-list.png",
      "/projects/frozen-stock/stock-detail.png",
      "/projects/frozen-stock/incoming-list.png",
      "/projects/frozen-stock/incoming-detail.png",
      "/projects/frozen-stock/customers.png",
    ],
    githubUrl: "https://github.com/FarhanRauf29/frozenfood-K-Means",
    tech: ["Laravel", "MySQL", "Figma", "Google Colab"],
    icon: "box",
    desc: "Aplikasi web untuk mengelola produk, persediaan, dan transaksi barang masuk pada gudang frozen food. Analisis K-Means mengelompokkan produk berdasarkan data penjualan menjadi tingkat permintaan tinggi, sedang, dan rendah sebagai bahan pertimbangan pengadaan.",
    overview:
      "Platform terpusat untuk mengelola data produk, stok gudang, barang masuk, pelanggan, dan hasil analisis penjualan frozen food.",
    problem:
      "Pencatatan stok secara manual menyulitkan pemantauan persediaan dan pola penjualan, sehingga produk berisiko menumpuk atau kehabisan.",
    solution:
      "Mengembangkan aplikasi Laravel dan MySQL untuk pencatatan serta pemantauan persediaan, dilengkapi analisis K-Means untuk mengelompokkan produk menurut data penjualan.",
    features: [
      "Pengelolaan data produk dan persediaan",
      "Pencatatan transaksi barang masuk dan keluar",
      "Riwayat dan detail stok produk",
      "Pengelolaan data pelanggan",
      "Pengelompokan permintaan produk dengan K-Means",
      "Ringkasan analisis penjualan per cluster",
    ],
    process: [
      "Identifikasi kebutuhan pengelolaan gudang",
      "Perancangan basis data dan antarmuka",
      "Implementasi pencatatan stok dan transaksi",
      "Pengujian algoritma K-Means",
      "Visualisasi hasil pengelompokan",
      "Pengujian dan pemeliharaan sistem",
    ],
    challenges: [
      "Menentukan parameter pengelompokan",
      "Menjaga akurasi data stok dan penjualan",
      "Menampilkan hasil klasifikasi secara mudah dipahami",
    ],
    result:
      "Menyediakan pencatatan persediaan yang lebih terstruktur serta ringkasan kelompok permintaan produk untuk membantu proses pemantauan dan perencanaan pengadaan.",
  },
  {
    title: "Sistem Informasi Penjadwalan Tugas Akhir (SITA)",
    category: "Academic Project",
    period: "Semester 5 (2024/2025)",
    role: "Full Stack Developer",
    image: "/projects/sita/dashboard.png",
    images: [
      "/projects/sita/dashboard-overview.png",
      "/projects/sita/bimbingan-list.png",
      "/projects/sita/bimbingan-detail.png",
      "/projects/sita/sidang-detail.png",
      "/projects/sita/nilai-sidang.png",
      "/projects/sita/tugas-akhir-detail.png",
      "/projects/sita/sidang-penilaian.png",
    ],
    githubUrl: "https://github.com/FarhanRauf29/SIINTAK",
    tech: ["Laravel", "MySQL", "Figma"],
    icon: "calendar",
    desc: "Solusi digital penjadwalan sidang dan konsultasi tugas akhir antara mahasiswa, dosen pembimbing, dosen penguji, dan admin. Fitur: pengajuan dan persetujuan jadwal, notifikasi otomatis, histori pengajuan, serta pengelolaan data dosen dan mahasiswa.",
    overview:
      "Platform terpusat untuk mengelola pengajuan, persetujuan, dan penjadwalan sidang tugas akhir secara transparan.",
    problem:
      "Penjadwalan manual berpotensi terjadi benturan jadwal, proses konfirmasi yang lambat, serta minimnya transparansi dan riwayat pengajuan.",
    solution:
      "Membangun sistem Laravel yang menyediakan alur pengajuan jadwal, persetujuan dosen, pengaturan admin, histori, dan pemberitahuan otomatis.",
    features: [
      "Pengajuan jadwal sidang",
      "Persetujuan dosen pembimbing dan penguji",
      "Pengaturan jadwal oleh admin",
      "Notifikasi proses jadwal",
      "Histori pengajuan",
      "Pengelolaan data pengguna",
    ],
    process: [
      "Analisis alur akademik tugas akhir",
      "Perancangan use case dan antarmuka",
      "Pengembangan modul pengajuan jadwal",
      "Integrasi persetujuan pengguna",
      "Pengujian alur jadwal",
      "Evaluasi hasil penggunaan",
    ],
    challenges: [
      "Menghindari konflik jadwal",
      "Memastikan hak akses pengguna",
      "Menjaga status pengajuan tetap sinkron",
    ],
    result:
      "Proses penjadwalan menjadi lebih efisien, terdokumentasi, dan mudah dipantau oleh seluruh pihak terkait.",
  },
  {
    title: "Sistem Informasi Inventaris Barang Labor TI",
    category: "Project Based Learning",
    period: "Semester 4 (2023/2024)",
    role: "UI/UX Designer & Tester",
    image: "/projects/siib-ti/cover.png",
    images: [
      "/projects/siib-ti/admin-dashboard.png",
      "/projects/siib-ti/video-modal.png",
      "/projects/siib-ti/students.png",
      "/projects/siib-ti/categories.png",
      "/projects/siib-ti/profile-settings.png",
      "/projects/siib-ti/borrow-today.png",
      "/projects/siib-ti/borrow-history.png",
      "/projects/siib-ti/borrow-reports.png",
      "/projects/siib-ti/administrators.png",
    ],
    githubUrl: "https://github.com/FarhanRauf29/PBL_SIIB-TI_Kelompok3",
    tech: ["Laravel", "MySQL", "Figma"],
    icon: "database",
    desc: "Sistem informasi untuk membantu Labor Teknologi Informasi mengelola data barang dan kategori, mahasiswa, administrator, serta aktivitas peminjaman. Sistem juga menyediakan riwayat dan laporan peminjaman agar pencatatan aset lebih terpusat.",
    overview:
      "Aplikasi inventaris labor yang menyatukan pengelolaan barang, kategori, data mahasiswa, administrator, dan proses peminjaman dalam satu sistem.",
    problem:
      "Pencatatan inventaris dan peminjaman yang terpisah menyulitkan petugas memperbarui data barang, memantau peminjaman, serta menelusuri riwayat penggunaan aset.",
    solution:
      "Merancang antarmuka dan menguji sistem berbasis Laravel dan MySQL untuk mengelola data inventaris serta mendukung pencatatan, pemantauan, dan pelaporan peminjaman.",
    features: [
      "Pengelolaan kategori dan data barang",
      "Pengelolaan data mahasiswa dan administrator",
      "Pencatatan peminjaman harian",
      "Riwayat peminjaman dengan filter",
      "Laporan peminjaman berdasarkan rentang tanggal",
      "Dashboard ringkasan inventaris dan peminjaman",
    ],
    process: [
      "Observasi kebutuhan inventaris Labor TI",
      "Perancangan UI/UX dengan Figma",
      "Perancangan alur data barang dan peminjaman",
      "Implementasi dan integrasi sistem",
      "Pengujian tampilan serta alur penggunaan",
      "Evaluasi dan penyempurnaan antarmuka",
    ],
    challenges: [
      "Menjaga konsistensi data inventaris",
      "Memudahkan pelacakan status peminjaman",
      "Menyajikan alur kerja yang mudah digunakan petugas",
    ],
    result:
      "Menyediakan alur inventaris dan peminjaman yang lebih terpusat, dilengkapi riwayat serta laporan untuk membantu petugas memantau penggunaan barang.",
  },
  {
    title: "Mobile App Prototype M-Banking",
    category: "UI/UX Design Project",
    period: "Semester 4 (2023/2024)",
    role: "UI/UX Designer",
    image: "/projects/mbanking-prototype/cover-prototype-board.png",
    images: [
      "/projects/mbanking-prototype/beneficiary-form.png",
      "/projects/mbanking-prototype/welcome-screen.png",
      "/projects/mbanking-prototype/onboarding-benefits.png",
      "/projects/mbanking-prototype/home-dashboard.png",
      "/projects/mbanking-prototype/transfer-options.png",
      "/projects/mbanking-prototype/add-beneficiary.png",
      "/projects/mbanking-prototype/requestable-cards.png",
    ],
    externalUrl:
      "https://www.figma.com/design/iXcO0ll2h2geBihdUVpgxt/Mobile-App-Prototype-M-Banking?m=auto&t=8odslJ3HJMwhyE6o-1",
    externalLabel: "Buka prototype Figma",
    tech: ["Figma", "Mobile App Prototype", "Interaction Design"],
    icon: "box",
    desc: "Prototype aplikasi mobile banking yang menggambarkan perjalanan pengguna dari halaman sambutan dan onboarding hingga dashboard, transfer, pengelolaan penerima, dan pilihan kartu. Desain berfokus pada alur yang mudah diikuti dan tampilan yang konsisten di setiap layar.",
    overview:
      "Rancangan prototype M-Banking untuk memperlihatkan susunan layar dan alur utama yang dapat dijelajahi melalui prototype Figma.",
    problem:
      "Alur layanan perbankan digital perlu tersusun jelas agar pengguna dapat menemukan informasi akun dan memahami langkah untuk melakukan aktivitas seperti transfer atau mengelola kartu.",
    solution:
      "Menyusun rangkaian layar mobile dan menghubungkannya dalam prototype Figma, mulai dari onboarding dan dashboard hingga transfer serta pengelolaan penerima dan kartu.",
    features: [
      "Halaman sambutan, login, dan onboarding",
      "Dashboard akun dan akses cepat ke layanan",
      "Pilihan transfer bank, bulk, dan internasional",
      "Formulir penambahan penerima",
      "Daftar kartu yang dapat diminta",
      "Navigasi layanan dalam tampilan mobile",
    ],
    process: [
      "Menyusun kebutuhan dan alur layar aplikasi",
      "Merancang tampilan antarmuka mobile di Figma",
      "Menjaga pola navigasi dan komponen antarlayar",
      "Menghubungkan layar menjadi prototype interaktif",
      "Meninjau alur penggunaan dan memperbaiki tampilan",
    ],
    challenges: [
      "Menyusun banyak alur layanan dalam navigasi yang ringkas",
      "Menjaga konsistensi komponen pada ukuran layar mobile",
      "Membuat perpindahan antarlayar mudah dipahami",
    ],
    result:
      "Menghasilkan prototype Figma yang dapat digunakan untuk mempresentasikan dan meninjau alur serta tampilan aplikasi. Prototype ini berfokus pada desain dan demonstrasi interaksi, bukan layanan transaksi perbankan yang terhubung ke backend.",
  },
  {
    title: "Mobile App Prototype Toko Elektronik",
    category: "UI/UX Design Project",
    period: "Semester 4 (2023/2024)",
    role: "UI/UX Designer",
    image: "/projects/electronics-store/cover-prototype-board.png",
    images: [
      "/projects/electronics-store/splash-screen.png",
      "/projects/electronics-store/home-dashboard.png",
      "/projects/electronics-store/product-search.png",
      "/projects/electronics-store/product-detail.png",
    ],
    externalUrl:
      "https://www.figma.com/design/i5C6cmDSBkq4wfbqZrQjjA/Mobile-App-Prototype-Toko-Online-Farhan?t=8odslJ3HJMwhyE6o-1",
    externalLabel: "Buka prototype Figma",
    tech: ["Figma", "Mobile App Prototype", "Interaction Design"],
    icon: "box",
    desc: "Prototype toko online mobile yang membantu pengguna menjelajahi produk elektronik, mencari barang, dan melihat informasi produk dalam alur yang sederhana. Desain menampilkan katalog, harga, serta detail produk dengan tata letak yang disesuaikan untuk layar ponsel.",
    overview:
      "Rancangan aplikasi belanja elektronik untuk memperlihatkan alur dari halaman pembuka menuju katalog, pencarian, dan detail produk melalui prototype Figma.",
    problem:
      "Pada layar ponsel, pengguna perlu menemukan produk dan memahami informasi penting seperti nama, gambar, serta harga tanpa harus melewati alur yang membingungkan.",
    solution:
      "Menyusun prototype mobile dengan halaman pembuka, beranda berisi produk unggulan, halaman pencarian, serta tampilan detail produk yang saling terhubung.",
    features: [
      "Halaman pembuka aplikasi",
      "Beranda dengan produk baru dan populer",
      "Kartu produk dengan gambar dan harga",
      "Pencarian produk dan kategori",
      "Halaman detail produk",
      "Navigasi utama untuk berpindah antarbagian",
    ],
    process: [
      "Menyusun alur utama pengalaman belanja",
      "Merancang tampilan mobile di Figma",
      "Menata informasi katalog dan produk",
      "Menghubungkan halaman dalam prototype interaktif",
      "Meninjau konsistensi layout dan navigasi",
    ],
    challenges: [
      "Menampilkan informasi produk dengan jelas pada layar kecil",
      "Menjaga konsistensi komponen di setiap halaman",
      "Membuat perpindahan dari katalog ke detail mudah dipahami",
    ],
    result:
      "Menghasilkan prototype Figma yang dapat digunakan untuk mempresentasikan dan meninjau pengalaman menjelajahi produk. Prototype ini berfokus pada desain dan alur antarmuka, bukan aplikasi e-commerce dengan transaksi backend aktif.",
  },
  {
    title: "Mobile App Prototype Toko Lazada",
    category: "UI/UX Design Project",
    period: "Semester 4 (2023/2024)",
    role: "UI/UX Designer",
    image: "/projects/lazada-prototype/cover-prototype-board.png",
    images: [
      "/projects/lazada-prototype/prototype-flow.png",
      "/projects/lazada-prototype/splash-screen.png",
      "/projects/lazada-prototype/login.png",
      "/projects/lazada-prototype/home-dashboard.png",
      "/projects/lazada-prototype/product-search.png",
      "/projects/lazada-prototype/product-offer.png",
      "/projects/lazada-prototype/cart.png",
      "/projects/lazada-prototype/checkout.png",
      "/projects/lazada-prototype/order-confirmation.png",
    ],
    externalUrl:
      "https://www.figma.com/design/enn8oC7etAxLPIhZi0HQ1n/Mobile-App-Prototype-Toko-Lazada?t=8odslJ3HJMwhyE6o-1",
    externalLabel: "Buka prototype Figma",
    tech: ["Figma", "Mobile App Prototype", "Interaction Design"],
    icon: "box",
    desc: "Prototype aplikasi belanja Lazada untuk ponsel yang menggambarkan alur dari halaman pembuka dan login hingga mencari produk, melihat penawaran, mengelola keranjang, dan menyelesaikan checkout simulasi.",
    overview:
      "Rancangan antarmuka mobile yang memperlihatkan perjalanan belanja dari masuk ke aplikasi hingga halaman konfirmasi pesanan melalui prototype Figma.",
    problem:
      "Pengalaman belanja di ponsel perlu menyajikan katalog, informasi produk, keranjang, dan checkout dengan alur yang mudah dipahami serta konsisten.",
    solution:
      "Menyusun rangkaian layar mobile yang menghubungkan splash screen, login, beranda, pencarian, penawaran produk, keranjang, checkout, dan konfirmasi pesanan.",
    features: [
      "Halaman pembuka dan login",
      "Beranda dengan promosi serta kategori produk",
      "Pencarian dan penjelajahan produk",
      "Tampilan penawaran dan detail barang",
      "Keranjang dengan ringkasan item dan total",
      "Checkout dengan alamat serta pilihan pembayaran",
      "Halaman konfirmasi sebagai akhir alur prototype",
    ],
    process: [
      "Menyusun alur utama pengalaman belanja",
      "Merancang layar aplikasi mobile di Figma",
      "Menata informasi produk, keranjang, dan checkout",
      "Menghubungkan layar menjadi prototype interaktif",
      "Meninjau konsistensi tampilan dan navigasi",
    ],
    challenges: [
      "Menjaga alur belanja tetap jelas dari awal hingga checkout",
      "Menyusun informasi produk agar mudah dipindai di layar kecil",
      "Mempertahankan pola komponen dan navigasi yang konsisten",
    ],
    result:
      "Menghasilkan prototype Figma untuk mempresentasikan dan meninjau pengalaman belanja mobile. Halaman checkout dan konfirmasi merupakan simulasi alur antarmuka, bukan bukti transaksi atau integrasi pembayaran aktif.",
  },
  {
    title: "Mobile App Prototype Ojek Online",
    category: "UI/UX Design Project",
    period: "Semester 4 (2023/2024)",
    role: "UI/UX Designer",
    image: "/projects/ojek-online/cover-prototype-board.png",
    images: [
      "/projects/ojek-online/detail-02-ride-route.png",
      "/projects/ojek-online/detail-03-delivery-list.png",
      "/projects/ojek-online/detail-04-order-summary.png",
      "/projects/ojek-online/detail-05-settings.png",
      "/projects/ojek-online/detail-06-notifications.png",
      "/projects/ojek-online/detail-07-driver-chat.png",
    ],
    externalUrl:
      "https://www.figma.com/design/PbPcJgy1O00pCcM3qou8Nc/Mobile-App-Prototype-Ojek-Online?t=8odslJ3HJMwhyE6o-1",
    externalLabel: "Buka prototype Figma",
    tech: ["Figma", "Mobile App Prototype", "Interaction Design"],
    icon: "box",
    desc: "Prototype aplikasi ojek online yang menampilkan alur pengguna dan driver, mulai dari masuk aplikasi dan melihat rute hingga memantau pesanan, memperbarui status perjalanan, dan berkomunikasi melalui chat.",
    overview:
      "Rancangan antarmuka mobile untuk memperlihatkan alur pemesanan dan pengantaran, termasuk peta, ringkasan order, percakapan, notifikasi, dan pengaturan akun.",
    problem:
      "Dalam layanan antar, pengguna dan driver perlu memahami rute, informasi pesanan, serta perubahan status perjalanan dengan cepat dari layar ponsel.",
    solution:
      "Menyusun prototype Figma dengan alur untuk penumpang dan driver, dari akses akun dan peta perjalanan hingga daftar order, pembaruan status, chat, dan notifikasi.",
    features: [
      "Halaman login, pendaftaran, dan pemulihan kata sandi",
      "Peta untuk melihat rute dan titik perjalanan",
      "Daftar order serta ringkasan jumlah pesanan",
      "Status perjalanan seperti mulai jalan dan selesai antar",
      "Chat antara pengguna dan driver",
      "Notifikasi dan pengaturan akun",
    ],
    process: [
      "Menyusun skenario untuk pengguna dan driver",
      "Merancang layar serta navigasi mobile di Figma",
      "Menghubungkan peta, order, dan status perjalanan",
      "Membuat prototype interaktif antarlayar",
      "Meninjau konsistensi alur dan informasi",
    ],
    challenges: [
      "Menyajikan status perjalanan dengan jelas",
      "Menata informasi rute dan pesanan pada layar kecil",
      "Menjaga alur pengguna dan driver tetap mudah diikuti",
    ],
    result:
      "Menghasilkan prototype Figma untuk mempresentasikan alur pemesanan dan pengantaran ojek online. Peta, status perjalanan, dan komunikasi pada prototype merupakan simulasi antarmuka, bukan layanan operasional yang terhubung ke sistem backend.",
  },
];

export const certificates = [
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "November 2026",
    sortDate: "2026-11-01",
    description:
      "Dasar jaringan komputer mencakup pengenalan perangkat, alamat IP, konektivitas, protokol, dan troubleshooting jaringan.",
    skills: ["Networking", "Troubleshooting", "IP Addressing"],
    url: "https://drive.google.com/file/d/1uukkUEWS3fhYqUI7dOTVd0wCeVav1k0j/view?usp=sharing",
  },
  {
    title: "HCSA-HIC",
    issuer: "Hikvision",
    date: "Oktober 2026",
    sortDate: "2026-10-31",
    description:
      "Pelatihan sertifikasi Hikvision terkait pengetahuan integrasi dan pengoperasian produk solusi Hikvision.",
    skills: ["Hikvision", "Security Systems", "Technical Integration"],
    url: "https://elearning-assets.hikvision.com/image/e1644d33-71dd-421a-83bb-8d11e43bed88.pdf",
  },
  {
    title: "HCSA-HIPC",
    issuer: "Hikvision",
    date: "Oktober 2026",
    sortDate: "2026-10-30",
    description:
      "Pelatihan dasar produk Hikvision untuk pemahaman konfigurasi, pengoperasian, dan dukungan teknis CCTV/IP camera.",
    skills: ["IP Camera", "CCTV", "Technical Support"],
    url: "https://elearning-assets.hikvision.com/image/27e1c6a2-000e-4a74-acf8-9149cf95aa58.pdf",
  },
  {
    title: "HCSA-HNET",
    issuer: "Hikvision",
    date: "Oktober 2026",
    sortDate: "2026-10-29",
    description:
      "Pelatihan jaringan Hikvision yang berfokus pada konfigurasi jaringan dan konektivitas perangkat keamanan.",
    skills: ["LAN", "Network Configuration", "Hikvision"],
    url: "https://elearning-assets.hikvision.com/image/f3282be5-9995-421c-8c00-0e3e3b09dc8c.pdf",
  },
  {
    title: "Sistem Manajemen K3 Berbasis SNI ISO 45001:2018",
    issuer: "Badan Standardisasi Nasional (BSN)",
    date: "Oktober 2026",
    sortDate: "2026-10-28",
    description:
      "Pelatihan penerapan sistem manajemen keselamatan dan kesehatan kerja berdasarkan standar SNI ISO 45001:2018.",
    skills: ["K3", "ISO 45001", "Keselamatan Kerja"],
    url: "https://drive.google.com/file/d/1zrcjq9jDpXaUuLZ0ZlrMy8KaPF5ZqEqL/view?usp=drive_link",
  },
  {
    title: "Manajemen Risiko Berbasis SNI ISO 31000",
    issuer: "Badan Standardisasi Nasional (BSN)",
    date: "Oktober 2026",
    sortDate: "2026-10-27",
    description:
      "Pelatihan identifikasi, analisis, evaluasi, dan pengendalian risiko berdasarkan kerangka SNI ISO 31000.",
    skills: ["Risk Management", "ISO 31000", "Risk Analysis"],
    url: "https://drive.google.com/file/d/1GnELkUbJvQGC3UvoWmi74ubkHUfpPcuq/view?usp=drive_link",
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "Oktober 2026",
    sortDate: "2026-10-26",
    description:
      "Dasar pemrograman Python mencakup sintaks, tipe data, struktur kontrol, fungsi, dan pemecahan masalah.",
    skills: ["Python", "Programming", "Problem Solving"],
    url: "https://drive.google.com/file/d/15Jg8VDt9zW_sXgL4pP4BMfATkBbcyrpI/view?usp=sharing",
  },
  {
    title: "Prompt Engineering untuk Software Developer",
    issuer: "Dicoding",
    date: "September 2025",
    sortDate: "2025-09-01",
    description:
      "Mempelajari teknik penyusunan prompt yang efektif untuk membantu pengembangan perangkat lunak dan pemanfaatan model AI.",
    skills: ["Prompt Engineering", "Generative AI", "Software Development"],
    url: "https://www.dicoding.com/certificates/L4PQ2Q3K2ZO1",
  },
  {
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding",
    date: "Mei 2025",
    sortDate: "2025-05-01",
    description:
      "Dasar komputasi cloud dan generative AI di AWS, termasuk konsep layanan cloud, penggunaan AI, serta alur pengembangan solusi.",
    skills: ["AWS", "Cloud Computing", "Generative AI"],
    previewUrl: "/certificates/cloud-gen-ai-aws.pdf",
    url: "https://drive.google.com/file/d/1HA0mHWn4C4hML5XsrWKo-3IlQVo4s4kS/view?usp=drive_link",
  },
  {
    title: "Membangun Dashboard Internet of Things (IoT) Menggunakan MQTT.js",
    issuer: "Kelas IoT",
    date: "April 2024",
    sortDate: "2024-04-01",
    description:
      "Membangun dashboard IoT menggunakan MQTT untuk visualisasi dan pengendalian data perangkat secara realtime.",
    skills: ["IoT", "MQTT", "Dashboard"],
    url: "https://drive.google.com/file/d/1s4tD7I-tQMkpWO9fmPg3YWoP3mdP1sNr/view?usp=drive_link",
  },
  {
    title: "Membangun Aplikasi Android IoT dengan Kodular dan MQTT",
    issuer: "Kodular & Kelas IoT",
    date: "Mei 2024",
    sortDate: "2024-05-01",
    description:
      "Pengembangan aplikasi Android IoT dengan Kodular dan komunikasi MQTT untuk integrasi perangkat.",
    skills: ["Android", "Kodular", "IoT", "MQTT"],
    url: "https://drive.google.com/file/d/1QsDjhATv92AvVK2kcK4XYWmSGxcI5-yL/view?usp=drive_link",
  },
  {
    title: "Oracle Primavera P6 Professional Project Management Fundamentals",
    issuer: "Oracle Academy",
    date: "Mei 2024",
    sortDate: "2024-05-26",
    description:
      "Dasar visualisasi data untuk menyajikan informasi secara jelas, menarik, dan mudah dipahami.",
    skills: ["Data Visualization", "Charts", "Data Presentation"],
    url: "https://drive.google.com/file/d/1lpxCZzk4AZlADRBJdItPXKGnC_DECblt/view?usp=sharing",
  },
  {
    title: "Award of Final Exam Completion",
    issuer: "Oracle Academy",
    date: "Mei 2024",
    sortDate: "2024-05-26",
    description:
      "Dasar visualisasi data untuk menyajikan informasi secara jelas, menarik, dan mudah dipahami.",
    skills: ["Data Visualization", "Charts", "Data Presentation"],
    url: "https://drive.google.com/file/d/1fXv9ePTC25v2YiH40BFdSvclRCcBOjzK/view?usp=sharing",
  },
  {
    title: "Introduction to Data Science with Python",
    issuer: "DQLab",
    date: "Juni 2024",
    sortDate: "2024-06-30",
    description:
      "Pengenalan data science menggunakan Python untuk pengolahan dan analisis data.",
    skills: ["Python", "Data Science", "Data Analysis"],
    url: "https://drive.google.com/file/d/1q3UVYSq51mLzlKtPMtFYQiOE7nVj7bwu/view?usp=drive_link",
  },
  {
    title: "R Fundamental for Data Science",
    issuer: "DQLab",
    date: "Juni 2024",
    sortDate: "2024-06-29",
    description:
      "Dasar pemrograman R untuk pengolahan, analisis, dan visualisasi data.",
    skills: ["R", "Data Science", "Data Visualization"],
    url: "https://drive.google.com/file/d/1H4HcrTHjxm-X0CrV7sPLWt76bBoxvxSu/view?usp=drive_link",
  },
  {
    title: "Guide to Learn SQL with AI at DQLab",
    issuer: "DQLab",
    date: "Juni 2024",
    sortDate: "2024-06-28",
    description:
      "Dasar SQL dan pemanfaatan AI untuk membantu proses pembelajaran serta pengolahan basis data.",
    skills: ["SQL", "Database", "AI-Assisted Learning"],
    url: "https://drive.google.com/file/d/183lXMbnyk6lZ2N8xMBCbvCJ-eD2QUC0S/view?usp=drive_link",
  },
  {
    title: "Belajar Dasar AI",
    issuer: "Dicoding",
    date: "Juni 2024",
    sortDate: "2024-06-27",
    description:
      "Pengenalan konsep kecerdasan buatan, machine learning, dan penerapan AI dalam pemecahan masalah.",
    skills: ["Artificial Intelligence", "Machine Learning", "AI Concepts"],
    url: "https://drive.google.com/file/d/10z5nQ4U1ba8kPgizRaN-Ot09OSvdPQOF/view?usp=drive_link",
  },
  {
    title: "Belajar Dasar Visualisasi Data",
    issuer: "Dicoding",
    date: "Juni 2024",
    sortDate: "2024-06-26",
    description:
      "Dasar memilih, merancang, dan menyajikan visualisasi data yang informatif.",
    skills: ["Data Visualization", "Charts", "Data Presentation"],
    url: "https://drive.google.com/file/d/1N2GAYmtByJbVKZJiXJ-MomuFMf8s4UZm/view?usp=drive_link",
  },
  {
    title: "Belajar Dasar Structured Query Language (SQL)",
    issuer: "Dicoding",
    date: "Juni 2024",
    sortDate: "2024-06-25",
    description:
      "Dasar SQL untuk membuat kueri, mengelola tabel, dan mengakses data pada basis data relasional.",
    skills: ["SQL", "Database", "Querying"],
    url: "https://drive.google.com/file/d/1y511zO574rqeErjQwBBJ8i-JU3cFli6Q/view?usp=drive_link",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding",
    date: "Mei 2025",
    sortDate: "2025-05-31",
    description:
      "Dasar pemrograman Python mencakup tipe data, struktur kontrol, fungsi, dan pengembangan logika.",
    skills: ["Python", "Programming", "Problem Solving"],
    url: "https://drive.google.com/file/d/1wbS6D6b6mCw0uZgaLvFdK26Q6lfWBoiP/view?usp=drive_link",
  },
  {
    title: "Belajar Back-End Pemula dengan JavaScript",
    issuer: "Dicoding",
    date: "Mei 2025",
    sortDate: "2025-05-30",
    description:
      "Pengembangan back-end dasar dengan Node.js, REST API, modularisasi, dan pengujian aplikasi.",
    skills: ["JavaScript", "Node.js", "REST API"],
    url: "https://drive.google.com/file/d/1BPWKk-16T_IyquN7_lARJeF-zJjp_6hW/view?usp=drive_link",
  },
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding",
    date: "Mei 2025",
    sortDate: "2025-05-29",
    description:
      "Dasar JavaScript mencakup sintaks, fungsi, array, objek, DOM, dan pemrograman asinkron.",
    skills: ["JavaScript", "Programming", "Web Development"],
    url: "https://drive.google.com/file/d/1rYLwXYiMXNHCEWR-QeTVWH_cTMJOl6Ha/view?usp=drive_link",
  },
  {
    title: "Financial Literacy 101",
    issuer: "Dicoding",
    date: "Oktober 2025",
    sortDate: "2025-10-01",
    description:
      "Pemahaman literasi keuangan meliputi pengelolaan anggaran, tabungan, investasi, dan keputusan finansial.",
    skills: ["Financial Literacy", "Budgeting", "Personal Finance"],
    url: "https://drive.google.com/file/d/13H_yN-YQwyujXnb8I5KpocwcOYjmmezj/view?usp=drive_link",
  },
  {
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding",
    date: "Februari 2026",
    sortDate: "2026-02-01",
    description:
      "Dasar machine learning mencakup preprocessing data, pelatihan model, evaluasi, dan penggunaan hasil.",
    skills: ["Machine Learning", "Python", "Data Processing"],
    url: "https://drive.google.com/file/d/1AvMMsyM731niPXs55I9-yW_JxQVY8_OR/view?usp=drive_link",
  },
];

// icon dipetakan di App.jsx
export const techStack = [
  { name: "PHP", cat: "Programming", icon: "php" },
  { name: "Java", cat: "Programming", icon: "java" },
  { name: "Python", cat: "Programming", icon: "python" },
  { name: "HTML", cat: "Frontend", icon: "html" },
  { name: "Figma", cat: "Frontend", icon: "figma" },
  { name: "Canva", cat: "Frontend", icon: "canva" },
  { name: "Laravel", cat: "Backend", icon: "laravel" },
  { name: "MySQL", cat: "Database", icon: "mysql" },
  { name: "GitHub", cat: "Tools", icon: "github" },
  { name: "Google Colab", cat: "Tools", icon: "colab" },
  { name: "Microsoft Office", cat: "Tools", icon: "office" },
  { name: "Networking", cat: "IT Support", icon: "network" },
  { name: "Troubleshooting", cat: "IT Support", icon: "tools" },
  { name: "Technical Support", cat: "IT Support", icon: "headset" },
];
