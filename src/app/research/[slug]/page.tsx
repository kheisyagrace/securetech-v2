import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { researchAreas } from "@/lib/mockData";
import RichContent from "@/components/research/RichContent";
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
    const currentIndex = researchAreas.findIndex((a) => a.slug === slug);
    const otherAreas = researchAreas.filter((a) => a.slug !== slug);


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
                    <h1 className="font-serif text-4xl md:text-5xl font-semibold text-gray-900 mb-6">
                        {area.title}
                    </h1>
                    <p className="text-xl text-gray-700 leading-relaxed mb-8">
                        {area.overview}
                    </p>
                    <div className="h-px w-24 bg-gray-300" />
                </div>
            </section>

            {/* Hero Image */}
            <section className="px-6 py-12 bg-[#eaf2f8]">
                <div className="max-w-5xl mx-auto">
                    <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl border border-black/5 bg-[#6e9bc5] p-8">
                        <div className="relative w-full h-full rounded-xl overflow-hidden">
                            <Image
                                src={area.image}
                                alt={area.title}
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 px-6">
                <div className="max-w-4xl mx-auto">
                    <RichContent sections={area.content} />
                </div>
            </section>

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
                        <Link href="/people">
                            <Button variant="outline">Meet Our Team</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
