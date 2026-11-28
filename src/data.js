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
    tech: ["Laravel", "MySQL", "Figma", "Google Colab"],
    icon: "users",
    desc: "Platform rekrutmen berbasis web yang mengintegrasikan pengelolaan lowongan, pendaftaran, seleksi administrasi, psikotes, wawancara, hingga pemeriksaan kesehatan. Dilengkapi Sistem Pendukung Keputusan dengan metode SAW dan TOPSIS untuk penilaian dan perankingan kandidat.",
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
    tech: ["Laravel", "MySQL", "Figma", "Google Colab"],
    icon: "box",
    desc: "Digitalisasi pengelolaan stok frozen food untuk mengatasi pencatatan manual dan risiko kehabisan stok. Algoritma K-Means mengelompokkan produk berdasarkan tingkat penjualan dan perputaran stok agar keputusan persediaan lebih akurat.",
    overview:
      "Sistem pengelolaan stok gudang yang membantu pemantauan produk masuk, produk keluar, serta klasifikasi tingkat perputaran stok.",
    problem:
      "Pencatatan stok manual berisiko kehilangan data, sulit memantau tingkat kebutuhan, dan dapat menyebabkan kelebihan atau kekurangan persediaan.",
    solution:
      "Mengembangkan aplikasi Laravel dan MySQL yang dilengkapi algoritma K-Means untuk mengelompokkan produk berdasarkan tingkat penjualan dan perputaran stok.",
    features: [
      "Pencatatan stok masuk dan keluar",
      "Monitoring persediaan gudang",
      "Pengelompokan produk K-Means",
      "Riwayat transaksi stok",
      "Dashboard status persediaan",
      "Laporan produk prioritiskan",
    ],
    process: [
      "Identifikasi kebutuhan pengelolaan gudang",
      "Perancangan basis data dan antarmuka",
      "Implementasi pencatatan stok",
      "Pengujian algoritma K-Means",
      "Visualisasi hasil pengelompokan",
      "Pengujian dan pemeliharaan sistem",
    ],
    challenges: [
      "Menentukan parameter pengelompokan",
      "Menjaga akurasi data stok",
      "Menampilkan hasil klasifikasi secara mudah dipahami",
    ],
    result:
      "Pengelolaan persediaan menjadi lebih akurat dan membantu pihak gudang menentukan prioritas pengadaan produk.",
  },
  {
    title: "Sistem Informasi Penjadwalan Tugas Akhir (SITA)",
    category: "Academic Project",
    period: "Semester 5 (2024/2025)",
    role: "Full Stack Developer",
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
    tech: ["Laravel", "MySQL", "Figma"],
    icon: "database",
    desc: "Sistem inventaris terintegrasi untuk Labor Teknologi Informasi yang dikerjakan tim 4 mahasiswa, menggantikan pencatatan manual yang rawan salah catat, kehilangan data, dan sulit dilacak.",
    overview:
      "Aplikasi inventaris untuk mendigitalisasi pencatatan, pemantauan, dan pelacakan aset labor Teknologi Informasi.",
    problem:
      "Pencatatan inventaris manual membuat data sulit diperbarui, rentan salah catat, dan memerlukan waktu lama untuk melacak kondisi barang.",
    solution:
      "Merancang sistem Laravel dan MySQL untuk pencatatan barang, kategori aset, lokasi penyimpanan, serta status penggunaan dan pemeliharaan.",
    features: [
      "Pengelolaan data barang",
      "Klasifikasi kategori aset",
      "Pelacakan lokasi penyimpanan",
      "Status kondisi barang",
      "Riwayat perubahan aset",
      "Pengujian tampilan dan fungsionalitas",
    ],
    process: [
      "Observasi proses inventaris labor",
      "Perancangan UI/UX dengan Figma",
      "Pengembangan basis data dan fitur aplikasi",
      "Pengujian pengguna",
      "Evaluasi kesalahan dan perbaikan",
      "Finalisasi dokumentasi",
    ],
    challenges: [
      "Menstandarkan data aset",
      "Memastikan status barang selalu mutakhir",
      "Merancang antarmuka untuk penggunaan berulang",
    ],
    result:
      "Data inventaris lebih mudah dicari, diperbarui, dan dipantau sehingga mengurangi risiko kehilangan atau kesalahan pencatatan.",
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
    url: "https://www.dicoding.com/certificates/MEPJQ18YWX3V",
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
