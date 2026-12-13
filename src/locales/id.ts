import type en from "./en";

const id: typeof en = {
  common: {
    language: "Bahasa",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    loading: "Memuat...",
  },
  nav: {
    logo: "Portofolio",
    home: "Beranda",
    about: "Tentang",
    journey: "Perjalanan",
    skills: "Keahlian",
    projects: "Proyek",
    contact: "Kontak",
  },
  sections: {
    about: {
      highlight: "Tentang",
      title: "Saya",
    },
    journey: "Perjalanan Saya",
    skills: "Keahlian",
    projects: "Proyek Saya",
    contact: "Kontak",
  },
  hero: {
    subtitle: "Front End Developer & UI/UX Designer",
    cta: "Tentang Saya",
  },
  about: {
    heading: "Tentang Saya",
    description:
      "Hai, nama saya Michelle Lusiana. Saat ini saya berada di semester 7 jurusan Ilmu Komputer di BINUS University dan menjalani magang di Bank Sinarmas. Saya tertarik pada pengembangan website, karena saya senang melihat bagaimana ide berubah menjadi antarmuka nyata dan bagaimana website hidup sesuai imajinasi saya. Saya menganggap diri saya tepat waktu, bertanggung jawab, mudah beradaptasi, dan mampu bekerja dengan baik dalam tim.",
  },
  skills: {
    websiteDevelopment: {
      title: "Pengembangan Website",
      description:
        "Membangun aplikasi web yang responsif dan interaktif dengan teknologi frontend modern.",
    },
    uiUxDesign: {
      title: "Desain UI/UX",
      description:
        "Membuat desain yang berpusat pada pengguna, wireframe, prototipe, dan antarmuka visual untuk produk digital.",
    },
  },
  projects: {
    viewProject: "Lihat Proyek",
    viewDesign: "Lihat Desain",
    reactPortfolio: {
      description:
        "Website portofolio saya saat ini, dibangun dengan React dan TypeScript. Dilengkapi tampilan responsif dan dukungan dua bahasa, Inggris dan Indonesia.",
    },
    firstPortfolio: {
      description:
        "Website portofolio pertama yang saya buat, hanya menggunakan HTML, CSS, dan JavaScript dasar.",
    },
    movieWeb: {
      description:
        "Aplikasi film berbasis frontend yang dibangun dengan teknologi web modern. Dilengkapi pencarian film, tampilan informasi detail, dan desain responsif.",
    },
    vkellog2: {
      description:
        "Versi penyempurnaan aplikasi Vkellog dengan fungsionalitas frontend dan desain antarmuka yang lebih baik menggunakan praktik pengembangan modern.",
    },
    vkellog: {
      description:
        "Proyek pertama yang pernah saya buat. Kodenya lumayan berantakan karena waktu itu saya masih belajar, tapi dari sinilah semuanya dimulai.",
    },
    vkellogDesign: {
      description:
        "Desain Figma untuk Vkellog. Tampilannya masih polos dan belum terlalu bagus, tapi sudah cukup.",
    },
  },
  contacts: {
    email: "Email",
    phone: "Telepon",
    address: "Alamat",
  },
  journey: {
    education: {
      title: "Pendidikan",
      binus: {
        period: "September 2023 - Sekarang",
        title: "Sarjana Ilmu Komputer",
        desc: "BINUS University",
        highlightFirst: "Fokus pada UI/UX design dan pengembangan website",
        highlightSecond:
          "Membangun proyek web dengan HTML, CSS, JavaScript, dan React",
      },
    },
    work: {
      title: "Riwayat Pekerjaan",
      frontendIntern: {
        period: "Febuari 2026 - Febuari 2027",
        title: "Front End Developer (Magang)",
        desc: "Bank Sinarmas",
        highlightFirst:
          "Mengimplementasikan desain UI/UX menjadi tampilan antarmuka yang interaktif.",
        highlightSecond:
          "Mengintegrasikan dan menampilkan data dari sisi Back-end ke antarmuka pengguna.",
        highlightThird:
          "Mengirimkan data ke server sesuai struktur parameter yang telah disepakati bersama tim.",
      },
    },
  },
  footer: {
    rights: "© {{year}} {{name}}. Hak cipta dilindungi.",
  },
};

export default id;
