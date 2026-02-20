"use client";

import { useState, useEffect } from "react";
import FadeIn from "@/components/animations/FadeIn";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Calendar, Clock, HelpCircle, Mail, MessageCircle } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import Button from "@/components/ui/Button";

interface TrainingDetail {
    id: number;
    title: string;
    description: string;
    overview: string;
    difficulty: string;
    curriculum: string[];
    price_sgu: number;
    price_public: number;
    schedule_date: string;
    exam_date: string;
    registration_deadline: string;
    whatsapp_contact: string;
    email_contact: string;
    category_name: string;
}

export default function TrainingDetailClient({ categorySlug, serviceSlug }: { categorySlug: string, serviceSlug: string }) {
    const [data, setData] = useState<TrainingDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const res = await fetch(`/api/services/${serviceSlug}`);
                const json = await res.json();
                if (json.success && json.data) {
                    setData(json.data);
                }
            } catch (error) {
                console.error("Failed to fetch training detail:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [serviceSlug]);

    const formatCurrency = (amount: number | null | undefined) => {
        if (!amount) return "TBA";
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
    };

    if (loading) {
        return (
            <main className="py-24 px-8 md:px-16 min-h-screen">
                <div className="max-w-4xl mx-auto animate-pulse space-y-8">
                    <div className="h-6 bg-gray-200 rounded w-32"></div>
                    <div className="h-16 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-32 bg-gray-100 rounded-xl"></div>
                    <div className="grid grid-cols-3 gap-6">
                        <div className="h-40 bg-gray-100 rounded-xl col-span-2"></div>
                        <div className="h-64 bg-gray-100 rounded-xl"></div>
                    </div>
                </div>
            </main>
        );
    }

    if (!data) {
        return (
            <main className="py-24 px-8 text-center min-h-[60vh] flex flex-col items-center justify-center">
                <h1 className="text-3xl font-serif mb-4">Training Not Found</h1>
                <Link href={`/services/${categorySlug}`} className="text-accent hover:underline">Return to {categorySlug}</Link>
            </main>
        );
    }

    return (
        <main className="bg-surface min-h-screen pb-24">
            {/* Header Section */}
            <section className="bg-white border-b border-border py-16 px-8 md:px-16">
                <div className="max-w-6xl mx-auto">
                    <FadeIn>
                        <Link href={`/services/${categorySlug}`} className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-accent transition-colors mb-6">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to {data.category_name} Programs
                        </Link>

                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <span className="text-xs font-bold tracking-wider uppercase text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">
                                {data.category_name}
                            </span>
                            {data.difficulty && (
                                <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-md ${data.difficulty.toLowerCase() === 'beginner' ? 'bg-green-100 text-green-800' :
                                    data.difficulty.toLowerCase() === 'intermediate' ? 'bg-blue-100 text-blue-800' :
                                        'bg-purple-100 text-purple-800'
                                    }`}>
                                    {data.difficulty}
                                </span>
                            )}
                        </div>

                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-primary leading-tight mb-6">
                            {data.title}
                        </h1>
                        <p className="text-xl text-text-secondary leading-relaxed max-w-4xl">
                            {data.description}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Main Content & Sidebar */}
            <section className="px-8 md:px-16 py-12">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Left Column (Overview & Curriculum) */}
                    <div className="lg:col-span-2 space-y-12">
                        <FadeIn delay={100} direction="up">
                            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-sm">
                                <h2 className="font-serif text-2xl font-bold text-text-primary mb-6">Program Overview</h2>
                                <div className="prose prose-lg text-text-secondary max-w-none">
                                    {data.overview ? (
                                        <p className="whitespace-pre-line">{data.overview}</p>
                                    ) : (
                                        <p className="italic text-gray-400">Detailed overview coming soon.</p>
                                    )}
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={200} direction="up">
                            <div className="bg-white p-8 md:p-10 rounded-2xl border border-gray-100 shadow-sm">
                                <h2 className="font-serif text-2xl font-bold text-text-primary mb-6">What You Will Learn</h2>
                                {data.curriculum && data.curriculum.length > 0 ? (
                                    <Accordion type="multiple" className="w-full">
                                        {data.curriculum.map((item, idx) => (
                                            <AccordionItem key={idx} value={`item-${idx}`} className="border-b-gray-100">
                                                <AccordionTrigger className="text-left font-medium text-text-primary hover:text-accent">
                                                    Module {idx + 1}: {item.split(':')[0] || `Section ${idx + 1}`}
                                                </AccordionTrigger>
                                                <AccordionContent className="text-text-secondary text-base pt-2 pb-4">
                                                    {item.includes(':') ? item.substring(item.indexOf(':') + 1).trim() : item}
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                ) : (
                                    <p className="italic text-gray-400">Curriculum details not available yet.</p>
                                )}
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right Column (Sidebar: Pricing, Schedule, CTA) */}
                    <div className="space-y-6">
                        {/* Pricing Card */}
                        <FadeIn delay={150} direction="left">
                            <div className="bg-white p-8 rounded-2xl border border-accent/20 shadow-md relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full -z-10"></div>
                                <h3 className="font-serif text-xl font-bold text-text-primary mb-6">Investment</h3>

                                <div className="space-y-6 mb-8">
                                    <div className="pb-4 border-b border-gray-100">
                                        <div className="text-sm font-medium text-text-secondary mb-1">SGU Academician</div>
                                        <div className="text-2xl font-bold text-primary">{formatCurrency(data.price_sgu)}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-text-secondary mb-1">Public / Non-Academician</div>
                                        <div className="text-2xl font-bold text-text-primary">{formatCurrency(data.price_public)}</div>
                                    </div>
                                </div>

                                <Button className="w-full py-4 text-base font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all hover:text-primary!">
                                    Register Now
                                </Button>
                            </div>
                        </FadeIn>

                        {/* Schedule Card */}
                        <FadeIn delay={250} direction="left">
                            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                                <h3 className="font-serif text-xl font-bold text-text-primary mb-6">Important Dates</h3>

                                <ul className="space-y-5">
                                    <li className="flex gap-4">
                                        <Calendar className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-sm font-medium text-text-primary">Training Schedule</div>
                                            <div className="text-sm text-text-secondary mt-1">{data.schedule_date || "To Be Announced"}</div>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-sm font-medium text-text-primary">Exam Date</div>
                                            <div className="text-sm text-text-secondary mt-1">{data.exam_date || "To Be Announced"}</div>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-sm font-medium text-text-primary">Registration Deadline</div>
                                            <div className="text-sm text-red-600 font-semibold mt-1">{data.registration_deadline || "To Be Announced"}</div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </FadeIn>

                        {/* Support Card */}
                        <FadeIn delay={350} direction="left">
                            <div className="bg-surface-secondary p-8 rounded-2xl border border-gray-200">
                                <div className="flex items-center gap-3 mb-4">
                                    <HelpCircle className="w-6 h-6 text-text-primary" />
                                    <h3 className="font-serif text-lg font-bold text-text-primary">Need Help?</h3>
                                </div>
                                <p className="text-sm text-text-secondary mb-6">
                                    Have questions about this program? Contact our support team for immediate assistance.
                                </p>
                                <div className="space-y-3">
                                    {data.whatsapp_contact && (
                                        <a href={`https://wa.me/${data.whatsapp_contact.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-lg transition-colors">
                                            <MessageCircle className="w-4 h-4" /> WhatsApp Support
                                        </a>
                                    )}
                                    {data.email_contact && (
                                        <a href={`mailto:${data.email_contact}`} className="flex items-center justify-center gap-2 w-full py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-text-primary text-sm font-semibold rounded-lg transition-colors">
                                            <Mail className="w-4 h-4" /> Email Us
                                        </a>
                                    )}
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                </div>
            </section>
        </main>
    );
}
