"use client";

import { useState, useEffect } from "react";
import FadeIn from "@/components/animations/FadeIn";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Linkedin } from "lucide-react";

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
    show_experts: boolean;
}

interface Service {
    id: number;
    title: string;
    slug: string;
    description: string;
    difficulty: string;
    category_slug: string;
}

interface ServiceExpert {
    id: number;
    name: string;
    role: string;
    image_url: string;
    linkedin_url: string;
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const [category, setCategory] = useState<Category | null>(null);
    const [services, setServices] = useState<Service[]>([]);
    const [experts, setExperts] = useState<ServiceExpert[]>([]);
    const [loading, setLoading] = useState(true);
    const [actualSlug, setActualSlug] = useState<string>("");

    useEffect(() => {
        const load = async () => {
            const awaitedParams = await params;
            setActualSlug(awaitedParams.slug);

            try {
                const res = await fetch(`/api/categories/${awaitedParams.slug}`);
                const json = await res.json();
                if (json.success) {
                    setCategory(json.data.category);
                    setServices(json.data.services);
                    setExperts(json.data.experts || []);
                }
            } catch (error) {
                console.error("Failed to fetch categorized services:", error);
            } finally {
                setLoading(false);
            }
        };
        load();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [params]);

    const getDifficultyColor = (diff: string) => {
        switch (diff?.toLowerCase()) {
            case 'beginner': return 'bg-green-100 text-green-800';
            case 'intermediate': return 'bg-blue-100 text-blue-800';
            case 'advanced': return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return (
            <main className="py-24 px-8 md:px-16 min-h-[60vh]">
                <div className="max-w-7xl mx-auto animate-pulse">
                    <div className="h-10 bg-gray-200 rounded w-1/3 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-2/3 mb-12"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => <div key={i} className="h-64 bg-gray-100 rounded-2xl"></div>)}
                    </div>
                </div>
            </main>
        );
    }

    if (!category) {
        return (
            <main className="py-24 px-8 text-center min-h-[60vh] flex flex-col items-center justify-center">
                <h1 className="text-3xl font-serif mb-4">Category Not Found</h1>
                <Link href="/services" className="text-accent hover:underline">Return to Services</Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen pb-24">
            {/* Header */}
            <section className="bg-surface py-20 px-8 md:px-16 border-b border-border">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <Link href="/services" className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-accent transition-colors mb-8">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Services
                        </Link>
                        <h1 className="font-serif text-4xl md:text-5xl text-text-primary mb-6">
                            {category.name} Programs
                        </h1>
                        <p className="text-xl text-text-secondary leading-relaxed">
                            {category.description}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* List */}
            <section className="py-16 px-8 md:px-16">
                <div className="max-w-7xl mx-auto">
                    {services.length === 0 ? (
                        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                            <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-xl font-serif text-gray-600">No programs available yet.</h3>
                            <p className="text-gray-500 mt-2">Check back later for new offerings.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service, idx) => (
                                <FadeIn key={service.id} delay={idx * 100} direction="up">
                                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col overflow-hidden group p-8">
                                        <div className="mb-6 flex justify-between items-start">
                                            <span className="text-xs font-bold tracking-wider uppercase text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">
                                                {category.name}
                                            </span>
                                            {service.difficulty && (
                                                <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-md ${getDifficultyColor(service.difficulty)}`}>
                                                    {service.difficulty}
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="font-serif text-2xl text-text-primary mb-4 leading-tight group-hover:text-accent transition-colors">
                                            {service.title}
                                        </h3>

                                        <p className="text-text-secondary text-sm leading-relaxed flex-grow mb-8">
                                            {service.description}
                                        </p>

                                        <Link
                                            href={`/services/${actualSlug}/${service.slug}`}
                                            className="inline-flex items-center justify-center w-full py-3 bg-surface hover:bg-accent hover:text-primary! text-text-primary text-sm font-semibold rounded-lg transition-colors border border-border hover:border-accent"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Meet Our Experts Section */}
            {category.show_experts && experts.length > 0 && (
                <section className="py-20 px-8 md:px-16 bg-surface mt-10 border-t border-border">
                    <div className="max-w-7xl mx-auto">
                        <FadeIn>
                            <div className="text-center mb-16">
                                <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-4">Meet Our Experts</h2>
                                <p className="text-text-secondary max-w-2xl mx-auto">
                                    Learn directly from industry professionals and experienced practitioners who bring real-world knowledge to our {category.name} programs.
                                </p>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {experts.map((expert, idx) => (
                                <FadeIn key={expert.id} delay={idx * 150} direction="up">
                                    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center group hover:shadow-xl transition-all duration-300">
                                        <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 relative ring-4 ring-cyan-50 group-hover:ring-cyan-100 transition-all duration-300">
                                            {expert.image_url ? (
                                                <Image
                                                    src={expert.image_url}
                                                    alt={expert.name}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300">
                                                    <span className="text-3xl font-serif">{expert.name.charAt(0)}</span>
                                                </div>
                                            )}
                                        </div>

                                        <h3 className="text-lg font-serif font-bold text-text-primary mb-1 group-hover:text-accent transition-colors">
                                            {expert.name}
                                        </h3>
                                        <p className="text-sm font-medium text-cyan-700 mb-4 bg-cyan-50 py-1 px-3 rounded-full inline-block">
                                            {expert.role}
                                        </p>

                                        {expert.linkedin_url && (
                                            <a
                                                href={expert.linkedin_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                            >
                                                <Linkedin className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
