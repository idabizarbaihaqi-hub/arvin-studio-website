import type { SFSymbol } from "expo-symbols";


export const brand = {
  name: "ARVIN STUDIO",
  subtitle: "DIGITAL TECHNOLOGY & CREATIVE SOLUTIONS",
  tagline: "Transforming Ideas Into Digital Excellence.",
  tagline2: "Solusi Digital, Kreativitas, dan Teknologi untuk Masa Depan Bisnis Anda.",
  description: "Digital Technology, Creative & Music Production Company.",
  copyright: "© 2026 ARVIN STUDIO. All Rights Reserved.",
};

export type Service = {
  id: string;
  no: string;
  title: string;
  short: string;
  summary: string;
  icon: SFSymbol;
  items: string[];
};

export const services: Service[] = [
  {
    id: "software",
    no: "01",
    title: "Software & Application Development",
    short: "Aplikasi & Software",
    summary: "Aplikasi bisnis, Android & iOS, kasir, dan sistem manajemen yang dibuat sesuai kebutuhan.",
    icon: "iphone",
    items: [
      "Custom Business Application Development",
      "Android & iOS Application Development",
      "Point of Sale (POS) Systems",
      "Inventory Management Systems",
      "Business Management Software",
      "Financial Management Applications",
      "Employee Management Systems",
      "Custom Database Applications",
    ],
  },
  {
    id: "website",
    no: "02",
    title: "Website Development",
    short: "Website",
    summary: "Website perusahaan, toko online, landing page, hingga portal informasi yang rapi dan cepat.",
    icon: "globe",
    items: [
      "Corporate Website Development",
      "Business Website Development",
      "E-commerce Website Development",
      "Landing Page Development",
      "Portfolio Website Development",
      "School and Institutional Websites",
      "News and Information Portals",
      "Website Maintenance",
    ],
  },
  {
    id: "creative",
    no: "03",
    title: "Creative Studio",
    short: "Creative Studio",
    summary: "Fotografi, videografi, dan penyuntingan sinematik untuk pernikahan, acara, dan produk.",
    icon: "camera",
    items: [
      "Professional Photo Editing",
      "Photo Retouching",
      "Photo Manipulation",
      "Cinematic Video Editing",
      "Wedding Photography",
      "Wedding Videography",
      "Prewedding Photography",
      "Event Documentation",
      "Product Photography",
      "Promotional Video Production",
      "Company Profile Videos",
    ],
  },
  {
    id: "marketing",
    no: "04",
    title: "Digital Marketing & Branding",
    short: "Marketing & Branding",
    summary: "Identitas merek, desain, dan konten media sosial yang membuat bisnis Anda mudah dikenali.",
    icon: "paintpalette",
    items: [
      "Social Media Content Creation",
      "Social Media Design",
      "Business Branding",
      "Logo Design",
      "Digital Advertising Creative",
      "Promotional Poster Design",
      "Digital Product Catalogues",
      "Brand Identity Development",
      "Social Media Management",
    ],
  },
  {
    id: "it",
    no: "05",
    title: "IT Support & Technology",
    short: "IT Support",
    summary: "Instalasi, jaringan, CCTV, pencadangan data, dan konsultasi TI untuk operasional harian.",
    icon: "wrench",
    items: [
      "Computer Installation and Maintenance",
      "Software Installation",
      "Computer Troubleshooting",
      "LAN and WiFi Network Installation",
      "Router Configuration",
      "CCTV Installation",
      "Data Backup Solutions",
      "Database Management",
      "API Integration",
      "IT Consultation",
    ],
  },
  {
    id: "ai",
    no: "06",
    title: "AI Solutions & Automation",
    short: "AI & Otomasi",
    summary: "Chatbot, otomasi proses, dan laporan otomatis agar pekerjaan berulang selesai sendiri.",
    icon: "brain.head.profile",
    items: [
      "AI Chatbot Development",
      "WhatsApp Business Chatbot",
      "Business Process Automation",
      "AI Website Integration",
      "Automated Business Reporting",
      "AI-Assisted Creative Production",
      "Digital Workflow Automation",
      "Custom AI Solutions",
    ],
  },
  {
    id: "music",
    no: "07",
    title: "Music Production & Audio Creative",
    short: "Musik & Audio",
    summary: "Lagu original, aransemen, rekaman vokal, mixing, mastering, hingga jingle perusahaan.",
    icon: "music.note",
    items: [
      "Original Song Creation",
      "Songwriting and Lyrics",
      "Music Arrangement",
      "Digital Music Production",
      "Vocal Recording",
      "Audio Mixing",
      "Audio Mastering",
      "Instrumental Music Production",
      "Company Jingles",
      "Advertising Music",
      "Wedding and Special Occasion Songs",
      "Background Music Production",
    ],
  },
];

export const workCategories = [
  "Website & Applications",
  "Graphic Design",
  "Photography",
  "Videography",
  "Wedding Documentation",
  "Digital Marketing",
  "Music Production",
] as const;

export type WorkCategory = (typeof workCategories)[number];

export type Work = {
  id: string;
  title: string;
  category: WorkCategory;
  image: number;
  description: string;
  scope: string[];
};

export const works: Work[] = [
  {
    id: "kasir-ritel",
    title: "Aplikasi Kasir Ritel",
    category: "Website & Applications",
    image: require("../assets/work-app.jpg"),
    description: "Konsep aplikasi kasir dengan ringkasan penjualan dan stok yang terbaca sekilas di ponsel maupun tablet.",
    scope: ["Desain antarmuka", "Aplikasi Android & iOS", "Laporan penjualan"],
  },
  {
    id: "profil-perusahaan",
    title: "Website Profil Perusahaan",
    category: "Website & Applications",
    image: require("../assets/work-web.jpg"),
    description: "Konsep website perusahaan dengan tampilan gelap elegan, halaman layanan, dan formulir kontak.",
    scope: ["Desain halaman", "Pengembangan website", "Perawatan berkala"],
  },
  {
    id: "identitas-kopi",
    title: "Identitas Merek Kopi",
    category: "Graphic Design",
    image: require("../assets/work-brand.jpg"),
    description: "Konsep identitas merek untuk kedai kopi: lambang, kemasan, dan kartu nama dalam satu bahasa visual.",
    scope: ["Logo", "Kemasan", "Panduan merek"],
  },
  {
    id: "foto-parfum",
    title: "Foto Produk Parfum",
    category: "Photography",
    image: require("../assets/work-photo.jpg"),
    description: "Konsep foto produk dengan pencahayaan dramatis untuk katalog dan iklan digital.",
    scope: ["Pemotretan produk", "Retouching", "Format katalog"],
  },
  {
    id: "video-profil",
    title: "Video Profil Perusahaan",
    category: "Videography",
    image: require("../assets/work-video.jpg"),
    description: "Konsep video profil sinematik yang memperkenalkan perusahaan dalam dua menit.",
    scope: ["Naskah", "Pengambilan gambar", "Penyuntingan sinematik"],
  },
  {
    id: "pernikahan",
    title: "Dokumentasi Pernikahan",
    category: "Wedding Documentation",
    image: require("../assets/work-wedding.jpg"),
    description: "Konsep dokumentasi pernikahan: foto, video, dan lagu khusus untuk hari istimewa.",
    scope: ["Foto & video", "Prewedding", "Lagu pernikahan"],
  },
  {
    id: "kampanye-sosial",
    title: "Kampanye Media Sosial",
    category: "Digital Marketing",
    image: require("../assets/work-marketing.jpg"),
    description: "Konsep rangkaian konten media sosial dengan satu gaya visual untuk peluncuran produk.",
    scope: ["Desain konten", "Poster promosi", "Pengelolaan akun"],
  },
  {
    id: "jingle",
    title: "Jingle & Lagu Original",
    category: "Music Production",
    image: require("../assets/work-music.jpg"),
    description: "Konsep jingle perusahaan dari penulisan lagu sampai mastering siap tayang.",
    scope: ["Penulisan lagu", "Aransemen & rekaman", "Mixing & mastering"],
  },
];

export const reasons: { title: string; icon: SFSymbol }[] = [
  { title: "Integrated Digital & Creative Services", icon: "square.grid.2x2" },
  { title: "Professional Approach", icon: "briefcase" },
  { title: "Innovative Technology", icon: "bolt" },
  { title: "Creative Solutions", icon: "lightbulb" },
  { title: "Quality-Oriented Work", icon: "star" },
  { title: "Flexible Service Options", icon: "slider.horizontal.3" },
  { title: "Customer-Focused Communication", icon: "bubble" },
];

export const values: { title: string; text: string; icon: SFSymbol }[] = [
  { title: "Innovation", text: "Mengikuti perkembangan teknologi untuk solusi yang relevan.", icon: "lightbulb" },
  { title: "Quality", text: "Mengerjakan setiap detail dengan standar yang terjaga.", icon: "star" },
  { title: "Creativity", text: "Menghadirkan gagasan segar di setiap karya.", icon: "paintbrush" },
  { title: "Customer Satisfaction", text: "Mendengarkan kebutuhan dan berkomunikasi dengan jelas.", icon: "heart" },
];

export const processSteps = [
  { title: "Consultation", text: "Understanding customer needs and project objectives." },
  { title: "Planning", text: "Preparing the concept and project requirements." },
  { title: "Production", text: "Developing and executing the project." },
  { title: "Review", text: "Evaluating results and making revisions." },
  { title: "Delivery", text: "Delivering the completed project." },
];

export const pricingOptions = [
  { title: "Custom Quotation", text: "Penawaran disusun khusus setelah kami memahami kebutuhan proyek Anda." },
  { title: "Flexible Project Packages", text: "Paket pengerjaan yang bisa disesuaikan dengan skala dan anggaran." },
  { title: "Tailored Solutions", text: "Gabungan beberapa layanan dalam satu rancangan untuk bisnis Anda." },
];

export const contactOptions: { title: string; value: string; icon: SFSymbol }[] = [
  { title: "WhatsApp", value: "+62 8xx-xxxx-xxxx", icon: "message" },
  { title: "Email", value: "hello@arvinstudio.my.id", icon: "envelope" },
  { title: "Social Media", value: "@arvinstudio", icon: "person.2" },
  { title: "Business Inquiry", value: "business@arvinstudio.my.id", icon: "briefcase" },
];
