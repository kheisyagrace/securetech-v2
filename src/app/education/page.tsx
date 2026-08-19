"use client";

import { useState, useEffect } from "react";
import FadeIn from "@/components/animations/FadeIn";
import { Clock, GraduationCap, ExternalLink, CheckCircle2, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface EducationProgram {
    id: number;
    title: string;
    description: string;
    program_type: string;
    duration: string;
    level: string;
    instructor: string;
    url: string;
}

export default function EducationPage() {
    const [programs, setPrograms] = useState<EducationProgram[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPrograms = async () => {
            try {
                setLoading(true);
                // Fetch all active education programs without pagination for this view structure
                const res = await fetch(`/api/education?limit=100`);
                const json = await res.json();

                if (json.success && json.data) {
                    setPrograms(json.data.data || []);
                }
            } catch (error) {
                console.error("Failed to fetch education programs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPrograms();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const bachelorPrograms = programs.filter(p => p.program_type.toLowerCase() === 'bachelor');
    const masterPrograms = programs.filter(p => p.program_type.toLowerCase() === 'master');

    const ProgramCard = ({ program, index }: { program: EducationProgram, index: number }) => (
        <FadeIn delay={index * 100} direction="up">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 h-full flex flex-col group relative overflow-hidden">
                {/* Decorative element */}
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#eaf2f8] rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500 ease-out z-0"></div>

                <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs font-bold tracking-wider uppercase text-cyan-700 bg-cyan-50 px-2 py-1 rounded inline-flex items-center gap-1.5 border border-cyan-100">
                            <GraduationCap size={14} />
                            {program.program_type}
                        </span>
                    </div>

                    <h3 className="font-serif text-2xl mb-4 text-[#0f3d3e] group-hover:text-cyan-700 transition-colors">
                        {program.title}
                    </h3>

                    <p className="text-gray-600 mb-6 leading-relaxed flex-grow text-sm line-clamp-2">
                        {program.description}
                    </p>

                    <div className="space-y-3 pt-4 border-t border-gray-100 mt-auto">
                        {program.duration && (
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Clock className="w-4 h-4 text-cyan-600 shrink-0" />
                                <span>{program.duration}</span>
                            </div>
                        )}
                    </div>

                    {program.url ? (
                        <a
                            href={program.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 bg-white border border-border rounded-lg text-sm font-medium text-text-primary hover:bg-gray-50 hover:border-cyan-200 transition-colors"
                        >
                            Learn More
                            <ExternalLink size={14} />
                        </a>
                    ) : (
                        <div className="mt-6 w-full py-2.5 text-center text-sm font-medium text-gray-400 bg-gray-50 rounded-lg border border-gray-100">
                            More details soon
                        </div>
                    )}
                </div>
            </div>
        </FadeIn>
    );

    return (
        <main className="min-h-screen bg-surface pb-24">
            {/* Hero Section */}
            <section className="bg-white border-b border-border py-20 px-8 md:px-16 overflow-hidden relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#0f3d3e 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>

                <div className="max-w-6xl mx-auto relative z-10 text-center">
                    <FadeIn direction="down">
                        <span className="text-sm font-bold tracking-wider uppercase text-cyan-700 bg-cyan-50 px-4 py-1.5 rounded-full border border-cyan-100 mb-6 inline-block">
                            Shaping Future Leaders
                        </span>
                        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-text-primary leading-tight mb-8">
                            SGU Academic <span className="text-cyan-700 italic">Programs</span>
                        </h1>
                        <p className="text-xl text-text-secondary leading-relaxed mx-auto font-light">
                            Experience world-class education with our international curriculum, dual-degree opportunities, and direct industry connections through our renowned Bachelor and Master programs.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* AI Cybersecurity Banner Section */}
            <section id="ai-scholarship" className="px-6 md:px-16 py-12 pb-6 scroll-mt-[20vh]">
                <div className="max-w-6xl mx-auto">
                    <div className="relative flex flex-col lg:flex-row rounded-3xl overflow-hidden border border-slate-200 bg-gradient-to-br from-slate-50 via-teal-50/40 to-emerald-50/50 shadow-sm">

                        {/* Decorative blobs */}
                        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-teal-200/20 blur-3xl pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-emerald-200/20 blur-3xl pointer-events-none" />

                        {/* Right Content (appears on left in row-reverse) */}
                        <div className="relative z-10 flex flex-col justify-center p-10 md:p-14 lg:w-1/2">

                            {/* Badges */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                <Badge className="bg-teal-100 text-teal-700 border border-teal-200 hover:bg-teal-100 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase">
                                    100% Scholarship
                                </Badge>
                                <Badge className="bg-teal-100 text-teal-700 border border-teal-200 hover:bg-teal-100 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase">
                                    Monthly Stipend
                                </Badge>
                                <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase">
                                    Sep 2026 Intake
                                </Badge>
                            </div>

                            {/* Heading */}
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-800 leading-snug mb-3">
                                Software Engineer ready to master AI and lead in Cybersecurity?
                            </h2>

                            {/* Subtitle */}
                            <p className="text-slate-500 text-base md:text-lg font-light mb-8 leading-relaxed">
                                Master of Information Technology (MIT) program with a groundbreaking focus in{" "}
                                <span className="text-slate-700 font-medium">Artificial Intelligence for Cybersecurity</span>.
                            </p>

                            {/* Eligibility card */}
                            <div className="relative bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl px-7 py-6 mb-8">
                                {/* Left accent bar */}
                                <div className="absolute left-0 top-5 bottom-5 w-[3px] rounded-r-full bg-gradient-to-b from-teal-300 to-emerald-300" />

                                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-slate-400 mb-4">
                                    Who Can Apply
                                </p>

                                <ul className="space-y-3 mb-5">
                                    {[
                                        "Bachelor's degree in Computer Science or Engineering",
                                        "Minimum 2 years of relevant work experience (preferred)",
                                        "Strong academic background (GPA ≥ 3.2)",
                                        "Successfully pass the Entrance Exam and Interview"
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-slate-600 text-sm font-light leading-relaxed">
                                            <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-xs text-slate-400">
                                    <Clock className="w-3.5 h-3.5" />
                                    Program Duration:{" "}
                                    <span className="text-slate-600 font-medium">1.5 Years</span>
                                </div>
                            </div>

                            {/* CTA */}
                            <a
                                href="https://info.sgu.ac.id/sgu-softscheck"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 w-fit bg-gradient-to-r bg-teal-500 text-white text-sm font-medium px-7 py-3.5 rounded-full shadow-md shadow-emerald-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-200/60"
                            >
                                Register Now
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>

                        {/* Image Banner Panel */}
                        <div className="relative z-10 hidden lg:flex lg:w-1/2 p-6 bg-white border-l border-slate-200 justify-center items-center">
                            <img
                                src="/images/beasiswaSGU.jpg"
                                alt="AI Cybersecurity Scholarship Banner"
                                className="w-full h-auto object-contain rounded-2xl shadow-sm transition-transform duration-500 hover:scale-[1.02]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Scholarship Banner Section */}
            <section className="px-6 md:px-16 pb-12">
                <div className="max-w-6xl mx-auto">
                    <div className="relative flex flex-col lg:flex-row rounded-3xl overflow-hidden border border-slate-200 bg-gradient-to-br from-slate-50 via-blue-50/40 to-violet-50/50 shadow-sm mt-4">

                        {/* Decorative blobs */}
                        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-sky-200/20 blur-3xl pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-violet-200/20 blur-3xl pointer-events-none" />

                        {/* Left: Content */}
                        <div className="relative z-10 flex flex-col justify-center p-10 md:p-14 lg:w-1/2">

                            {/* Badges */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                <Badge className="bg-sky-100 text-sky-700 border border-sky-200 hover:bg-sky-100 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase">
                                    100% Scholarship
                                </Badge>
                                <Badge className="bg-sky-100 text-sky-700 border border-sky-200 hover:bg-sky-100 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase">
                                    Monthly Stipend
                                </Badge>
                            </div>

                            {/* Heading */}
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-800 leading-snug mb-3">
                                Software Engineer ready to level up your career?
                            </h2>

                            {/* Subtitle */}
                            <p className="text-slate-500 text-base md:text-lg font-light mb-8 leading-relaxed">
                                Master of Information Technology (MIT) specializing in{" "}
                                <span className="text-slate-700 font-medium">Data &amp; AI Cyber Security</span>.
                            </p>

                            {/* Eligibility card */}
                            <div className="relative bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl px-7 py-6 mb-8">
                                {/* Left accent bar */}
                                <div className="absolute left-0 top-5 bottom-5 w-[3px] rounded-r-full bg-gradient-to-b from-sky-300 to-violet-300" />

                                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-slate-400 mb-4">
                                    Who Can Apply
                                </p>

                                <ul className="space-y-3 mb-5">
                                    {[
                                        "Bachelor's degree in Computer Science or Engineering",
                                        "Minimum 2 years of relevant work experience (preferred)",
                                        "Strong academic background (GPA ≥ 3.2)",
                                        "Successfully pass the Entrance Exam and Interview"
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-slate-600 text-sm font-light leading-relaxed">
                                            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-xs text-slate-400">
                                    <Clock className="w-3.5 h-3.5" />
                                    Program Duration:{" "}
                                    <span className="text-slate-600 font-medium">1.5 Years</span>
                                </div>
                            </div>

                            {/* CTA */}
                            <a
                                href="https://info.sgu.ac.id/sgu-isif"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 w-fit bg-gradient-to-r bg-sky-400 text-white text-sm font-medium px-7 py-3.5 rounded-full shadow-md shadow-violet-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-200/60"
                            >
                                Register Now
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>

                        {/* Right: Image Banner Panel */}
                        <div className="relative z-10 hidden lg:flex lg:w-1/2 p-6 bg-white border-l border-slate-200 justify-center items-center">
                            <img
                                src="/images/isif-scholarship.jpeg"
                                alt="ISIF Scholarship Banner"
                                className="w-full h-auto object-contain rounded-2xl shadow-sm transition-transform duration-500 hover:scale-[1.02]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {loading ? (
                <div className="max-w-6xl mx-auto px-8 md:px-16 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="animate-pulse bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
                                <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                                <div className="space-y-2 mb-8">
                                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                                </div>
                                <div className="h-10 bg-gray-200 rounded w-full mt-auto"></div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="max-w-6xl mx-auto px-8 md:px-16 space-y-24 py-12">
                    {/* Bachelor Programs Section */}
                    <section>
                        <FadeIn>
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-border">
                                <div>
                                    <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-3">Bachelor Programs (S1)</h2>
                                    <p className="text-text-secondary text-lg">Undergraduate degrees shaping the innovators of tomorrow.</p>
                                </div>
                            </div>
                        </FadeIn>

                        {bachelorPrograms.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {bachelorPrograms.map((program, index) => (
                                    <ProgramCard key={program.id} program={program} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-gray-300 text-gray-500">
                                No Bachelor programs listed yet. Check back soon!
                            </div>
                        )}
                    </section>

                    {/* Master Programs Section */}
                    <section>
                        <FadeIn>
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-border">
                                <div>
                                    <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-3">Graduate School (S2)</h2>
                                    <p className="text-text-secondary text-lg">Advanced education for professionals ready to lead their industries.</p>
                                </div>
                            </div>
                        </FadeIn>

                        {masterPrograms.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {masterPrograms.map((program, index) => (
                                    <ProgramCard key={program.id} program={program} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-gray-300 text-gray-500">
                                No Master programs listed yet. Check back soon!
                            </div>
                        )}
                    </section>
                </div>
            )}
        </main>
    );
}
