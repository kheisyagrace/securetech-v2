"use client";

import { useState, useEffect } from "react";
import FadeIn from "@/components/animations/FadeIn";
import { ChevronRight, ArrowRight, CheckCircle2, Globe, Users, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
    logo_url: string;
}

export default function ServicesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                const res = await fetch(`/api/categories`);
                const json = await res.json();
                if (json.success && json.data) {
                    setCategories(json.data);
                }
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    // Split categories based on conceptual usage (partners vs services)
    // Adjust logic depending on real DB. Hardcoding mapping based on naming conventions.
    const trainingPartners = categories.filter(c => ['comptia', 'ec-council', 'nexera'].includes(c.slug));
    const mainServices = categories.filter(c => ['training-services', 'consulting-services'].includes(c.slug));

    return (
        <main className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-surface relative overflow-hidden py-24 px-8 md:px-16 border-b border-border">
                {/* Decorative background circle */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-cyan-50 rounded-full opacity-50 z-0"></div>

                <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-3/5 space-y-8">
                        <FadeIn>
                            <div className="inline-block px-4 py-2 bg-white rounded-full text-sm font-semibold tracking-wider text-cyan-700 shadow-sm border border-border mb-4">
                                Empowering Professionals
                            </div>
                            <h1 className="font-serif text-5xl md:text-6xl text-text-primary leading-tight">
                                SGU Training & Education Center
                            </h1>
                            <p className="text-text-secondary text-xl font-light leading-relaxed mt-6">
                                Elevate your career with globally recognized certifications, expert-led consulting, and forward-thinking industry knowledge.
                            </p>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Value Proposition */}
            <section className="py-20 px-8 md:px-16 bg-white">
                <div className="max-w-7xl mx-auto">
                    <FadeIn direction="up">
                        <div className="text-center mb-16">
                            <h2 className="font-serif text-3xl md:text-4xl text-text-primary">Why Choose Us?</h2>
                            <div className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full"></div>
                        </div>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <FadeIn delay={100} direction="up">
                            <div className="text-center p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-16 h-16 bg-cyan-50 rounded-full flex items-center justify-center mx-auto mb-6 text-cyan-700">
                                    <Users size={32} />
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-3">Expert Trainers</h3>
                                <p className="text-text-secondary">Learn directly from verified industry practitioners and credentialed instructors.</p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={200} direction="up">
                            <div className="text-center p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-700">
                                    <Globe size={32} />
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-3">Global Perspective</h3>
                                <p className="text-text-secondary">Our curriculum is directly aligned with international certification bodies and standards.</p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={300} direction="up">
                            <div className="text-center p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-700">
                                    <BookOpen size={32} />
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-3">Flexible Learning</h3>
                                <p className="text-text-secondary">Choose between interactive onsite bootcamps or flexible online modalities.</p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Main Categories */}
            <section className="py-24 px-8 md:px-16 bg-surface-secondary">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-12">Our Core Services</h2>
                    </FadeIn>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {loading ? (
                            Array(2).fill(0).map((_, i) => (
                                <div key={i} className="animate-pulse bg-white h-64 rounded-2xl"></div>
                            ))
                        ) : (
                            mainServices.map((cat, idx) => (
                                <FadeIn key={cat.id} delay={idx * 150}>
                                    <Link href={`/services/${cat.slug}`} className="block group h-full">
                                        <div className="bg-white p-10 rounded-3xl shadow-sm border border-border h-full flex flex-col hover:border-accent transition-colors duration-300">
                                            <h3 className="font-serif text-3xl text-text-primary mb-4 group-hover:text-accent transition-colors">{cat.name}</h3>
                                            <p className="text-text-secondary text-lg mb-8 flex-grow">{cat.description}</p>
                                            <div className="flex items-center text-primary font-semibold uppercase tracking-wider text-sm mt-auto">
                                                Explore Service <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                            </div>
                                        </div>
                                    </Link>
                                </FadeIn>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Educational Partners Cloud */}
            <section className="py-24 px-8 md:px-16 bg-white border-t border-border">
                <div className="max-w-5xl mx-auto text-center">
                    <FadeIn>
                        <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-6">Our Certification Partners</h2>
                        <p className="text-text-secondary text-lg mb-16 mx-auto">
                            We collaborate with international giants to bring you the highest standard of technology and security certifications.
                        </p>
                    </FadeIn>

                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
                        {loading ? (
                            <div className="w-full text-center text-gray-400">Loading partners...</div>
                        ) : (
                            <>
                                {trainingPartners.map((partner, idx) => (
                                    <FadeIn key={partner.id} delay={idx * 100}>
                                        <Link href={`/services/${partner.slug}`} className="group relative block w-40 h-24 md:w-56 md:h-32 grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100 flex items-center justify-center rounded-xl hover:bg-surface">
                                            {/* Using a placeholder since we don't have actual SVG/PNGs. Replace with next/image in prod */}
                                            <div className="font-serif text-2xl font-bold text-gray-800">{partner.name}</div>
                                            <div className="absolute -bottom-6 opacity-0 group-hover:opacity-100 text-xs font-semibold text-accent transition-opacity">View Programs</div>
                                        </Link>
                                    </FadeIn>
                                ))}
                                {/* Coming Soon */}
                                <FadeIn delay={400}>
                                    <div className="relative w-40 h-24 md:w-56 md:h-32 flex items-center justify-center opacity-40 border border-dashed border-gray-300 rounded-xl">
                                        <div className="font-serif text-xl font-bold text-gray-500">ISC²</div>
                                        <span className="absolute -top-3 -right-3 bg-gray-200 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Coming Soon</span>
                                    </div>
                                </FadeIn>
                                <FadeIn delay={500}>
                                    <div className="relative w-40 h-24 md:w-56 md:h-32 flex items-center justify-center opacity-40 border border-dashed border-gray-300 rounded-xl">
                                        <div className="font-serif text-xl font-bold text-gray-500">ISACA</div>
                                        <span className="absolute -top-3 -right-3 bg-gray-200 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Coming Soon</span>
                                    </div>
                                </FadeIn>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
