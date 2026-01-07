"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";

interface NewsEvent {
    id: number;
    title: string;
    slug: string;
    type: string;
    excerpt: string;
    content: string;
    author: string;
    status: string;
    is_published: boolean;
    is_featured: boolean;
    event_date: string;
    created_at: string;
    imageUrl?: string;
    link_type: 'inside' | 'outside';
    external_url?: string;
}

export default function NewsDetailPage() {
    const params = useParams();
    const slug = params.slug as string;

    const [article, setArticle] = useState<NewsEvent | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const res = await fetch(
                    `/api/news/slug/${slug}`
                );
                if (!res.ok) throw new Error("Not found");
                const json = await res.json();

                // Check if article is external type
                if (json.data && json.data.link_type === 'outside') {
                    // If external, redirect to external URL or show 404
                    if (json.data.external_url) {
                        window.location.href = json.data.external_url;
                    } else {
                        setArticle(null); // Show 404
                    }
                } else {
                    setArticle(json.data);
                }
            } catch (error) {
                console.error("Failed to fetch article:", error);
                setArticle(null);
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchArticle();
        }
    }, [slug]);

    if (loading) {
        return (
            <main className="py-16 px-6">
                <div className="mx-auto">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
                        <div className="space-y-3">
                            <div className="h-4 bg-gray-200 rounded"></div>
                            <div className="h-4 bg-gray-200 rounded"></div>
                            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    if (!article) {
        return (
            <main className="py-16 px-6">
                <div className="mx-auto text-center">
                    <h1 className="font-serif text-3xl mb-4">Article Not Found</h1>
                    <p className="text-gray-500 mb-8">
                        The article you&apos;re looking for doesn&apos;t exist or has been removed.
                    </p>
                    <Link href="/news" className="text-accent hover:underline">
                        ← Back to News
                    </Link>
                </div>
            </main>
        );
    }

    const formattedDate = article.created_at
        ? new Date(article.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
        : "";

    return (
        <main className="py-16 px-24">
            <article className="mx-auto">
                {/* Back Link */}
                <Link
                    href="/news"
                    className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-8"
                >
                    <ArrowLeft size={16} />
                    Back to News
                </Link>

                {/* Title */}
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
                    {article.title}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-10 pb-10 border-b">
                    {article.author && (
                        <div className="flex items-center gap-2">
                            <User size={16} />
                            {article.author}
                        </div>
                    )}
                    {formattedDate && (
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            {formattedDate}
                        </div>
                    )}
                </div>

                {/* Image */}
                {article.imageUrl && (
                    <div className="w-full md:w-2/3 mx-auto mb-8">
                        <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
                            <img
                                src={article.imageUrl}
                                alt={article.title}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                    </div>
                )}

                {/* Content - Read Only */}
                <div
                    className="prose prose-lg max-w-none
                        prose-headings:font-serif prose-headings:text-gray-900
                        prose-p:text-gray-700 prose-p:leading-relaxed
                        prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                        prose-blockquote:border-l-accent prose-blockquote:bg-gray-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r
                        prose-code:bg-gray-100 prose-code:px-1 prose-code:rounded
                        prose-li:text-gray-700
                        prose-strong:text-gray-900
                        border-t pt-8
                    "
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                {/* Author Section */}
                <div className="mt-16 pt-8 border-t">
                    <p className="text-sm text-gray-500">
                        Published by <strong>{article.author || "Research Communications"}</strong>
                    </p>
                </div>
            </article>
        </main>
    );
}
