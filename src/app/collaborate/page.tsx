'use client';

import React, { useState, useEffect } from 'react';
import Image from "next/image";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { Handshake, Globe, Calendar, Building2, ArrowRight, Send } from "lucide-react";
import { toast } from "sonner";
import FadeIn from "@/components/animations/FadeIn";

interface CollaborateSection {
    id: number;
    section_type: string;
    title: string;
    subtitle: string;
    content: string;
    image_url: string;
    is_published: boolean;
}

interface UniversityPartnership {
    id: number;
    university_name: string;
    country: string;
    logo_url: string;
    description: string;
    collaboration_type: string;
    start_year: number;
    end_year: number | null;
    projects_count: number;
    is_featured: boolean;
}

export default function CollaboratePage() {
    const [sections, setSections] = useState<CollaborateSection[]>([]);
    const [partnerships, setPartnerships] = useState<UniversityPartnership[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        organization: "",
        position: "",
        research_area: "",
        proposal_summary: "",
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [sectionsRes, partnershipsRes] = await Promise.all([
                    fetch(`/api/collaborate-page`),
                    fetch(`/api/university-partnerships`),
                ]);

                if (!sectionsRes.ok || !partnershipsRes.ok) {
                    console.error("API Error:", sectionsRes.status, partnershipsRes.status);
                    // Don't crash, just set empty data
                    setSections([]);
                    setPartnerships([]);
                    return;
                }

                const sectionsData = await sectionsRes.json();
                const partnershipsData = await partnershipsRes.json();

                setSections(sectionsData.data || []);
                setPartnerships(partnershipsData.data || []);
            } catch (error) {
                console.error("Failed to fetch data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const res = await fetch(
                `/api/collaboration-request`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                }
            );

            if (!res.ok) throw new Error("Failed to submit");

            toast.success("Request submitted successfully! We will contact you soon.");
            setIsModalOpen(false);
            setFormData({
                name: "",
                email: "",
                organization: "",
                position: "",
                research_area: "",
                proposal_summary: "",
            });
        } catch (error) {
            toast.error("Failed to submit request. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const getSection = (type: string) => sections.find(s => s.section_type === type);
    const heroSection = getSection('hero');
    const introSection = getSection('introduction');
    const offeringsSection = getSection('offerings');

    const featuredPartnerships = partnerships.filter(p => p.is_featured);
    const otherPartnerships = partnerships.filter(p => !p.is_featured);

    if (loading) {
        return (
            <main className="py-16 px-16">
                <div className="mx-auto animate-pulse">
                    <div className="h-12 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-8"></div>
                    <div className="grid grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => <div key={i} className="h-48 bg-gray-200 rounded"></div>)}
                    </div>
                </div>
            </main>
        );
    }

    return (
        <>
            <main className="py-16 px-16">
                <div className="mx-auto">
                    {/* Hero Section */}
                    {heroSection && (
                        <FadeIn>
                            <section className="mb-20 text-center">
                                <h1 className="font-serif text-5xl md:text-6xl mb-6">{heroSection.title}</h1>
                                <p className="text-xl text-gray-600 mb-8 mx-auto">{heroSection.subtitle}</p>
                                <div
                                    className="prose prose-lg max-w-4xl mx-auto text-gray-600"
                                    dangerouslySetInnerHTML={{ __html: heroSection.content }}
                                />
                            </section>
                        </FadeIn>
                    )}

                    {/* Featured Partnerships */}
                    {featuredPartnerships.length > 0 && (
                        <section className="mb-20">
                            <h2 className="font-serif text-3xl mb-8 text-center">Our Global Partners</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {featuredPartnerships.map((partner, index) => (
                                    <FadeIn key={partner.id} delay={index * 100} direction="up">
                                        <div
                                            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-100"
                                        >
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="relative w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center overflow-hidden">
                                                    {partner.logo_url ? (
                                                        <Image
                                                            src={partner.logo_url.startsWith('/uploads/')
                                                                ? `/api${partner.logo_url}`
                                                                : partner.logo_url}
                                                            alt={partner.university_name}
                                                            fill
                                                            className="object-contain p-2"
                                                        />
                                                    ) : (
                                                        <Building2 className="w-8 h-8" />
                                                    )}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-lg">{partner.university_name}</h3>
                                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                                        <Globe size={14} />
                                                        {partner.country}
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-gray-600 text-sm mb-4">{partner.description}</p>
                                            <div className="flex flex-wrap gap-2 text-xs">
                                                <span className="px-2 py-1 bg-accent/10 rounded">
                                                    {partner.collaboration_type}
                                                </span>
                                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded flex items-center gap-1">
                                                    <Calendar size={12} />
                                                    Since {partner.start_year}
                                                </span>
                                                {partner.projects_count > 0 && (
                                                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                                                        {partner.projects_count} Projects
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Introduction Section */}
                    {introSection && (
                        <section className="mb-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-12">
                            <div className="max-w-4xl mx-auto">
                                <h2 className="font-serif text-3xl mb-4">{introSection.title}</h2>
                                <p className="text-lg text-gray-600 mb-6">{introSection.subtitle}</p>
                                <div
                                    className="prose prose-lg max-w-none"
                                    dangerouslySetInnerHTML={{ __html: introSection.content }}
                                />
                            </div>
                        </section>
                    )}

                    {/* Other Partnerships Grid */}
                    {/* {otherPartnerships.length > 0 && (
                        <section className="mb-20">
                            <h2 className="font-serif text-2xl mb-6">More Partnerships</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {otherPartnerships.map(partner => (
                                    <div
                                        key={partner.id}
                                        className="bg-white rounded-lg p-4 border border-gray-200 hover:border-accent/50 transition-colors"
                                    >
                                        <h3 className="font-medium text-sm mb-1">{partner.university_name}</h3>
                                        <p className="text-xs text-gray-500">{partner.country}</p>
                                        <span className="text-xs">{partner.collaboration_type}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )} */}

                    {/* Offerings/Research Areas */}
                    {/* {offeringsSection && (
                        <section className="mb-20">
                            <h2 className="font-serif text-3xl mb-4 text-center">{offeringsSection.title}</h2>
                            <p className="text-lg text-gray-600 text-center mb-8">{offeringsSection.subtitle}</p>
                            <div
                                className="prose prose-lg max-w-4xl mx-auto"
                                dangerouslySetInnerHTML={{ __html: offeringsSection.content }}
                            />
                        </section>
                    )} */}

                    {/* University Partnerships */}
                    {otherPartnerships.length > 0 && (
                        <section className="mb-20">
                            <h2 className="font-serif text-3xl mb-12 text-center">
                                Our University Partners
                            </h2>

                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
                                {otherPartnerships.map((partner) => (
                                    <FadeIn key={partner.id}>
                                        <div className="
                                            group
                                            flex flex-col items-center justify-center
                                            rounded-xl border border-border
                                            bg-white p-6
                                            transition-all duration-300
                                            hover:shadow-md hover:-translate-y-1
                                        ">
                                            {/* Logo */}
                                            <div className="relative h-16 w-full mb-4">
                                                {partner.logo_url ? (
                                                    <Image
                                                        src={partner.logo_url.startsWith('/uploads/')
                                                            ? `/api${partner.logo_url}`
                                                            : partner.logo_url}
                                                        alt={partner.university_name}
                                                        fill
                                                        className="object-contain"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded">
                                                        <Building2 size={32} className="text-gray-400" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Name */}
                                            <p className="text-sm font-medium text-center text-text-primary group-hover:text-accent transition-colors">
                                                {partner.university_name}
                                            </p>
                                            {partner.country && (
                                                <p className="text-xs text-gray-500 text-center mt-1">
                                                    {partner.country}
                                                </p>
                                            )}
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>

            {/* Floating Join Button */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-8 right-8 bg-[#1C4D8D] text-white px-6 py-4 rounded-full shadow-2xl hover:bg-accent/90 transition-all hover:scale-105 flex items-center gap-3 z-50 font-medium"
            >
                <Handshake size={24} />
                Join Collaboration
                <ArrowRight size={20} />
            </button>

            {/* Join Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Request Collaboration"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <p className="text-sm text-gray-500 mb-4">
                        Fill out this form to express your interest in collaborating with our research center.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Full Name *</label>
                            <input
                                required
                                type="text"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-accent"
                                placeholder="Dr. John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email *</label>
                            <input
                                required
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-accent"
                                placeholder="john@university.edu"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Organization</label>
                            <input
                                type="text"
                                value={formData.organization}
                                onChange={e => setFormData({ ...formData, organization: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-accent"
                                placeholder="MIT, Stanford, etc."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Position</label>
                            <input
                                type="text"
                                value={formData.position}
                                onChange={e => setFormData({ ...formData, position: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-accent"
                                placeholder="Professor, Researcher, etc."
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Research Area of Interest</label>
                        <input
                            type="text"
                            value={formData.research_area}
                            onChange={e => setFormData({ ...formData, research_area: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-accent"
                            placeholder="AI Security, Cryptography, etc."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Proposal Summary</label>
                        <textarea
                            rows={4}
                            value={formData.proposal_summary}
                            onChange={e => setFormData({ ...formData, proposal_summary: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:border-accent"
                            placeholder="Briefly describe your collaboration proposal or research interests..."
                        />
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant="solid" type="submit" disabled={submitting}>
                            {submitting ? "Submitting..." : "Submit Request"}
                            <Send size={16} className="ml-2" />
                        </Button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
