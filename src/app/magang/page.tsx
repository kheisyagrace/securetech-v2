import Image from "next/image";
import Link from "next/link";
import {
    Award,
    Users,
    MapPin,
    Calendar,
    BookOpen,
    Shield,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Program Magang | Security Operations Center",
    description: "Bergabunglah dengan program magang di Security Operations Center. Dapatkan pengalaman riset cybersecurity, mentoring dari para ahli, dan sertifikat.",
};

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
    { icon: MapPin, label: "Lokasi", value: "SGU Campus, Tangerang" },
    { icon: Users, label: "Kuota", value: "1-3 Peserta per Batch" },
    { icon: BookOpen, label: "Bidang", value: "Cybersecurity & SOC" },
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
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#0e3a5c]/90 text-white mb-6">
                        Now Open — Batch 2026
                    </span>
                    <h1 className="font-serif text-4xl md:text-6xl text-white! leading-tight mb-4">
                        Kesempatan Magang Mahasiswa <br /> di Security Operations Center (SOC) SGU
                    </h1>
                    <p className="text-lg md:text-xl text-white/80! bg-[#061826]/40 p-4 rounded-xl mb-8">
                        Bergabunglah dengan tim ahli kami dan dapatkan pengalaman langsung dalam menjaga keamanan siber di dunia nyata.
                    </p>
                    <Link href="https://form.jotform.com/260401965940457">
                        <button className="inline-flex items-center gap-2 rounded-lg bg-[#0e3a5c] px-8 py-3.5 text-sm font-bold text-white hover:bg-[#0e3a5c]/90 hover:scale-105 transition-all duration-300 shadow-lg shadow-[#ff9644]/30">
                            Daftar Magang Sekarang
                            <ArrowRight size={18} />
                        </button>
                    </Link>
                </div>
            </section>

            {/* Program Detail Cards */}
            {/* <section className="py-12 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
            </section> */}

            {/* Requirements & Fasilitas */}
            <section className="py-12 px-6">
                <div className="mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Persyaratan */}
                        <div className="bg-white rounded-2xl p-8 border border-border">
                            <div className="flex items-center gap-3 mb-6">
                                <Shield className="w-6 h-6 text-[#6e9bc5]" strokeWidth={1.5} />
                                <h2 className="font-serif text-2xl">Persyaratan</h2>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {requirements.map((req, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#6e9bc5] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <span className="text-sm text-text-secondary leading-relaxed">{req}</span>
                                    </li>
                                ))}
                            </ul>

                            <h3 className="font-serif text-lg mb-3">Nilai Plus</h3>
                            <ul className="space-y-3">
                                {bonusCriteria.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Award className="w-5 h-5 text-[#ff9644] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                        <span className="text-sm text-text-secondary leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Fasilitas */}
                        <div className="space-y-8">
                            <div className="bg-[#0e3a5c] rounded-2xl p-8 text-white">
                                <h3 className="font-serif text-2xl mb-6 text-white!">Fasilitas</h3>
                                <ul className="space-y-4">
                                    {fasilitas.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-[#ff9644] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                            <span className="text-sm text-white/90! leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Jadwal & Lokasi */}
                            <div className="bg-white rounded-2xl p-8 border border-border">
                                <div className="flex items-center gap-3 mb-4">
                                    <Calendar className="w-5 h-5 text-[#6e9bc5]" strokeWidth={1.5} />
                                    <h3 className="font-serif text-lg">Jadwal</h3>
                                </div>
                                <p className="text-sm text-text-secondary mb-1">Februari – Agustus 2026</p>
                                <p className="text-sm text-text-tertiary mb-1">Atau</p>
                                <p className="text-sm text-text-secondary mb-6">Agustus 2026 – Februari 2027</p>

                                <div className="flex items-center gap-3 mb-4">
                                    <MapPin className="w-5 h-5 text-[#6e9bc5]" strokeWidth={1.5} />
                                    <h3 className="font-serif text-lg">Lokasi</h3>
                                </div>
                                <p className="text-sm text-text-secondary">Security Operations Center — Swiss German University</p>
                                <p className="text-xs text-text-tertiary mt-1">The Prominence Tower, Jl. Jalur Sutera Barat No.15, Alam Sutera, Tangerang</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Bottom */}
            <section className="pb-16 px-6">
                <div className="mx-auto text-center">
                    <h2 className="font-serif text-3xl md:text-4xl mb-4">Siap Bergabung?</h2>
                    <p className="text-text-secondary mb-8">
                        Daftar sekarang dan mulai perjalanan riset kamu di bidang keamanan siber.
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
                                Tentang Kami
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
