"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Pagination from "@/components/ui/Pagination";

interface NewsEvent {
    id: number;
    title: string;
    slug: string;
    type: string;
    excerpt: string;
    content: string;
    author: string;
    status: string;
    is_featured: boolean;
    created_at: string;
    event_date: string;
    link_type: 'inside' | 'outside';
    external_url?: string;
}

export default function NewsPage() {
    const [articles, setArticles] = useState<NewsEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>("all");

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        const fetchNews = async () => {
            try {
                setLoading(true);
                // Fetch with pagination and filters
                const params = new URLSearchParams({
                    status: 'published',
                    page: currentPage.toString(),
                    limit: ITEMS_PER_PAGE.toString()
                });

                if (filter !== 'all') {
                    params.append('type', filter);
                }

                const res = await fetch(`/api/news?${params.toString()}`);
                const json = await res.json();

                if (json.success && json.data) {
                    setArticles(json.data.data || []);
                    if (json.data.pagination) {
                        setTotalPages(json.data.pagination.totalPages);
                        setTotalCount(json.data.pagination.total);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch news:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentPage, filter]);

    // Backend handles filtering, so we use articles directly
    const featuredArticle = articles.find((a) => a.is_featured);
    const regularArticles = articles.filter((a) => !a.is_featured || a.id !== featuredArticle?.id);

    const types = [
        { value: "all", label: "All" },
        { value: "news", label: "News" },
        { value: "blog", label: "Blog" },
        { value: "event", label: "Events" },
        { value: "workshop", label: "Workshops" },
    ];

    const formatDate = (dateStr: string) => {
        if (!dateStr) return "";
        return new Date(dateStr).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    const handleArticleClick = (article: NewsEvent) => {
        if (article.link_type === 'outside' && article.external_url) {
            window.open(article.external_url, '_blank', 'noopener,noreferrer');
        } else {
            window.location.href = `/news/${article.slug}`;
        }
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleFilterChange = (newFilter: string) => {
        setFilter(newFilter);
        setCurrentPage(1); // Reset to first page when filter changes
    };

    return (
        <main className="py-16 px-16">
            <div className="mx-auto space-y-6">
                <FadeIn>
                    <div className="mb-12">
                        <h1 className="font-serif text-4xl md:text-5xl mb-4">
                            News & Events
                        </h1>
                        <p className="text-text-secondary text-lg">
                            Stay updated with the latest developments from our research center.
                        </p>
                    </div>
                </FadeIn>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {types.map((type) => (
                        <button
                            key={type.value}
                            onClick={() => handleFilterChange(type.value)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === type.value
                                ? "bg-accent font-bold underline"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {type.label}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="space-y-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <>
                        {/* Featured Article */}
                        {featuredArticle && (
                            <FadeIn delay={200}>
                                <div
                                    onClick={() => handleArticleClick(featuredArticle)}
                                    className="block group bg-white shadow-md rounded-lg overflow-hidden p-6 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 cursor-pointer"
                                >
                                    <article className="flex gap-6 pb-6 border-b border-gray-200 hover:bg-gray-50 rounded-lg p-4 -m-4 transition-colors">
                                        {/* Date */}
                                        <div className="shrink-0 w-24 text-sm text-gray-400">
                                            {formatDate(featuredArticle.created_at)}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider rounded">
                                                    {featuredArticle.type}
                                                </span>
                                                <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-[10px] font-bold uppercase tracking-wider rounded">
                                                    Featured
                                                </span>
                                                {featuredArticle.link_type === 'outside' && (
                                                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-wider rounded">
                                                        External
                                                    </span>
                                                )}
                                            </div>
                                            <h2 className="font-serif text-xl md:text-2xl mb-2 group-hover:text-accent transition-colors">
                                                {featuredArticle.title}
                                            </h2>
                                            {featuredArticle.excerpt && (
                                                <p className="text-gray-500 line-clamp-2 mb-3">
                                                    {featuredArticle.excerpt}
                                                </p>
                                            )}
                                            <p className="text-sm text-gray-400">
                                                By {featuredArticle.author || "Research Communications"}
                                            </p>
                                        </div>

                                        {/* Arrow */}
                                        <div className="shrink-0 self-center">
                                            <ArrowRight
                                                size={20}
                                                className="text-gray-300 group-hover:text-accent group-hover:translate-x-1 transition-all"
                                            />
                                        </div>
                                    </article>
                                </div>
                            </FadeIn>
                        )}

                        {/* Article List */}
                        <div className="space-y-6">
                            {regularArticles.length === 0 && !featuredArticle && (
                                <p className="text-gray-500 italic text-center py-10">
                                    No articles found.
                                </p>
                            )}

                            {regularArticles.map((article, index) => (
                                <FadeIn key={article.id} delay={index * 50} direction="up">
                                    <div
                                        onClick={() => handleArticleClick(article)}
                                        className="block group bg-white shadow-md rounded-lg overflow-hidden p-6 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 cursor-pointer"
                                    >
                                        <article className="flex gap-6 pb-6 border-b border-gray-200 hover:bg-gray-50 rounded-lg p-4 -m-4 transition-colors">
                                            {/* Date */}
                                            <div className="shrink-0 w-24 text-sm text-gray-400">
                                                {formatDate(article.created_at)}
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider rounded">
                                                        {article.type}
                                                    </span>
                                                    {article.link_type === 'outside' && (
                                                        <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-wider rounded">
                                                            External
                                                        </span>
                                                    )}
                                                </div>
                                                <h2 className="font-serif text-xl md:text-2xl mb-2 group-hover:text-accent transition-colors">
                                                    {article.title}
                                                </h2>
                                                {article.excerpt && (
                                                    <p className="text-gray-500 line-clamp-2 mb-3">
                                                        {article.excerpt}
                                                    </p>
                                                )}
                                                <p className="text-sm text-gray-400">
                                                    By {article.author || "Research Communications"}
                                                </p>
                                            </div>

                                            {/* Arrow */}
                                            <div className="shrink-0 self-center">
                                                <ArrowRight
                                                    size={20}
                                                    className="text-gray-300 group-hover:text-accent group-hover:translate-x-1 transition-all"
                                                />
                                            </div>
                                        </article>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>

                        {/* Pagination */}
                        {regularArticles.length > 0 && (
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                                totalItems={totalCount}
                                itemsPerPage={ITEMS_PER_PAGE}
                            />
                        )}
                    </>
                )}
            </div>
        </main>
    );
}
