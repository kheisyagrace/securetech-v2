'use client';

import React, { useState, useEffect } from 'react';
import Image from "next/image";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { Handshake, Globe, Calendar, Building2, ArrowRight, Send, Landmark, Briefcase } from "lucide-react";
import { toast } from "sonner";
import FadeIn from "@/components/animations/FadeIn";
import { partners as fallbackIndustry, governments as fallbackGov } from "@/lib/mockData";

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
    country: string | null;
    logo_url: string;
    description: string | null;
    collaboration_type: string;
    start_year: number;
    end_year: number | null;
    projects_count: number;
    is_featured: boolean;
}

interface Partner {
    id: number;
    name: string;
    partner_type?: string;
    logo_url?: string;
    logo?: string;
    website_url?: string;
    is_active?: boolean;
}

function PartnerLogo({
    logoUrl,
    universityName,
    variant = "grid",
}: {
    logoUrl?: string | null;
    universityName: string;
    variant?: "featured" | "grid";
}) {
    const [imgError, setImgError] = useState(false);

    if (!logoUrl || imgError) {
        if (variant === "featured") {
            return <Building2 className="w-8 h-8 text-accent" />;
        }
        return (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded">
                <Building2 size={32} className="text-gray-400" />
            </div>
        );
    }

    const src = logoUrl.startsWith('/uploads/') ? `/api${logoUrl}` : logoUrl;

    return (
        <Image
            src={src}
            alt={universityName}
            fill
            className={variant === "featured" ? "object-contain p-2" : "object-contain"}
            onError={() => setImgError(true)}
        />
    );
}

function GeneralPartnerLogo({
    partner,
    fallbackIcon: FallbackIcon
}: {
    partner: Partner;
    fallbackIcon: React.ElementType;
}) {
    const [imgError, setImgError] = useState(false);
    const rawLogo = partner.logo_url || partner.logo;

    if (!rawLogo || imgError) {
        return <FallbackIcon size={24} className="text-gray-400" />;
    }

    const src = rawLogo.startsWith('/uploads/') ? `/api${rawLogo}` : rawLogo;

    return (
        <Image
            src={src}
            alt={partner.name}
            fill
            className="object-contain p-2 group-hover:grayscale-0 transition-all duration-300"
            onError={() => setImgError(true)}
        />
    );
}

export default function CollaboratePage() {
    const [sections, setSections] = useState<CollaborateSection[]>([]);
    const [partnerships, setPartnerships] = useState<UniversityPartnership[]>([]);
    const [govPartners, setGovPartners] = useState<Partner[]>([]);
    const [industryPartners, setIndustryPartners] = useState<Partner[]>([]);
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
                const [sectionsRes, partnershipsRes, govRes, indRes] = await Promise.all([
                    fetch(`/api/collaborate-page`),
                    fetch(`/api/university-partnerships`),
                    fetch(`/api/partners?type=government`),
                    fetch(`/api/partners?type=industry`),
                ]);

                if (sectionsRes.ok) {
                    const sectionsData = await sectionsRes.json();
                    setSections(sectionsData.data || []);
                }

                if (partnershipsRes.ok) {
                    const partnershipsData = await partnershipsRes.json();
                    setPartnerships(partnershipsData.data || []);
                }

                if (govRes.ok) {
                    const govData = await govRes.json();
                    if (govData.data && govData.data.length > 0) {
                        setGovPartners(govData.data);
                    } else {
                        setGovPartners(fallbackGov as Partner[]);
                    }
                } else {
                    setGovPartners(fallbackGov as Partner[]);
                }

                if (indRes.ok) {
                    const indData = await indRes.json();
                    if (indData.data && indData.data.length > 0) {
                        setIndustryPartners(indData.data);
                    } else {
                        setIndustryPartners(fallbackIndustry as Partner[]);
                    }
                } else {
                    setIndustryPartners(fallbackIndustry as Partner[]);
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
                setGovPartners(fallbackGov as Partner[]);
                setIndustryPartners(fallbackIndustry as Partner[]);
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

    const isHeroVisible = heroSection && (heroSection.is_published === undefined || Boolean(heroSection.is_published));
    const isIntroVisible = introSection && (introSection.is_published === undefined || Boolean(introSection.is_published));

    const featuredPartnerships = partnerships.filter(p => Boolean(p.is_featured));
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
                    {isHeroVisible && (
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

                    {/* 1. Why Collaborate (Introduction Section) */}
                    {isIntroVisible && (
                        <FadeIn>
                            <section className="mb-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-12">
                                <div className="max-w-4xl mx-auto">
                                    <h2 className="font-serif text-3xl mb-4">{introSection.title}</h2>
                                    <p className="text-lg text-gray-600 mb-6">{introSection.subtitle}</p>
                                    <div
                                        className="prose prose-lg max-w-none text-gray-600"
                                        dangerouslySetInnerHTML={{ __html: introSection.content }}
                                    />
                                </div>
                            </section>
                        </FadeIn>
                    )}

                    {/* 2. Government Partners */}
                    {govPartners && govPartners.length > 0 && (
                        <FadeIn>
                            <section className="mb-20">
                                <h2 className="font-serif text-3xl mb-12 text-center">
                                    Our Government Partners
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
                                    {govPartners.map((government) => (
                                        <div
                                            key={government.id}
                                            className="
                                                group
                                                flex flex-col items-center justify-center
                                                rounded-xl border border-border
                                                bg-white p-6
                                                transition-all duration-300
                                                hover:shadow-md hover:-translate-y-1
                                            "
                                        >
                                            {/* Logo */}
                                            <div className="relative h-16 w-full mb-4 bg-black/5 rounded-lg flex items-center justify-center">
                                                <GeneralPartnerLogo
                                                    partner={government}
                                                    fallbackIcon={Landmark}
                                                />
                                            </div>

                                            {/* Name */}
                                            <p className="text-sm font-medium text-center text-text-primary group-hover:text-accent transition-colors">
                                                {government.name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </FadeIn>
                    )}

                    {/* 3. Industry Partners */}
                    {industryPartners && industryPartners.length > 0 && (
                        <FadeIn>
                            <section className="mb-20">
                                <h2 className="font-serif text-3xl mb-12 text-center">
                                    Our Industry Partners
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
                                    {industryPartners.map((partner) => (
                                        <div
                                            key={partner.id}
                                            className="
                                                group
                                                flex flex-col items-center justify-center
                                                rounded-xl border border-border
                                                bg-white p-6
                                                transition-all duration-300
                                                hover:shadow-md hover:-translate-y-1
                                            "
                                        >
                                            {/* Logo */}
                                            <div className="relative h-16 w-full mb-4 bg-black/5 rounded-lg flex items-center justify-center">
                                                <GeneralPartnerLogo
                                                    partner={partner}
                                                    fallbackIcon={Briefcase}
                                                />
                                            </div>

                                            {/* Name */}
                                            <p className="text-sm font-medium text-center text-text-primary group-hover:text-accent transition-colors">
                                                {partner.name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </FadeIn>
                    )}

                    {/* 4. Academic Partners (University Partnerships) */}
                    {(featuredPartnerships.length > 0 || otherPartnerships.length > 0) && (
                        <section className="mb-20">
                            <h2 className="font-serif text-3xl mb-12 text-center">
                                Our Academic Partners
                            </h2>

                            {/* Global / Featured Academic Partners */}
                            {featuredPartnerships.length > 0 && (
                                <div className="mb-12">
                                    <h3 className="font-serif text-xl mb-6 text-center text-gray-600">Global Partners</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                                        {featuredPartnerships.map((partner, index) => (
                                            <FadeIn key={partner.id} delay={index * 100} direction="up">
                                                <div
                                                    className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-100"
                                                >
                                                    <div className="flex items-center gap-4 mb-4">
                                                        <div className="relative w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center overflow-hidden">
                                                            <PartnerLogo
                                                                logoUrl={partner.logo_url}
                                                                universityName={partner.university_name}
                                                                variant="featured"
                                                            />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-semibold text-lg">{partner.university_name}</h3>
                                                            {partner.country && partner.country !== "null" && (
                                                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                                                    <Globe size={14} />
                                                                    {partner.country}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    {partner.description && partner.description !== "null" && (
                                                        <p className="text-gray-600 text-sm mb-4">{partner.description}</p>
                                                    )}
                                                    <div className="flex flex-wrap gap-2 text-xs">
                                                        {partner.collaboration_type && (
                                                            <span className="px-2 py-1 bg-accent/10 rounded">
                                                                {partner.collaboration_type}
                                                            </span>
                                                        )}
                                                        {partner.start_year && (
                                                            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded flex items-center gap-1">
                                                                <Calendar size={12} />
                                                                Since {partner.start_year}
                                                            </span>
                                                        )}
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
                                </div>
                            )}

                            {/* University Network */}
                            {otherPartnerships.length > 0 && (
                                <div>
                                    {featuredPartnerships.length > 0 && (
                                        <h3 className="font-serif text-xl mb-6 text-center text-gray-600">University Network</h3>
                                    )}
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
                                                        <PartnerLogo
                                                            logoUrl={partner.logo_url}
                                                            universityName={partner.university_name}
                                                            variant="grid"
                                                        />
                                                    </div>

                                                    {/* Name */}
                                                    <p className="text-sm font-medium text-center text-text-primary group-hover:text-accent transition-colors">
                                                        {partner.university_name}
                                                    </p>
                                                    {partner.country && partner.country !== "null" && (
                                                        <p className="text-xs text-gray-500 text-center mt-1">
                                                            {partner.country}
                                                        </p>
                                                    )}
                                                </div>
                                            </FadeIn>
                                        ))}
                                    </div>
                                </div>
                            )}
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
                title="Join Our Research Network"
            >
                <div className="p-6">
                    <h2 className="font-serif text-2xl mb-4">Join Our Research Network</h2>
                    <p className="text-gray-600 text-sm mb-6">
                        Submit a collaboration proposal to partner with our research center.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Name *</label>
                                <input
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full border p-2 rounded text-sm"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email *</label>
                                <input
                                    required
                                    type="email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full border p-2 rounded text-sm"
                                    placeholder="email@example.com"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Organization *</label>
                                <input
                                    required
                                    value={formData.organization}
                                    onChange={e => setFormData({ ...formData, organization: e.target.value })}
                                    className="w-full border p-2 rounded text-sm"
                                    placeholder="University / Company"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Position</label>
                                <input
                                    value={formData.position}
                                    onChange={e => setFormData({ ...formData, position: e.target.value })}
                                    className="w-full border p-2 rounded text-sm"
                                    placeholder="e.g. Professor, Lead Researcher"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Research Area *</label>
                            <input
                                required
                                value={formData.research_area}
                                onChange={e => setFormData({ ...formData, research_area: e.target.value })}
                                className="w-full border p-2 rounded text-sm"
                                placeholder="e.g. Cybersecurity, AI, Quantum Computing"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Proposal Summary *</label>
                            <textarea
                                required
                                value={formData.proposal_summary}
                                onChange={e => setFormData({ ...formData, proposal_summary: e.target.value })}
                                className="w-full border p-2 rounded text-sm h-28"
                                placeholder="Describe your proposed collaboration or research initiative..."
                            />
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="solid"
                                disabled={submitting}
                            >
                                <Send size={16} className="mr-2" />
                                {submitting ? "Submitting..." : "Submit Proposal"}
                            </Button>
                        </div>
                    </form>
                </div>
            </Modal>
        </>
    );
}
