"use client";

import React, { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap,
  Menu,
  Moon,
  Shield,
  Sun,
  X,
} from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

type Lang = "en" | "id";
type FeaturedKey = "soc" | "honeypot" | "ipv6";
type NewsFilter = "all" | "news" | "research";
type PartnerFilter = "all" | "government" | "industry";

const COPY = {
  en: {
    bannerBadge: "Scholarship",
    bannerText:
      "100% Scholarship available for Master in AI Cybersecurity at Swiss German University.",
    bannerCta: "Apply Now",
    nav: {
      subtitle: "SGU Research Center",
      home: "Home",
      about: "About",
      education: "Education",
      publications: "Publications",
      services: "Services",
      news: "News",
      collaborate: "Collaborate",
      login: "Login",
      register: "Register",
    },
    hero: {
      badge: "Swiss German University • Tangerang",
      titleLine1: "Cybersecurity",
      titleLine2: "Research Center",
      titleHighlight: "of Excellence",
      taglinePrefix: "SecureTech Research Center",
      taglineSuffix: "| Defending Indonesia's Digital Frontier",
      desc: "A multidisciplinary research center at Swiss German University advancing cyber deception, SOC engineering, IPv6 infrastructure, OT security, and threat intelligence with industry and government.",
      ctaPrimary: "Explore Research",
      ctaSecondary: "Join Us",
      featuredLabel: "Featured News",
      featuredTitle:
        "Protecting the Digital Classroom & Advancing Next-Gen SOC Operations at SGU",
      readPreview: "Read Preview",
    },
    stats: [
      {
        value: "06",
        label: "Research Areas",
        sub: "Core cybersecurity pillars",
        href: "#research",
        accent: false,
        icon: "shield",
      },
      {
        value: "12",
        label: "Industry Partners",
        sub: "Active tech collaborations",
        href: "#partners",
        accent: false,
        icon: "building",
      },
      {
        value: "02",
        label: "Government Partners",
        sub: "BSSN & BRIN alignment",
        href: "#partners",
        accent: true,
        icon: "book",
      },
      {
        value: "01",
        label: "Security Ops Center",
        sub: "Dedicated SGU SOC lab",
        href: "#featured",
        accent: false,
        icon: "grad",
      },
    ],
    research: {
      eyebrow: "Research Areas",
      title: "Our work spans multiple disciplines",
      desc: "Unified into 6 concise interactive cards—click any research area to inspect details without endless scrolling.",
      hint: "CLICK ANY CARD FOR FULL DETAIL",
      explore: "Explore Area",
      close: "Close Preview",
      areas: [
        {
          id: "honeypot",
          tag: "THREAT TELEMETRY",
          title: "Cyber Deception (Honeypot)",
          desc: "Deception infrastructure observing and sharing cyberattack intelligence across Indonesia.",
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "soc",
          tag: "CYBER DEFENSE",
          title: "Security Operations Center",
          desc: "Transforming reactive alert handling into resilient, intelligence-driven cyber defense.",
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "ipv6",
          tag: "NETWORK INFRASTRUCTURE",
          title: "IPv6 Development",
          desc: "Supporting Indonesia's 31% IPv6 adoption target by 2030 via Netciti & Tangerang IX.",
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "ot",
          tag: "CRITICAL INFRASTRUCTURE",
          title: "OT Security",
          desc: "Protecting industrial control systems (ICS), SCADA networks, and critical infrastructure.",
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "lms",
          tag: "CYBER EDUCATION",
          title: "Learning Management Platform",
          desc: "Accessible, data-driven, outcome-oriented lifelong learning and cybersecurity upskilling.",
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "intel",
          tag: "PROACTIVE DEFENSE",
          title: "Threat Intelligence",
          desc: "Turning raw threat telemetry into operational methodologies for proactive cyber defense.",
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
      ],
    },
    featured: {
      eyebrow: "Featured Research",
      title: "Flagship National Initiatives",
      cta: "Read the Research",
      data: {
        soc: {
          label: "SOC",
          tag: "CYBER DEFENSE",
          title: "Security Operations Center",
          desc: "The Security Operations Center (SOC) Research Center of Excellence focuses on advancing rigorous, ethical, and operationally validated SOC research, transforming SOCs into resilient, intelligence-driven, and governable cyber-defense systems.",
          bullets: [
            "Detection engineering and validation",
            "Incident response and readiness",
            "SOC governance and measurement",
          ],
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
        },
        honeypot: {
          label: "Honeypot",
          tag: "THREAT TELEMETRY",
          title: "IHP-Honeypot Network",
          desc: "A collaborative deception sensor network capturing real-world intrusion attempts, SSH brute-force patterns, and malware payloads to strengthen national cyber resilience across academia and industry.",
          bullets: [
            "Distributed sensor deployment & telemetry",
            "Automated IOC enrichment via MISP",
            "Real-time attack pattern correlation",
          ],
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
        },
        ipv6: {
          label: "IPv6 / Tangerang IX",
          tag: "NETWORK INFRASTRUCTURE",
          title: "IPv6 & Tangerang IX Readiness",
          desc: "Partnering with Netciti and network operators to accelerate Indonesia's transition toward IPv6 infrastructure, improving routing security, scalability, and latency benchmarks.",
          bullets: [
            "Dual-stack & IPv6-only lab testbeds",
            "RPKI & BGP routing hygiene research",
            "National adoption benchmarking toward 2030",
          ],
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=1000&q=80",
        },
      },
    },
    collaborate: {
      eyebrow: "Who We Work With",
      title: "A center built for collaboration",
      desc: "Researchers, industry teams, public agencies, and prospective students work with SecureTech in tailored ways.",
      cards: [
        {
          icon: "book",
          title: "For researchers",
          desc: "Publish with the center, join a research pillar, or propose a joint study utilizing our SOC and national honeypot infrastructure.",
          cta: "Join Research",
          darkIcon: false,
        },
        {
          icon: "building",
          title: "For industry partners",
          desc: "Validate detection and response practices, run pilots in the Tangerang IX environment, or sponsor applied cybersecurity programs.",
          cta: "Start a Partnership",
          darkIcon: true,
        },
        {
          icon: "grad",
          title: "For prospective students",
          desc: "Study cybersecurity and AI alongside the center, with a 100% scholarship available for the Master in AI Cybersecurity at SGU.",
          cta: "Apply for Scholarship",
          darkIcon: false,
        },
      ],
    },
    news: {
      eyebrow: "News & Publications",
      title: "Latest from the center",
      filters: { all: "All", news: "News", research: "Research" },
      readPreview: "Read Preview",
      items: [
        {
          id: 1,
          type: "news" as const,
          tag: "FEATURED BLOG",
          year: "2026",
          title:
            "Protecting the Digital Classroom: Lessons from the Canvas Security Incident",
          desc: "Architectural and operational lessons for universities hardening Learning Management Systems against modern cyber threats.",
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: 2,
          type: "news" as const,
          tag: "INFRASTRUCTURE",
          year: "2026",
          title:
            "Accelerating Indonesia's 2030 IPv6 Readiness Through Tangerang IX",
          desc: "How SGU and Netciti collaborate on network engineering research to reach Indonesia's 31% IPv6 adoption goal.",
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: 3,
          type: "research" as const,
          tag: "RESEARCH",
          year: "2026",
          title:
            "Strengthening National Cyber Resilience via Collaborative Honeypot Telemetry",
          desc: "Systematic collection, analysis, and sharing of cyberattack telemetry across academia, government, and industry.",
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
      ],
    },
    partners: {
      eyebrow: "Our Partners",
      title: "Built with industry and government",
      tabs: [
        { id: "all", label: "All (14)" },
        { id: "government", label: "Government (2)" },
        { id: "industry", label: "Industry (12)" },
      ],
    },
    scholarship: {
      eyebrow: "Education",
      title: "Master in AI Cybersecurity — 100% Scholarship",
      desc: "Take your expertise to the next level with a scholarship-supported master's program at Swiss German University, taught alongside the SecureTech Research Center.",
      cta: "Apply Now",
    },
    community: {
      title: "Join our research community",
      desc: "We're always looking for talented researchers, students, and collaborators who share our passion for defending Indonesia's digital frontier.",
      ctaSecondary: "Meet the Center",
      ctaPrimary: "Apply for Fellowship",
    },
    footer: {
      tagline: "Defending Indonesia's Digital Frontier",
      desc: "The Cybersecurity Research Center of Excellence at Swiss German University — advancing honeypot, SOC, IPv6, OT security, and threat intelligence research.",
      exploreTitle: "Explore",
      exploreLinks: [
        { label: "Research", href: "#research" },
        { label: "Featured", href: "#featured" },
        { label: "News", href: "#news" },
        { label: "Partners", href: "#partners" },
      ],
      locationTitle: "Center Location",
      bottomNote: "White + SGU Blue + Black • ID/EN & Light/Night Mode",
    },
  },
  id: {
    bannerBadge: "Beasiswa",
    bannerText:
      "Beasiswa 100% tersedia untuk Magister AI Cybersecurity di Swiss German University.",
    bannerCta: "Daftar Sekarang",
    nav: {
      subtitle: "Pusat Riset SGU",
      home: "Beranda",
      about: "Tentang",
      education: "Pendidikan",
      publications: "Publikasi",
      services: "Layanan",
      news: "Berita",
      collaborate: "Kolaborasi",
      login: "Masuk",
      register: "Daftar",
    },
    hero: {
      badge: "Swiss German University • Tangerang",
      titleLine1: "Pusat Riset",
      titleLine2: "Keamanan Siber",
      titleHighlight: "Unggulan",
      taglinePrefix: "SecureTech Research Center",
      taglineSuffix: "| Menjaga Garda Digital Indonesia",
      desc: "Pusat riset multidisiplin di Swiss German University yang mengembangkan cyber deception, rekayasa SOC, infrastruktur IPv6, keamanan OT, dan threat intelligence bersama industri dan pemerintah.",
      ctaPrimary: "Jelajahi Riset",
      ctaSecondary: "Gabung Bersama Kami",
      featuredLabel: "Berita Utama",
      featuredTitle:
        "Melindungi Ruang Kelas Digital & Memajukan Operasional SOC Generasi Berikutnya di SGU",
      readPreview: "Baca Ringkasan",
    },
    stats: [
      {
        value: "06",
        label: "Bidang Riset",
        sub: "Pilar inti keamanan siber",
        href: "#research",
        accent: false,
        icon: "shield",
      },
      {
        value: "12",
        label: "Mitra Industri",
        sub: "Kolaborasi teknologi aktif",
        href: "#partners",
        accent: false,
        icon: "building",
      },
      {
        value: "02",
        label: "Mitra Pemerintah",
        sub: "Sinergi BSSN & BRIN",
        href: "#partners",
        accent: true,
        icon: "book",
      },
      {
        value: "01",
        label: "Security Ops Center",
        sub: "Lab SOC khusus SGU",
        href: "#featured",
        accent: false,
        icon: "grad",
      },
    ],
    research: {
      eyebrow: "Bidang Riset",
      title: "Pekerjaan kami mencakup berbagai disiplin ilmu",
      desc: "Dirangkum dalam 6 kartu interaktif—klik bidang riset mana saja untuk melihat detailnya tanpa perlu scroll panjang.",
      hint: "KLIK KARTU UNTUK DETAIL LENGKAP",
      explore: "Jelajahi Bidang",
      close: "Tutup Ringkasan",
      areas: [
        {
          id: "honeypot",
          tag: "TELEMETRI ANCAMAN",
          title: "Cyber Deception (Honeypot)",
          desc: "Infrastruktur deception untuk mengamati dan berbagi intelijen serangan siber di seluruh Indonesia.",
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "soc",
          tag: "PERTAHANAN SIBER",
          title: "Security Operations Center",
          desc: "Mengubah penanganan peringatan reaktif menjadi pertahanan siber yang tangguh dan berbasis intelijen.",
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "ipv6",
          tag: "INFRASTRUKTUR JARINGAN",
          title: "Pengembangan IPv6",
          desc: "Mendukung target adopsi IPv6 Indonesia 31% pada 2030 melalui Netciti & Tangerang IX.",
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "ot",
          tag: "INFRASTRUKTUR KRITIS",
          title: "Keamanan OT",
          desc: "Melindungi sistem kontrol industri (ICS), jaringan SCADA, dan infrastruktur kritis nasional.",
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "lms",
          tag: "EDUKASI SIBER",
          title: "Platform Manajemen Pembelajaran",
          desc: "Pembelajaran sepanjang hayat dan peningkatan keahlian keamanan siber yang mudah diakses dan berbasis data.",
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: "intel",
          tag: "PERTAHANAN PROAKTIF",
          title: "Threat Intelligence",
          desc: "Mengolah telemetri ancaman mentah menjadi metodologi operasional untuk pertahanan siber proaktif.",
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
      ],
    },
    featured: {
      eyebrow: "Riset Unggulan",
      title: "Inisiatif Nasional Utama",
      cta: "Baca Riset",
      data: {
        soc: {
          label: "SOC",
          tag: "PERTAHANAN SIBER",
          title: "Security Operations Center",
          desc: "Pusat Riset Unggulan SOC berfokus pada riset operasional yang ketat, etis, dan tervalidasi—mengubah SOC menjadi sistem pertahanan siber yang tangguh, berbasis intelijen, dan terkelola dengan baik.",
          bullets: [
            "Rekayasa dan validasi deteksi ancaman",
            "Respons insiden dan kesiapsiagaan",
            "Tata kelola dan pengukuran kinerja SOC",
          ],
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
        },
        honeypot: {
          label: "Honeypot",
          tag: "TELEMETRI ANCAMAN",
          title: "Jaringan IHP-Honeypot",
          desc: "Jaringan sensor deception kolaboratif yang menangkap percobaan intrusi nyata, pola brute-force SSH, dan payload malware untuk memperkuat ketahanan siber nasional di kalangan akademisi dan industri.",
          bullets: [
            "Penerapan sensor terdistribusi & telemetri",
            "Pengayaan IOC otomatis melalui MISP",
            "Korelasi pola serangan secara real-time",
          ],
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
        },
        ipv6: {
          label: "IPv6 / Tangerang IX",
          tag: "INFRASTRUKTUR JARINGAN",
          title: "Kesiapan IPv6 & Tangerang IX",
          desc: "Bermitra dengan Netciti dan operator jaringan untuk mempercepat transisi Indonesia menuju infrastruktur IPv6, meningkatkan keamanan routing, skalabilitas, dan tolok ukur latensi.",
          bullets: [
            "Testbed lab dual-stack & IPv6-only",
            "Riset higienitas routing RPKI & BGP",
            "Tolok ukur adopsi nasional menuju 2030",
          ],
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=1000&q=80",
        },
      },
    },
    collaborate: {
      eyebrow: "Mitra Kolaborasi",
      title: "Pusat riset yang dibangun untuk kolaborasi",
      desc: "Peneliti, tim industri, instansi publik, dan calon mahasiswa dapat bekerja sama dengan SecureTech sesuai kebutuhan masing-masing.",
      cards: [
        {
          icon: "book",
          title: "Untuk peneliti",
          desc: "Publikasikan riset bersama kami, bergabung dengan pilar riset, atau ajukan studi kolaboratif memanfaatkan infrastruktur SOC dan honeypot nasional.",
          cta: "Gabung Riset",
          darkIcon: false,
        },
        {
          icon: "building",
          title: "Untuk mitra industri",
          desc: "Validasi praktik deteksi dan respons, jalankan proyek uji coba di lingkungan Tangerang IX, atau sponsori program keamanan siber terapan.",
          cta: "Mulai Kemitraan",
          darkIcon: true,
        },
        {
          icon: "grad",
          title: "Untuk calon mahasiswa",
          desc: "Pelajari keamanan siber dan AI langsung bersama pusat riset, dengan beasiswa 100% tersedia untuk Magister AI Cybersecurity di SGU.",
          cta: "Daftar Beasiswa",
          darkIcon: false,
        },
      ],
    },
    news: {
      eyebrow: "Berita & Publikasi",
      title: "Terbaru dari pusat riset",
      filters: { all: "Semua", news: "Berita", research: "Riset" },
      readPreview: "Baca Ringkasan",
      items: [
        {
          id: 1,
          type: "news" as const,
          tag: "BLOG UNGGULAN",
          year: "2026",
          title:
            "Melindungi Ruang Kelas Digital: Pelajaran dari Insiden Keamanan Canvas",
          desc: "Pelajaran arsitektur dan operasional bagi universitas dalam memperkuat Learning Management System dari ancaman siber modern.",
          img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: 2,
          type: "news" as const,
          tag: "INFRASTRUKTUR",
          year: "2026",
          title:
            "Mempercepat Kesiapan IPv6 Indonesia 2030 Melalui Tangerang IX",
          desc: "Bagaimana SGU dan Netciti berkolaborasi dalam riset rekayasa jaringan untuk mencapai target adopsi IPv6 Indonesia sebesar 31%.",
          img: "https://images.unsplash.com/photo-1544197151-b957b52d0044?auto=format&fit=crop&w=800&q=80",
        },
        {
          id: 3,
          type: "research" as const,
          tag: "RISET",
          year: "2026",
          title:
            "Memperkuat Ketahanan Siber Nasional via Telemetri Honeypot Kolaboratif",
          desc: "Pengumpulan, analisis, dan berbagi telemetri serangan siber secara sistematis di kalangan akademisi, pemerintah, dan industri.",
          img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        },
      ],
    },
    partners: {
      eyebrow: "Mitra Kami",
      title: "Dibangun bersama industri dan pemerintah",
      tabs: [
        { id: "all", label: "Semua (14)" },
        { id: "government", label: "Pemerintah (2)" },
        { id: "industry", label: "Industri (12)" },
      ],
    },
    scholarship: {
      eyebrow: "Pendidikan",
      title: "Magister AI Cybersecurity — Beasiswa 100%",
      desc: "Tingkatkan keahlian Anda ke level berikutnya melalui program magister berbeasiswa di Swiss German University yang diajarkan langsung bersama SecureTech Research Center.",
      cta: "Daftar Sekarang",
    },
    community: {
      title: "Bergabunglah dengan komunitas riset kami",
      desc: "Kami selalu terbuka bagi peneliti, mahasiswa, dan kolaborator berbakat yang memiliki semangat menjaga garda digital Indonesia.",
      ctaSecondary: "Kenali Pusat Riset",
      ctaPrimary: "Daftar Fellowship",
    },
    footer: {
      tagline: "Menjaga Garda Digital Indonesia",
      desc: "Pusat Riset Keamanan Siber Unggulan di Swiss German University — mengembangkan riset honeypot, SOC, IPv6, keamanan OT, dan threat intelligence.",
      exploreTitle: "Jelajahi",
      exploreLinks: [
        { label: "Riset", href: "#research" },
        { label: "Unggulan", href: "#featured" },
        { label: "Berita", href: "#news" },
        { label: "Mitra", href: "#partners" },
      ],
      locationTitle: "Lokasi Pusat Riset",
      bottomNote: "Putih + Biru SGU + Hitam • Mode ID/EN & Terang/Gelap",
    },
  },
} as const;

const PARTNERS = [
  { name: "BSSN", sub: "GOVERNMENT", type: "government" as const, logo: "/images/partner-industry/logo-bssn.png" },
  { name: "BRIN", sub: "GOVERNMENT", type: "government" as const, logo: "/images/partner-industry/logo-brin.svg" },
  { name: "ACSI", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-acsi.png" },
  { name: "ALFA SIBER", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-alfasiber.png" },
  { name: "AMANDATA", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-amandata.png" },
  { name: "APNIC", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-apnic.webp" },
  { name: "ARUBA", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-aruba.svg" },
  { name: "IHP", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-ihp.png" },
  { name: "SOFTCHECK", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-softscheck.svg" },
  { name: "XYNEXIS", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-xynexis.png" },
  { name: "NETCITI", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-netciti.png" },
  { name: "PT GSK", sub: "GARUDA SOLUSI..", type: "industry" as const, logo: "/images/partner-industry/logo-gsk.png" },
  { name: "MGI", sub: "MITRA GERBANG..", type: "industry" as const, logo: "/images/partner-industry/logo-mgi.webp" },
  { name: "Nexera", sub: "INDUSTRY", type: "industry" as const, logo: "/images/partner-industry/logo-nexera.png" },
];

const ICON_MAP = {
  shield: Shield,
  building: Building2,
  book: BookOpen,
  grad: GraduationCap,
};

export default function HomePage() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [showBanner, setShowBanner] = useState(true);
  const [featuredTab, setFeaturedTab] = useState<FeaturedKey>("soc");
  const [newsFilter, setNewsFilter] = useState<NewsFilter>("all");
  const [partnerFilter, setPartnerFilter] = useState<PartnerFilter>("all");
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = COPY[lang];

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.education, href: "#scholarship" },
    { label: t.nav.publications, href: "#news" },
    { label: t.nav.services, href: "#research" },
    { label: t.nav.news, href: "#news" },
    { label: t.nav.collaborate, href: "#collaborate" },
  ];

  const filteredNews =
    newsFilter === "all"
      ? t.news.items
      : t.news.items.filter((item) => item.type === newsFilter);

  const filteredPartners =
    partnerFilter === "all"
      ? PARTNERS
      : PARTNERS.filter((p) => p.type === partnerFilter);

  const currentFeatured = t.featured.data[featuredTab];

  return (
    <div
      className={`${jakarta.className} min-h-screen transition-colors duration-300 ${
        dark ? "bg-[#070B14] text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      {/* Top Announcement Bar */}
      {showBanner && (
        <div className="bg-[#070B14] text-white text-sm py-3 px-6 border-b border-slate-800">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="bg-[#0066FF] !text-white font-semibold px-2.5 py-1 rounded text-xs tracking-wider uppercase">
                {t.bannerBadge}
              </span>
              <span className="!text-slate-200">{t.bannerText}</span>
              <a
                href="#scholarship"
                className="underline font-medium !text-white hover:!text-[#3898FF] transition-colors"
              >
                {t.bannerCta}
              </a>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="text-slate-400 hover:text-white transition-colors shrink-0"
              aria-label="Close banner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
          dark
            ? "bg-[#070B14]/90 border-slate-800"
            : "bg-white/90 border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3.5 group shrink-0">
            <img
              src="/securetech_logo.webp"
              alt="SecureTech Logo"
              className="w-12 h-12 object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <div className="font-bold text-lg tracking-tight">SecureTech</div>
              <div className="text-[11px] font-semibold tracking-[0.15em] text-[#0066FF] uppercase">
                {t.nav.subtitle}
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-base font-medium">
            {navLinks.map((item) => (
              <a
                key={item.href + item.label}
                href={item.href}
                className={`whitespace-nowrap transition-colors hover:text-[#0066FF] ${
                  dark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <div
              className={`hidden sm:flex items-center rounded-full p-1 border text-sm font-semibold ${
                dark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <button
                onClick={() => setLang("id")}
                className={`px-3 py-1 rounded-full transition-all ${
                  lang === "id"
                    ? "bg-[#0066FF] !text-white shadow-sm"
                    : "text-slate-500 hover:text-[#0066FF]"
                }`}
              >
                ID
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full transition-all ${
                  lang === "en"
                    ? "bg-[#0066FF] !text-white shadow-sm"
                    : "text-slate-500 hover:text-[#0066FF]"
                }`}
              >
                EN
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDark(!dark)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:border-[#0066FF] hover:text-[#0066FF] ${
                dark
                  ? "border-slate-700 bg-slate-900 text-amber-300"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a
              href="/auth/login"
              className={`hidden sm:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold border transition-all active:scale-95 ${
                dark
                  ? "border-slate-700 text-slate-200 hover:border-[#0066FF] hover:text-[#3898FF]"
                  : "border-slate-300 text-slate-700 hover:border-[#0066FF] hover:text-[#0066FF]"
              }`}
            >
              {t.nav.login}
            </a>
            <a
              href="/auth/register"
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold bg-[#0066FF] !text-white hover:bg-[#0052CC] active:scale-95 transition-all shadow-sm"
            >
              {t.nav.register}
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:border-[#0066FF] hover:text-[#0066FF] ${
                dark
                  ? "border-slate-700 bg-slate-900 text-slate-200"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-t px-6 py-4 space-y-2 ${
              dark
                ? "bg-[#070B14] border-slate-800"
                : "bg-white border-slate-200"
            }`}
          >
            {navLinks.map((item) => (
              <a
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-sm font-medium transition-colors hover:text-[#0066FF] ${
                  dark ? "text-slate-200" : "text-slate-700"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className={`relative border-b overflow-hidden ${
          dark ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-0 opacity-40 ${
            dark
              ? "bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]"
              : "bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]"
          } bg-[size:48px_48px]`}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase border ${
                dark
                  ? "bg-slate-900/90 border-slate-700 text-slate-300"
                  : "bg-blue-50/70 border-blue-100 text-slate-700"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
              {t.hero.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
              {t.hero.titleLine1}
              <br />
              {t.hero.titleLine2}
              <br />
              <span className="text-[#0066FF]">{t.hero.titleHighlight}</span>
            </h1>

            <div className="flex items-center gap-3 text-sm font-semibold">
              <span className="w-1 h-4 bg-[#0066FF] rounded-full" />
              <span>
                {t.hero.taglinePrefix}{" "}
                <span className={dark ? "text-slate-400" : "text-slate-500"}>
                  {t.hero.taglineSuffix}
                </span>
              </span>
            </div>

            <p
              className={`text-sm sm:text-base leading-relaxed max-w-xl ${
                dark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              {t.hero.desc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#research"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0066FF] !text-white text-xs font-bold tracking-wider uppercase shadow-sm hover:bg-[#0052CC] hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#collaborate"
                className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase hover:-translate-y-0.5 active:scale-95 transition-all border ${
                  dark
                    ? "bg-slate-900 border-slate-700 !text-white hover:border-[#0066FF]"
                    : "bg-[#070B14] border-[#070B14] !text-white hover:bg-slate-800"
                }`}
              >
                {t.hero.ctaSecondary}
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Featured News Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-[#070B14] shadow-xl group cursor-pointer border border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80"
                alt="SGU SOC Lab"
                className="w-full h-[320px] sm:h-[360px] object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/40 to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-[#070B14]/80 backdrop-blur px-3 py-1 rounded-full border border-slate-700 text-[10px] font-bold tracking-widest !text-white uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                SGU • SOC Lab
              </div>
              <div className="absolute bottom-5 left-5 right-5 !text-white">
                <div className="text-[10px] font-semibold tracking-[0.15em] !text-[#3898FF] uppercase mb-1.5">
                  {t.hero.featuredLabel}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold leading-snug mb-3 !text-white">
                  {t.hero.featuredTitle}
                </h2>
                <a
                  href="#news"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold !text-slate-100 group-hover:!text-[#3898FF] transition-colors"
                >
                  {t.hero.readPreview}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div
          className={`relative border-t transition-colors ${
            dark
              ? "border-slate-800 bg-[#070B14]"
              : "border-slate-200 bg-slate-50/40"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div
              className={`grid grid-cols-2 md:grid-cols-4 rounded-2xl border overflow-hidden divide-y md:divide-y-0 md:divide-x ${
                dark
                  ? "border-slate-800 divide-slate-800 bg-slate-900/40"
                  : "border-slate-200/80 divide-slate-200/80 bg-white shadow-sm"
              }`}
            >
              {t.stats.map((stat) => {
                const Icon = ICON_MAP[stat.icon];
                return (
                  <a
                    key={stat.label}
                    href={stat.href}
                    className={`group relative p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ${
                      dark ? "hover:bg-slate-800/60" : "hover:bg-blue-50/50"
                    }`}
                  >
                    <span className="absolute top-0 left-0 right-0 h-0.5 bg-[#0066FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        className={`font-mono text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors ${
                          stat.accent
                            ? "text-[#0066FF]"
                            : dark
                            ? "text-white group-hover:text-[#3898FF]"
                            : "text-[#070B14] group-hover:text-[#0066FF]"
                        }`}
                      >
                        {stat.value}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:-translate-y-0.5 ${
                          stat.accent
                            ? "bg-[#0066FF]/10 border-[#0066FF]/20 text-[#0066FF]"
                            : dark
                            ? "bg-slate-800 border-slate-700 text-slate-400 group-hover:border-[#0066FF]/40 group-hover:text-[#3898FF]"
                            : "bg-slate-50 border-slate-200 text-slate-500 group-hover:bg-[#0066FF]/10 group-hover:border-[#0066FF]/20 group-hover:text-[#0066FF]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <div>
                      <div
                        className={`text-xs font-bold tracking-wider uppercase flex items-center justify-between ${
                          dark ? "text-slate-200" : "text-slate-800"
                        }`}
                      >
                        <span>{stat.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#0066FF] transition-all" />
                      </div>
                      <p
                        className={`text-[11px] mt-1 ${
                          dark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {stat.sub}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section id="research" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-semibold tracking-[0.15em] text-[#0066FF] uppercase mb-2">
              {t.research.eyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {t.research.title}
            </h2>
            <p
              className={`text-sm mt-2 max-w-xl ${
                dark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              {t.research.desc}
            </p>
          </div>
          <div
            className={`text-[11px] font-semibold px-3.5 py-1.5 rounded-full border self-start md:self-auto ${
              dark
                ? "border-slate-700 bg-slate-900 text-slate-300"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            {t.research.hint}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.research.areas.map((area) => {
            const isSelected = selectedArea === area.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedArea(isSelected ? null : area.id)}
                className={`text-left group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col hover:-translate-y-1 hover:shadow-lg ${
                  isSelected
                    ? "border-[#0066FF] ring-2 ring-[#0066FF]/20"
                    : dark
                    ? "border-slate-800 bg-slate-900/60 hover:border-[#0066FF]"
                    : "border-slate-200 bg-white hover:border-[#0066FF]"
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-900">
                  <img
                    src={area.img}
                    alt={area.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#070B14]/80 backdrop-blur px-2.5 py-1 rounded text-[9px] font-bold tracking-widest !text-white uppercase">
                    {area.tag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-base group-hover:text-[#0066FF] transition-colors">
                        {area.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#0066FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <p
                      className={`text-xs leading-relaxed mt-2 ${
                        dark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {area.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold tracking-[0.12em] text-[#0066FF] uppercase">
                    <span>{isSelected ? t.research.close : t.research.explore}</span>
                    <span>{isSelected ? "−" : "→"}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured National Initiatives */}
      <section id="featured" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-semibold tracking-[0.15em] text-[#0066FF] uppercase mb-1.5">
              {t.featured.eyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {t.featured.title}
            </h2>
          </div>

          <div
            className={`inline-flex p-1 rounded-full border ${
              dark
                ? "border-slate-700 bg-slate-900"
                : "border-slate-200 bg-slate-100"
            }`}
          >
            {(["soc", "honeypot", "ipv6"] as FeaturedKey[]).map((key) => (
              <button
                key={key}
                onClick={() => setFeaturedTab(key)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  featuredTab === key
                    ? "bg-[#070B14] !text-white shadow-sm"
                    : "text-slate-500 hover:text-[#0066FF]"
                }`}
              >
                {t.featured.data[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-[#070B14] !text-white overflow-hidden border border-slate-800 grid lg:grid-cols-12 gap-6 p-5 sm:p-8 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl">
            <img
              src={currentFeatured.img}
              alt={currentFeatured.title}
              className="w-full h-[260px] sm:h-[320px] object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-semibold tracking-[0.15em] !text-[#3898FF] uppercase">
              {currentFeatured.tag}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold !text-white">
              {currentFeatured.title}
            </h3>
            <p className="text-sm !text-slate-200 leading-relaxed">
              {currentFeatured.desc}
            </p>
            <ul className="space-y-2 text-xs !text-slate-200 pt-1">
              {currentFeatured.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0066FF] hover:bg-[#0052CC] !text-white text-xs font-bold tracking-wider uppercase active:scale-95 transition-all">
                {t.featured.cta}
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section
        id="collaborate"
        className={`border-y py-16 mt-8 ${
          dark
            ? "border-slate-800 bg-slate-950/40"
            : "border-slate-200 bg-slate-50/50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <div className="text-xs font-semibold tracking-[0.15em] text-[#0066FF] uppercase mb-1.5">
              {t.collaborate.eyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {t.collaborate.title}
            </h2>
            <p
              className={`text-sm mt-2 max-w-xl ${
                dark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              {t.collaborate.desc}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {t.collaborate.cards.map((card) => {
              const Icon = ICON_MAP[card.icon];
              return (
                <div
                  key={card.title}
                  className={`group rounded-2xl p-6 border transition-all hover:-translate-y-1 hover:border-[#0066FF] hover:shadow-md ${
                    dark
                      ? "bg-slate-900/70 border-slate-800"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${
                      card.darkIcon
                        ? "bg-[#070B14] text-white"
                        : "bg-blue-50 text-[#0066FF]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg">{card.title}</h3>
                  <p
                    className={`text-xs leading-relaxed mt-2 mb-6 ${
                      dark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {card.desc}
                  </p>
                  <button className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#0066FF] uppercase group-hover:gap-2.5 transition-all">
                    {card.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* News & Publications */}
      <section id="news" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-semibold tracking-[0.15em] text-[#0066FF] uppercase mb-1.5">
              {t.news.eyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {t.news.title}
            </h2>
          </div>

          <div
            className={`inline-flex p-1 rounded-full border ${
              dark
                ? "border-slate-700 bg-slate-900"
                : "border-slate-200 bg-slate-100"
            }`}
          >
            {(["all", "news", "research"] as NewsFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setNewsFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  newsFilter === filter
                    ? "bg-[#070B14] !text-white shadow-sm"
                    : "text-slate-500 hover:text-[#0066FF]"
                }`}
              >
                {t.news.filters[filter]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              className={`group rounded-2xl overflow-hidden border transition-all hover:-translate-y-1 hover:border-[#0066FF] flex flex-col ${
                dark
                  ? "border-slate-800 bg-slate-900/60"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="h-44 overflow-hidden bg-slate-900">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] uppercase mb-2">
                    <span className="text-[#0066FF]">{item.tag}</span>
                    <span className="text-slate-400">{item.year}</span>
                  </div>
                  <h3 className="font-bold text-base leading-snug group-hover:text-[#0066FF] transition-colors">
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed mt-2 ${
                      dark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
                <button className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#0066FF] uppercase group-hover:gap-2.5 transition-all">
                  {t.news.readPreview}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-semibold tracking-[0.15em] text-[#0066FF] uppercase mb-1.5">
              {t.partners.eyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {t.partners.title}
            </h2>
          </div>

          <div
            className={`inline-flex p-1 rounded-full border ${
              dark
                ? "border-slate-700 bg-slate-900"
                : "border-slate-200 bg-slate-100"
            }`}
          >
            {t.partners.tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setPartnerFilter(tab.id as PartnerFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  partnerFilter === tab.id
                    ? "bg-[#070B14] !text-white shadow-sm"
                    : "text-slate-500 hover:text-[#0066FF]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {filteredPartners.map((p) => (
            <div
              key={p.name}
              className={`rounded-xl border px-3 py-4 text-center transition-all hover:border-[#0066FF] hover:-translate-y-0.5 flex flex-col items-center justify-center gap-2 ${
                dark
                  ? "border-slate-800 bg-slate-900/60"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="w-full h-12 rounded-lg bg-white p-1.5 flex items-center justify-center overflow-hidden">
                <img
                  src={p.logo}
                  alt={p.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <div
                  className={`font-bold text-xs ${
                    p.type === "government" ? "text-[#0066FF]" : ""
                  }`}
                >
                  {p.name}
                </div>
                <div className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase mt-0.5 truncate max-w-[110px]">
                  {p.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scholarship Banner */}
        <div
          id="scholarship"
          className="mt-12 rounded-3xl bg-gradient-to-r from-[#070B14] via-[#0A1328] to-[#070B14] !text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800"
        >
          <div className="max-w-xl">
            <div className="text-xs font-semibold tracking-[0.15em] !text-[#3898FF] uppercase mb-2">
              {t.scholarship.eyebrow}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold !text-white">
              {t.scholarship.title}
            </h3>
            <p className="text-sm !text-slate-200 mt-2">{t.scholarship.desc}</p>
          </div>
          <button className="group shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0066FF] hover:bg-[#0052CC] !text-white text-xs font-bold tracking-wider uppercase shadow-lg shadow-[#0066FF]/20 active:scale-95 transition-all">
            {t.scholarship.cta}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Join Community */}
      <section
        className={`border-t mt-8 py-12 ${
          dark ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              {t.community.title}
            </h2>
            <p
              className={`text-sm mt-1.5 max-w-lg ${
                dark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              {t.community.desc}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase border hover:border-[#0066FF] hover:text-[#0066FF] active:scale-95 transition-all ${
                dark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-300 bg-white"
              }`}
            >
              {t.community.ctaSecondary}
            </button>
            <button className="px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#070B14] !text-white border border-slate-700 hover:bg-[#0066FF] hover:border-[#0066FF] active:scale-95 transition-all">
              {t.community.ctaPrimary}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#070B14] !text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-white text-[#070B14] flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </span>
              <div>
                <div className="font-bold text-sm !text-white">
                  SecureTech Research Center
                </div>
                <div className="text-[11px] !text-[#3898FF]">
                  {t.footer.tagline}
                </div>
              </div>
            </div>
            <p className="text-xs !text-slate-300 leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <div className="text-[10px] font-bold tracking-widest !text-slate-400 uppercase mb-3">
              {t.footer.exploreTitle}
            </div>
            {t.footer.exploreLinks.map((link) => (
              <div key={link.label}>
                <a
                  href={link.href}
                  className="!text-slate-200 hover:!text-[#3898FF] transition-colors"
                >
                  {link.label}
                </a>
              </div>
            ))}
          </div>

          <div className="md:col-span-4 space-y-2 text-xs">
            <div className="text-[10px] font-bold tracking-widest !text-slate-400 uppercase mb-3">
              {t.footer.locationTitle}
            </div>
            <p className="!text-slate-200 leading-relaxed">
              Swiss German University (SGU)
              <br />
              The Prominence Tower, Alam Sutera
              <br />
              Tangerang, Banten, Indonesia
            </p>
            <a
              href="https://securetech.sgu.ac.id"
              target="_blank"
              rel="noreferrer"
              className="inline-block !text-[#3898FF] hover:underline pt-1"
            >
              securetech.sgu.ac.id
            </a>
          </div>
        </div>
        <div className="border-t border-slate-800/80 py-4 px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-2 text-[10px] !text-slate-400 uppercase tracking-wider">
            <span>© 2026 SecureTech • Swiss German University</span>
            <span className="!text-[#3898FF]">{t.footer.bottomNote}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}