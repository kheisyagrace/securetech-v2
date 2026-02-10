import Image from "next/image";
import Link from "next/link";
import {
    Award,
    Users,
    MapPin,
    Calendar,
    BookOpen,
    Shield,
    Laptop,
    Coffee,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Program Magang | SecureTech Research Center",
    description: "Bergabunglah dengan program magang di SecureTech Research Center. Dapatkan pengalaman riset cybersecurity, mentoring dari para ahli, dan sertifikat.",
};

const benefits = [
    {
        icon: Shield,
        title: "Pengalaman Riset Cybersecurity",
        description: "Terlibat langsung dalam proyek riset keamanan siber terkini bersama tim peneliti berpengalaman.",
    },
    {
        icon: Users,
        title: "Mentoring dari Ahli",
        description: "Dibimbing oleh dosen dan peneliti senior di bidang cybersecurity dan network security.",
    },
    {
        icon: Award,
        title: "Sertifikat & Portofolio",
        description: "Dapatkan sertifikat resmi dan bangun portofolio riset yang bernilai untuk karier Anda.",
    },
    {
        icon: Laptop,
        title: "Hands-on Lab Experience",
        description: "Akses penuh ke lab keamanan siber dengan peralatan dan tools industri terkini.",
    },
    {
        icon: BookOpen,
        title: "Workshop & Training",
        description: "Ikuti workshop eksklusif tentang topik-topik terbaru di dunia cybersecurity.",
    },
    {
        icon: Coffee,
        title: "Networking & Community",
        description: "Bergabung dengan komunitas peneliti, mahasiswa, dan profesional di bidang keamanan siber.",
    },
];

const requirements = [
    "Mahasiswa aktif Program Studi Teknik Komputer atau Teknik Informatika",
    "Minimal Semester 3 dan maksimal Semester 7",
    "IPK minimal 3.0",
    "Telah mengambil mata kuliah Jaringan Komputer",
    "Memperoleh rekomendasi dari dosen pembimbing akademik / dosen kampus",
];

const bonusCriteria = [
    "Aktif atau pernah terlibat dalam komunitas, kegiatan, atau pelatihan keamanan siber",
    "Memiliki ketertarikan pada bidang SOC, network security, monitoring, atau incident response",
];

const fasilitas = [
    "Peserta magang akan memperoleh uang saku selama periode magang",
    "Pengalaman kerja langsung di lingkungan Security Operations Center SGU",
    "Kesempatan memperkuat kompetensi teknis dan portofolio profesional di bidang keamanan siber",
];

const programDetails = [
    { icon: Calendar, label: "Durasi", value: "3 - 6 Bulan" },
    { icon: MapPin, label: "Lokasi", value: "SGU Campus dan Lab Cyber Security, Tangerang" },
    { icon: Users, label: "Kuota", value: "1-3 Peserta per Batch" },
    { icon: BookOpen, label: "Bidang", value: "Cybersecurity Research & SOC Operations" },
];

export default function MagangPage() {
    return (
        <main className="bg-[#eaf2f8] min-h-screen">
            {/* Hero Banner */}
            <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
                <Image
                    src="/images/tguard.png"
                    alt="Program Magang SecureTech"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0e3a5c]/80 via-[#0e3a5c]/60 to-[#eaf2f8]" />
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#ff9644]/90 text-white mb-6">
                        Now Open — Batch 2026
                    </span>
                    <h1 className="font-serif text-4xl md:text-6xl text-white! leading-tight mb-4">
                        Program Magang<br />Cybersecurity
                    </h1>
                    <p className="text-lg md:text-xl text-white/80! bg-[#061826]/40 p-4 rounded-xl">
                        Bangun karier di dunia keamanan siber bersama SecureTech Research Center.
                        Dapatkan pengalaman riset nyata dan bimbingan dari para ahli.
                    </p>
                </div>
            </section>

            {/* Image below hero */}
            <div className="flex justify-center px-6 -mt-8 relative z-10">
                <div className="w-1/4">
                    <Image
                        src="/images/ipv6.png"
                        alt="Program Magang"
                        width={900}
                        height={500}
                        className="rounded-xl shadow-lg w-full h-auto"
                    />
                </div>
            </div>

            {/* Program Overview */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl md:text-4xl mb-4">Tentang Program</h2>
                        <p className="text-text-secondary text-lg mx-auto leading-relaxed">
                            Program magang SecureTech Research Center dirancang untuk memberikan
                            mahasiswa pengalaman langsung dalam penelitian keamanan siber. Peserta
                            akan bekerja di bawah bimbingan peneliti senior pada proyek-proyek riset
                            aktif, mulai dari analisis ancaman, SOC operations, hingga pengembangan
                            solusi keamanan inovatif.
                        </p>
                    </div>

                    {/* Program Detail Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                        {programDetails.map((detail) => {
                            const Icon = detail.icon;
                            return (
                                <div key={detail.label} className="bg-white rounded-xl p-5 border border-border text-center hover:shadow-md transition-shadow">
                                    <Icon className="w-6 h-6 mx-auto mb-3 text-[#6e9bc5]" strokeWidth={1.5} />
                                    <p className="text-xs text-text-tertiary uppercase tracking-wider mb-1">{detail.label}</p>
                                    <p className="font-medium text-sm text-text-primary">{detail.value}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-16 px-6 bg-white border-y border-border">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl md:text-4xl mb-4">Benefit Program</h2>
                        <p className="text-text-secondary mx-auto">
                            Apa yang akan kamu dapatkan selama mengikuti program magang di SecureTech Research Center.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;
                            return (
                                <div
                                    key={benefit.title}
                                    className="group p-6 rounded-xl border border-border bg-[#eaf2f8]/50 hover:bg-[#eaf2f8] hover:border-[#6e9bc5]/30 hover:shadow-md transition-all duration-300"
                                >
                                    <div className="w-12 h-12 rounded-lg bg-[#6e9bc5]/10 flex items-center justify-center mb-4 group-hover:bg-[#6e9bc5]/20 transition-colors">
                                        <Icon className="w-6 h-6 text-[#6e9bc5]" strokeWidth={1.5} />
                                    </div>
                                    <h3 className="font-serif text-lg mb-2">{benefit.title}</h3>
                                    <p className="text-sm text-text-secondary leading-relaxed">{benefit.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Requirements */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Left Column: Requirements + Bonus */}
                        <div>
                            <h2 className="font-serif text-3xl md:text-4xl mb-4">Persyaratan</h2>
                            <p className="text-text-secondary mb-6">
                                Pendaftar harus memenuhi kriteria berikut:
                            </p>
                            <ul className="space-y-4 mb-10">
                                {requirements.map((req, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#6e9bc5] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <span className="text-sm text-text-secondary leading-relaxed">{req}</span>
                                    </li>
                                ))}
                            </ul>

                            <h3 className="font-serif text-xl mb-3">Kriteria Tambahan (Nilai Plus)</h3>
                            <p className="text-text-secondary text-sm mb-4">
                                Kandidat akan lebih dipertimbangkan apabila:
                            </p>
                            <ul className="space-y-3">
                                {bonusCriteria.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Award className="w-5 h-5 text-[#ff9644] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <span className="text-sm text-text-secondary leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right Column: Fasilitas + Timeline */}
                        <div className="space-y-8">
                            {/* Fasilitas */}
                            <div className="bg-[#eaf2f8] rounded-2xl p-8 border border-[#6e9bc5]/20">
                                <h3 className="font-serif text-2xl mb-6">Fasilitas</h3>
                                <ul className="space-y-4">
                                    {fasilitas.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-[#0e3a5c] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                            <span className="text-sm text-text-primary leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Timeline */}
                            <div className="bg-[#0e3a5c] rounded-2xl p-8 text-white">
                                <h3 className="font-serif text-2xl mb-4 text-white!">Timeline Pendaftaran</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-[#ff9644] flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                                        <div>
                                            <p className="font-medium text-white!">Pendaftaran Online</p>
                                            <p className="text-sm text-white/70!">Isi formulir pendaftaran dan upload dokumen yang diperlukan</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-[#ff9644] flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                                        <div>
                                            <p className="font-medium text-white!">Seleksi &amp; Interview</p>
                                            <p className="text-sm text-white/70!">Tim kami akan meninjau aplikasi dan melakukan wawancara</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-[#ff9644] flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                                        <div>
                                            <p className="font-medium text-white!">Onboarding</p>
                                            <p className="text-sm text-white/70!">Mulai program magang dengan orientasi dan penugasan proyek</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Location */}
            <section className="py-16 px-6 bg-white border-y border-border">
                <div className="max-w-5xl mx-auto text-center">
                    <MapPin className="w-8 h-8 mx-auto mb-4 text-[#6e9bc5]" strokeWidth={1.5} />
                    <h2 className="font-serif text-3xl md:text-4xl mb-4">Jadwal</h2>
                    <p className="text-text-tertiary text-sm">
                        Februari – Agustus 2026
                    </p>
                    <p className="text-text-tertiary text-sm">
                        Atau
                    </p>
                    <p className="text-text-tertiary text-sm">
                        Agustus 2026 – Februari 2027
                    </p>
                </div>
            </section>

            {/* Location */}
            <section className="py-16 px-6 bg-white border-y border-border">
                <div className="max-w-5xl mx-auto text-center">
                    <MapPin className="w-8 h-8 mx-auto mb-4 text-[#6e9bc5]" strokeWidth={1.5} />
                    <h2 className="font-serif text-3xl md:text-4xl mb-4">Lokasi</h2>
                    <p className="text-text-secondary mx-auto mb-2">
                        SecureTech Research Center — Swiss German University
                    </p>
                    <p className="text-text-tertiary text-sm">
                        The Prominence Tower, Jl. Jalur Sutera Barat No.15, Alam Sutera, Tangerang, Banten 15143
                    </p>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="mx-auto text-center">
                    <h2 className="font-serif text-3xl md:text-4xl mb-4">Siap Bergabung?</h2>
                    <p className="text-text-secondary mb-8 mx-auto">
                        Jangan lewatkan kesempatan untuk belajar dan berkontribusi di bidang keamanan siber.
                        Daftar sekarang dan mulai perjalanan riset kamu!
                    </p>
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                        <Link href="https://form.jotform.com/260401965940457">
                            <button className="inline-flex items-center gap-2 rounded-lg bg-[#0e3a5c] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0e3a5c]/90 hover:scale-105 transition-all duration-300">
                                Daftar Magang
                                <ArrowRight size={16} />
                            </button>
                        </Link>
                        <Link href="/about">
                            <button className="inline-flex items-center gap-2 rounded-lg border border-[#0e3a5c] px-6 py-3 text-sm font-semibold text-[#0e3a5c] hover:bg-[#0e3a5c] hover:text-white transition-all duration-300">
                                Pelajari Tentang Kami
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
