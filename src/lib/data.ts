export const siteData = {
  brand: {
    name: "Southern English Course",
    shortName: "SEC",
    tagline: "Kursus Bahasa Inggris Terbaik untuk Kamu",
  },

  nav: {
    links: [
      { label: "Program", href: "#courses" },
      { label: "Metode", href: "#method" },
      { label: "Pengajar", href: "#teachers" },
      { label: "Testimoni", href: "#testimonials" },
      { label: "Harga", href: "#pricing" },
    ],
    cta: "Daftar Sekarang",
  },

  hero: {
    headline: "Belajar Bahasa Inggris jadi Mudah dan Menyenangkan",
    description:
      "Kuasai bahasa Inggris dengan metode yang efektif, kelas kecil, dan pengajar berpengalaman. Cocok untuk pelajar, pekerja, maupun siapa saja yang ingin percaya diri berbahasa Inggris.",
    cta: "Daftar Sekarang",
    ctaSecondary: "Lihat Program Kami",
    image: "/images/hero-students.png",
  },

  approach: {
    headline: "Cara paling efektif untuk menguasai bahasa Inggris",
    description:
      "Kami menggabungkan pembelajaran interaktif, praktik langsung, dan suasana belajar yang menyenangkan agar kamu bisa berbicara bahasa Inggris dengan percaya diri.",
    features: [
      {
        icon: "film",
        title: "Materi Interaktif",
        description:
          "Belajar dari materi video, audio, dan latihan yang dibuat oleh pengajar berpengalaman.",
      },
      {
        icon: "mic",
        title: "Latihan Speaking",
        description:
          "Praktik berbicara langsung di kelas kecil agar kamu terbiasa berkomunikasi.",
      },
      {
        icon: "brain",
        title: "Kurikulum Terstruktur",
        description:
          "Materi disusun bertahap dari dasar hingga mahir, sesuai level kemampuanmu.",
      },
      {
        icon: "globe",
        title: "Konteks Kehidupan Nyata",
        description:
          "Pelajari bahasa Inggris dari percakapan dan situasi sehari-hari yang relevan.",
      },
    ],
    image: "/images/online-class.png",
  },

  courses: {
    headline: "Program untuk setiap kebutuhanmu",
    description:
      "Dari pemula hingga mahir, kami punya program yang tepat untukmu.",
    items: [
      {
        title: "English for Daily Life",
        description:
          "Kuasai percakapan sehari-hari — memperkenalkan diri, berbelanja, bersosialisasi, dan situasi umum lainnya.",
        level: "Pemula",
        lessons: 48,
        duration: "3 bulan",
      },
      {
        title: "Business English",
        description:
          "Tingkatkan kemampuan bahasa Inggris untuk dunia kerja — meeting, presentasi, dan email profesional.",
        level: "Menengah",
        lessons: 36,
        duration: "2 bulan",
      },
      {
        title: "English for Travel",
        description:
          "Persiapkan diri untuk bepergian — di bandara, hotel, restoran, dan tempat wisata.",
        level: "Pemula",
        lessons: 24,
        duration: "6 minggu",
      },
      {
        title: "Academic English",
        description:
          "Persiapan TOEFL, IELTS, dan kebutuhan akademis lainnya untuk kuliah di luar negeri.",
        level: "Lanjutan",
        lessons: 52,
        duration: "4 bulan",
      },
    ],
  },

  conversation: {
    headline: "Kelas percakapan dengan native speaker.",
    description:
      "Latih kemampuan bicaramu langsung bersama pengajar native speaker dalam kelas kecil yang interaktif dan suportif.",
    features: [
      "Kelas kecil maksimal 6 siswa",
      "Pengajar native speaker berpengalaman",
      "Jadwal fleksibel pagi, siang, dan malam",
      "Topik percakapan dari kehidupan sehari-hari",
      "Sertifikat setelah menyelesaikan level",
    ],
    image: "/images/student-conversation.png",
  },

  teachers: {
    headline: "Kenalan dengan pengajar kami.",
    description:
      "Pengajar kami bersertifikasi dan berpengalaman bertahun-tahun. Mereka siap membuat setiap kelas menarik dan efektif.",
    list: [
      {
        slug: "sarah-mitchell",
        name: "Sarah Mitchell",
        role: "Lead Teacher — Business English",
        bio: "Bersertifikat CELTA dengan pengalaman 10+ tahun mengajar profesional dari berbagai latar belakang.",
        image: "/images/teacher-1.png",
        fullBio:
          "Sarah adalah pengajar bahasa Inggris berpengalaman yang telah mengajar di berbagai negara termasuk Indonesia, Jepang, dan Korea Selatan. Dengan latar belakang di bidang bisnis internasional, Sarah memahami betul kebutuhan profesional yang ingin meningkatkan kemampuan bahasa Inggris mereka. Pendekatannya yang praktis dan berorientasi pada hasil membuat siswa-siswanya cepat berkembang.",
        education: "MA in Applied Linguistics — University of Cambridge",
        certifications: ["CELTA", "DELTA Module 1 & 2", "TESOL Certified"],
        specializations: [
          "Business English",
          "Presentation Skills",
          "Email & Professional Writing",
          "Interview Preparation",
        ],
        experience: 10,
        languages: ["English (Native)", "Bahasa Indonesia (Conversational)", "Japanese (Basic)"],
        funFact: "Sarah pernah tinggal di 5 negara berbeda dan bisa memesan makanan dalam 7 bahasa!",
      },
      {
        slug: "david-chen",
        name: "David Chen",
        role: "Senior Teacher — Academic English",
        bio: "Mantan dosen universitas yang ahli membuat topik kompleks jadi mudah dipahami.",
        image: "/images/teacher-2.png",
        fullBio:
          "David memiliki pengalaman lebih dari 8 tahun dalam pengajaran akademis. Sebelum bergabung dengan SEC, David adalah dosen di sebuah universitas ternama di Singapura. Keahliannya dalam mempersiapkan siswa untuk tes internasional seperti TOEFL dan IELTS telah membantu ratusan siswa mencapai skor impian mereka. David percaya bahwa belajar bahasa Inggris seharusnya sistematis namun tetap menyenangkan.",
        education: "PhD in English Literature — National University of Singapore",
        certifications: ["TESOL Certified", "IELTS Examiner", "Cambridge TKT"],
        specializations: [
          "TOEFL Preparation",
          "IELTS Preparation",
          "Academic Writing",
          "Research English",
        ],
        experience: 8,
        languages: ["English (Native)", "Mandarin (Native)", "Bahasa Indonesia (Intermediate)"],
        funFact: "David sudah membaca lebih dari 2.000 buku dan selalu membawa buku kemanapun pergi.",
      },
      {
        slug: "anisa-rahman",
        name: "Anisa Rahman",
        role: "Conversation Coach",
        bio: "Spesialis dalam membangun kepercayaan diri siswa melalui latihan percakapan dan role-play.",
        image: "/images/teacher-3.png",
        fullBio:
          "Anisa adalah pengajar lokal yang telah tinggal dan belajar di Australia selama 6 tahun. Setelah kembali ke Indonesia, Anisa memiliki misi untuk membantu orang Indonesia berbicara bahasa Inggris tanpa rasa takut. Pendekatannya yang hangat, sabar, dan penuh semangat membuat siswa merasa nyaman dan berani berbicara. Anisa percaya bahwa kunci belajar bahasa Inggris adalah keberanian untuk mencoba.",
        education: "BA in Communications — University of Melbourne",
        certifications: ["CELTA", "TESOL Certified", "Coaching Certification (ICF)"],
        specializations: [
          "Conversation Practice",
          "Pronunciation & Accent",
          "Public Speaking",
          "Confidence Building",
        ],
        experience: 6,
        languages: ["Bahasa Indonesia (Native)", "English (Fluent)", "Sundanese (Native)"],
        funFact: "Anisa suka stand-up comedy dan sering pakai humor di kelasnya untuk bikin belajar lebih seru!",
      },
    ],
  },

  method: {
    headline: "Kenapa metode kami berhasil?",
    description:
      "Metode SEC dirancang agar kamu tidak hanya mengerti, tapi benar-benar bisa menggunakan bahasa Inggris.",
    steps: [
      {
        number: "01",
        title: "Pelajari Materi",
        description:
          "Ikuti pelajaran terstruktur dengan materi yang mudah dipahami dan relevan.",
        icon: "play",
      },
      {
        number: "02",
        title: "Pahami Konteks",
        description:
          "Pelajari grammar dan kosakata dalam konteks percakapan nyata, bukan hafalan.",
        icon: "book-open",
      },
      {
        number: "03",
        title: "Praktik Langsung",
        description:
          "Latih kemampuan berbicara di kelas kecil bersama pengajar dan teman belajar.",
        icon: "message-circle",
      },
      {
        number: "04",
        title: "Kuasai & Gunakan",
        description:
          "Terapkan bahasa Inggris dalam kehidupan nyata dengan percaya diri.",
        icon: "rocket",
      },
    ],
  },

  testimonials: {
    headline: "Apa kata siswa kami?",
    description: "Dengar langsung dari mereka yang sudah merasakan hasilnya.",
    items: [
      {
        name: "Rina Kartika",
        role: "Karyawan Swasta",
        avatar: "RK",
        rating: 5,
        text: "Dulu saya takut banget ngomong bahasa Inggris. Setelah ikut kelas di SEC, sekarang saya sudah bisa presentasi di kantor pakai bahasa Inggris!",
      },
      {
        name: "Budi Santoso",
        role: "Mahasiswa",
        avatar: "BS",
        rating: 5,
        text: "Gurunya enak banget ngajarnya, sabar, dan kelasnya seru. Nilai TOEFL saya naik signifikan setelah ikut program di sini.",
      },
      {
        name: "Dewi Anggraini",
        role: "Ibu Rumah Tangga",
        avatar: "DA",
        rating: 5,
        text: "Saya ikut kelas biar bisa bantu anak-anak belajar bahasa Inggris. Ternyata belajarnya menyenangkan dan sekarang saya juga makin percaya diri!",
      },
      {
        name: "Ahmad Fauzi",
        role: "Pegawai Negeri",
        avatar: "AF",
        rating: 4,
        text: "Jadwalnya fleksibel jadi bisa disesuaikan sama jam kerja. Pengajarnya profesional dan materinya relevan.",
      },
      {
        name: "Siti Aminah",
        role: "Pengusaha",
        avatar: "SA",
        rating: 5,
        text: "Berkat SEC, saya bisa presentasi ke klien internasional dengan sangat percaya diri. Metode belajarnya sangat praktis!",
      },
    ],
  },

  awards: {
    headline: "Penghargaan dan pengakuan",
    items: [
      {
        title: "Best EdTech Startup 2024",
        organization: "Indonesia Digital Awards",
      },
      {
        title: "Excellence in Online Learning",
        organization: "ASEAN Education Summit",
      },
      {
        title: "Top Language App",
        organization: "TechCrunch Southeast Asia",
      },
      {
        title: "Innovation in Education",
        organization: "World Education Forum",
      },
    ],
    press: [
      "Kompas",
      "TechInAsia",
      "Jakarta Post",
      "Detik",
      "CNN Indonesia",
      "Bloomberg",
    ],
  },

  pricing: {
    headline: "Pilih paket belajarmu",
    description: "Investasi terbaik untuk masa depanmu. Pilih level yang sesuai.",
    plans: [
      {
        name: "Basic",
        subtitle: "Level Pemula",
        price: "Rp 750.000",
        period: "/ 3 bulan",
        description: "Untuk kamu yang baru mulai belajar bahasa Inggris dari nol.",
        features: [
          "36 sesi pertemuan (3x/minggu)",
          "Materi dasar: grammar, vocabulary, reading",
          "Latihan speaking dasar",
          "Modul & worksheet",
          "Sertifikat kelulusan level",
        ],
        cta: "Daftar Basic",
        popular: false,
      },
      {
        name: "Intermediate",
        subtitle: "Level Menengah",
        price: "Rp 950.000",
        period: "/ 3 bulan",
        description: "Untuk kamu yang sudah punya dasar dan ingin lebih lancar.",
        features: [
          "36 sesi pertemuan (3x/minggu)",
          "Materi menengah: conversation, writing, listening",
          "Kelas diskusi & presentasi",
          "Simulasi percakapan nyata",
          "2x sesi privat dengan native speaker",
          "Sertifikat kelulusan level",
        ],
        cta: "Daftar Intermediate",
        popular: true,
      },
      {
        name: "Advanced",
        subtitle: "Level Mahir",
        price: "Rp 1.200.000",
        period: "/ 3 bulan",
        description: "Untuk kamu yang ingin mahir dan siap hadapi dunia profesional.",
        features: [
          "36 sesi pertemuan (3x/minggu)",
          "Materi lanjutan: debat, public speaking, business English",
          "Persiapan TOEFL/IELTS",
          "4x sesi privat dengan native speaker",
          "Mock test & review",
          "Sertifikat kelulusan level",
        ],
        cta: "Daftar Advanced",
        popular: false,
      },
    ],
  },

  cta: {
    headline: "Siap mulai belajar bahasa Inggris?",
    description:
      "Bergabung dengan ratusan siswa yang sudah lebih percaya diri berbahasa Inggris. Konsultasi gratis untuk menentukan level yang tepat untukmu.",
    button: "Daftar Sekarang",
    secondaryButton: "Konsultasi Gratis",
  },

  footer: {
    description:
      "Southern English Course adalah kursus bahasa Inggris yang berkomitmen membantu kamu menguasai bahasa Inggris dengan cara yang efektif dan menyenangkan.",
    social: [
      { label: "Instagram", href: "#" },
      { label: "YouTube", href: "#" },
      { label: "WhatsApp", href: "#" },
      { label: "TikTok", href: "#" },
    ],
    copyright: `© ${new Date().getFullYear()} Southern English Course. All rights reserved.`,
  },
};
