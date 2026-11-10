import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { researchAreas } from "@/lib/mockData";
import { getIcon } from "@/lib/iconMap";
import RichContent from "@/components/research/RichContent";
import Timeline from "@/components/research/Timeline";
import CyberDeceptionRedesign from "@/components/research/CyberDeceptionRedesign";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface ResearchPageProps {
    params: Promise<{
        slug: string;
    }>;
}

// Generate static params for all research areas
export async function generateStaticParams() {
    return researchAreas.map((area) => ({
        slug: area.slug,
    }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ResearchPageProps) {
    const { slug } = await params;
    const area = researchAreas.find((a) => a.slug === slug);

    if (!area) {
        return {
            title: "Research Area Not Found",
        };
    }

    if (slug === 'cyber-deception') {
        return {
            title: "Cyber Deception & Honeynet Research | SecureTech SGU",
            description: "From honeypot deployment to intelligent threat intelligence. We study adversary activity through distributed deception environments, behavioral analytics and collaborative intelligence engineering.",
        };
    }

    return {
        title: `${area.title} | SecureTech Research`,
        description: area.overview,
    };
}

export default async function ResearchAreaPage({ params }: ResearchPageProps) {
    const { slug } = await params;
    const area = researchAreas.find((a) => a.slug === slug);

    if (!area) {
        notFound();
    }

    // Get other research areas (all except current)
    const otherAreas = researchAreas.filter((a) => a.slug !== slug);

    if (slug === 'cyber-deception') {
        return (
            <main className="min-h-screen">
                {/* Back Navigation */}
                <section className="py-6 px-6 border-b border-border bg-white">
                    <div className="max-w-[1160px] mx-auto">
                        <Link
                            href="/#research"
                            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition"
                        >
                            <ArrowLeft size={16} />
                            Back to Research Areas
                        </Link>
                    </div>
                </section>

                {/* Redesigned Cyber Deception Content */}
                <CyberDeceptionRedesign />

                {/* Other Research Areas */}
                {otherAreas.length > 0 && (
                    <section className="py-16 px-6 bg-surface border-t border-border">
                        <div className="max-w-[1160px] mx-auto">
                            <h2 className="font-serif text-3xl font-semibold text-gray-900 mb-8">
                                Other Research Areas
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {otherAreas.map((otherArea) => (
                                    <Link
                                        key={otherArea.slug}
                                        href={`/research/${otherArea.slug}`}
                                    >
                                        <Card className="p-6 hover:shadow-md transition h-full">
                                            <h3 className="font-serif text-xl font-semibold mb-3">
                                                {otherArea.title}
                                            </h3>
                                            <p className="text-text-secondary text-sm mb-4">
                                                {otherArea.shortDescription}
                                            </p>
                                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900">
                                                Learn more <ArrowRight size={16} />
                                            </span>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </main>
        );
    }


    return (
        <main className="min-h-screen">
            {/* Back Navigation */}
            <section className="py-6 px-6 border-b border-border">
                <div className="max-w-5xl mx-auto">
                    <Link
                        href="/#research"
                        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition"
                    >
                        <ArrowLeft size={16} />
                        Back to Research Areas
                    </Link>
                </div>
            </section>

            {/* Hero Section */}
            <section className="relative py-16 px-6 bg-slate-50 overflow-hidden">
                {/* Dot Pattern Background */}
                <div
                    className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                    }}
                ></div>

                <div className="max-w-5xl mx-auto relative z-10">
                    {area.slug === 'ipv6' && (
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-cyan-600/10 border border-cyan-500/20 text-cyan-700 text-sm font-semibold mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-cyan-600 mr-2 animate-pulse"></span>
                            Tangerang, January 2026
                        </div>
                    )}
                    <h1 className="font-serif text-4xl md:text-5xl font-semibold text-gray-900 mb-6">
                        {area.title}
                    </h1>
                    <p className="text-xl text-gray-700 leading-relaxed mb-8">
                        {area.overview}
                    </p>
                    <div className="h-px w-24 bg-gray-300" />
                </div>
            </section>

            {/* Stats Section - Only for IPv6 */}
            {area.stats && (
                <section className="py-12 px-6 bg-white -mt-8 relative z-20">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {area.stats.map((stat, i) => {
                                const Icon = getIcon(stat.icon);
                                return (
                                    <Card key={i} className="p-6 text-center hover:shadow-2xl transition-shadow duration-300 border-slate-100">
                                        <div className="inline-flex p-3 rounded-full bg-blue-50 text-blue-600 mb-4">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-4xl font-bold text-slate-900 mb-1">{stat.value}</h3>
                                        <p className="text-slate-600 font-medium">{stat.label}</p>
                                        {stat.description && (
                                            <p className="text-xs text-slate-400 mt-2">{stat.description}</p>
                                        )}
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Hero Image */}
            <section className="px-6 py-12 bg-[#eaf2f8]">
                <div className="max-w-5xl mx-auto">
                    <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-black/5 bg-[#6e9bc5] p-8">
                        <div className="w-full rounded-xl overflow-hidden">
                            <Image
                                src={area.image}
                                alt={area.title}
                                width={0}
                                height={0}
                                sizes="100vw"
                                className="w-full h-auto"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Collaboration Section - Only for IPv6 */}
            {area.collaboration && (
                <section className="py-20 px-6 bg-slate-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row items-center gap-12">
                            <div className="lg:w-1/2">
                                <h2 className="text-sm font-bold text-cyan-700 tracking-wide uppercase mb-2">
                                    Background
                                </h2>
                                <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
                                    Industry & Academic Synergy
                                </h3>
                                <p className="text-slate-600 mb-6 leading-relaxed">
                                    {area.collaboration.background}
                                </p>
                                <ul className="space-y-4">
                                    {area.collaboration.bulletPoints.map((point, i) => {
                                        const CheckIcon = getIcon('check');
                                        return (
                                            <li key={i} className="flex items-start">
                                                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-cyan-600/20 flex items-center justify-center mt-1">
                                                    <CheckIcon className="w-4 h-4 text-cyan-700" />
                                                </div>
                                                <span className="ml-3 text-slate-700">{point}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                            <div className="lg:w-1/2">
                                <Card className="overflow-hidden border-slate-100 shadow-xl">
                                    <div className="p-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>
                                    <div className="p-8">
                                        <h4 className="text-xl font-bold text-slate-800 mb-4">
                                            Collaboration Benefits
                                        </h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="h-8 w-8 bg-cyan-600 rounded flex items-center justify-center text-white font-bold text-xs">
                                                        NC
                                                    </div>
                                                    <span className="font-bold text-slate-700">Netciti</span>
                                                </div>
                                                <p className="text-sm text-slate-600">
                                                    {area.collaboration.benefits.netciti}
                                                </p>
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
                                                        SGU
                                                    </div>
                                                    <span className="font-bold text-slate-700">SGU</span>
                                                </div>
                                                <p className="text-sm text-slate-600">
                                                    {area.collaboration.benefits.sgu}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Features Section (Tangerang IX) - Only for IPv6 */}
            {area.features && (
                <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                    {/* Decorative blobs */}
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {area.features.map((feature, i) => {
                                const Icon = getIcon(feature.icon);
                                return (
                                    <Card key={i} className="bg-slate-800/50 backdrop-blur border-slate-700 p-8 hover:border-cyan-500/50 transition duration-300 group">
                                        <div className="bg-slate-700 p-4 rounded-xl inline-block mb-6 group-hover:bg-blue-600 transition">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                        <p className="text-slate-400">{feature.description}</p>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Technical Implementation Section - Only for IPv6 */}
            {area.technical && (
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                                Technical Implementation
                            </h2>
                            <p className="text-slate-600 mx-auto">
                                Pilot Project Research at SGU Cyberlab (Ruko Prominence) using Dual Stack architecture.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Left: Terminal config */}
                            <div className="bg-slate-900 rounded-lg shadow-2xl overflow-hidden font-mono text-sm">
                                <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <span className="text-slate-400 ml-2">config_ipv6.json</span>
                                </div>
                                <div className="p-6 text-slate-300 space-y-2">
                                    <div className="flex">
                                        <span className="text-purple-400 w-24">Network:</span>
                                        <span className="text-green-400">{area.technical.config.network}</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-purple-400 w-24">Location:</span>
                                        <span>{area.technical.config.location}</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-purple-400 w-24">Method:</span>
                                        <span className="text-yellow-300">{area.technical.config.method}</span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row">
                                        <span className="text-purple-400 w-24">Allocated:</span>
                                        <span className="text-blue-400 font-bold bg-blue-900/30 px-1 rounded">
                                            {area.technical.config.allocated}
                                        </span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row">
                                        <span className="text-purple-400 w-24">Net Prefix:</span>
                                        <span className="text-slate-500">{area.technical.config.netPrefix}</span>
                                    </div>
                                    <div className="mt-4 border-t border-slate-700 pt-4">
                                        <span className="text-slate-500"># Components</span><br />
                                        {area.technical.config.components.map((comp, i) => (
                                            <span key={i} className="text-white">- {comp}<br /></span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Explanations */}
                            <div className="space-y-6">
                                {area.technical.explanations.map((exp, i) => {
                                    const Icon = getIcon(exp.icon);
                                    return (
                                        <div key={i} className="flex gap-4">
                                            <div className="flex-shrink-0 mt-1">
                                                <Icon className="w-8 h-8 text-blue-600" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900">{exp.title}</h4>
                                                <p className="text-slate-600">{exp.description}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Timeline Section - For IPv6 or any research with timeline */}
            {area.timeline && (
                <section className="py-20 bg-slate-50">
                    <div className="max-w-4xl mx-auto px-6">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-display font-bold text-slate-900">
                                Implementation Timeline 2026
                            </h2>
                        </div>
                        <Timeline events={area.timeline} />
                    </div>
                </section>
            )}

            {/* Main Content */}
            <section className="py-16 px-6">
                <div className="max-w-4xl mx-auto">
                    <RichContent sections={area.content} />
                </div>
            </section>

            {/* Preview Card Section - For research areas with external platforms */}
            {area.previewCard && (
                <section className="py-20 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
                                <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
                                Live Platform
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                                {area.previewCard.title}
                            </h2>
                            <p className="text-lg text-slate-600 mx-auto">
                                {area.previewCard.description}
                            </p>
                        </div>

                        <a
                            href={area.previewCard.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block group"
                        >
                            <Card className="overflow-hidden border-2 border-slate-200 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:border-blue-400">
                                {/* Browser Chrome */}
                                <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-4 py-3 flex items-center gap-2">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="flex-1 ml-4">
                                        <div className="bg-slate-600 rounded px-3 py-1 text-xs text-slate-300">
                                            🔒 {area.previewCard.url}
                                        </div>
                                    </div>
                                </div>

                                {/* Screenshot Preview */}
                                {area.previewCard.screenshot && (
                                    <div className="relative bg-slate-900 overflow-hidden">
                                        <div className="w-full">
                                            <Image
                                                src={area.previewCard.screenshot}
                                                alt={area.previewCard.title}
                                                width={0}
                                                height={0}
                                                sizes="100vw"
                                                className="w-full h-auto object-top transition-transform duration-700 group-hover:scale-105"
                                            />
                                        </div>
                                        {/* Overlay on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/90 via-blue-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                            <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                <div className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 font-bold rounded-lg shadow-xl">
                                                    {area.previewCard.buttonText}
                                                    <ArrowRight className="w-6 h-6" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </Card>
                        </a>

                        {/* Additional Info */}
                        <div className="text-center mt-8">
                            <p className="text-sm text-slate-500">
                                Click to explore the platform in a new tab
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {/* Other Research Areas */}
            {otherAreas.length > 0 && (
                <section className="py-16 px-6 bg-surface border-t border-border">
                    <div className="max-w-5xl mx-auto">
                        <h2 className="font-serif text-3xl font-semibold text-gray-900 mb-8">
                            Other Research Areas
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {otherAreas.map((otherArea) => (
                                <Link
                                    key={otherArea.slug}
                                    href={`/research/${otherArea.slug}`}
                                >
                                    <Card className="p-6 hover:shadow-md transition h-full">
                                        <h3 className="font-serif text-xl font-semibold mb-3">
                                            {otherArea.title}
                                        </h3>
                                        <p className="text-text-secondary text-sm mb-4">
                                            {otherArea.shortDescription}
                                        </p>
                                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900">
                                            Learn more <ArrowRight size={16} />
                                        </span>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Call to Action */}
            <section className="py-20 px-6 border-t border-border">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-serif text-3xl md:text-4xl mb-6">
                        Interested in Collaborating?
                    </h2>
                    <p className="text-text-secondary mb-10 leading-relaxed">
                        We&apos;re always looking for talented researchers and industry
                        partners to collaborate on cutting-edge cybersecurity research.
                    </p>
                    <div className="flex items-center justify-center gap-4">
                        <Link href="/collaborate">
                            <Button variant="solid">
                                Explore Opportunities
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                        <Link href="/about">
                            <Button variant="outline">Meet Our Team</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
