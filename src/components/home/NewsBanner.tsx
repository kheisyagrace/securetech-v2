"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

interface BannerNews {
    id: number;
    title: string;
    slug: string;
    type: string;
    excerpt: string;
    image_url: string;
    link_type: 'inside' | 'outside';
    external_url?: string;
    created_at: string;
}

export default function NewsBanner() {
    const router = useRouter();
    const [news, setNews] = useState<BannerNews[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        fetchBannerNews();
    }, []);

    // Auto-play carousel
    useEffect(() => {
        if (news.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % news.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [news.length]);

    const fetchBannerNews = async () => {
        try {
            const response = await fetch('/api/news/banner');
            const data = await response.json();
            if (data.success) {
                setNews(data.data);
            }
        } catch (error) {
            console.error('Error fetching banner news:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + news.length) % news.length);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % news.length);
    };

    const handleBannerClick = (item: BannerNews) => {
        if (item.link_type === 'outside' && item.external_url) {
            window.open(item.external_url, '_blank', 'noopener,noreferrer');
        } else {
            router.push(`/news/${item.slug}`);
        }
    };

    if (loading) {
        return (
            <section className="py-8 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="relative w-full h-[400px] bg-gray-200 rounded-2xl animate-pulse" />
                </div>
            </section>
        );
    }

    if (news.length === 0) {
        return null; // Don't show banner if no news with images
    }

    const currentNews = news[currentIndex];

    return (
        <section className="pb-8 px-6">
            <div className="max-w-7xl mx-auto">
                <FadeIn>
                    <div className="relative group">
                        {/* Main Banner */}
                        <div
                            onClick={() => handleBannerClick(currentNews)}
                            className="relative w-full h-[600px] rounded-2xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-shadow duration-300"
                        >
                            {/* Image */}
                            <Image
                                src={currentNews.image_url}
                                alt={currentNews.title}
                                fill
                                className="
                                    object-cover 
                                    scale-[1] 
                                    transition-transform 
                                    duration-700 
                                    ease-out
                                    group-hover:scale-[1.2]
                                "
                                priority={currentIndex === 0}
                            />


                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                            {/* Glass Content */}
                            <div className="absolute bottom-6 left-6 right-6">
                                <div
                                    className="
                                    rounded-2xl 
                                    bg-white/15 
                                    backdrop-blur-xl 
                                    border 
                                    border-white/20
                                    shadow-xl
                                    p-2
                                    md:p-8
                                    text-white
                                    "
                                >
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="px-3 py-1 bg-sky-800/90 backdrop-blur rounded-full text-xs font-bold uppercase tracking-wider">
                                            {currentNews.type}
                                        </span>

                                        {currentNews.link_type === 'outside' && (
                                            <span className="px-3 py-1 bg-sky-800/90 backdrop-blur rounded-full text-xs font-bold uppercase tracking-wider">
                                                External
                                            </span>
                                        )}
                                    </div>

                                    <h2 className="font-serif text-2xl md:text-3xl mb-2 line-clamp-2 text-white!">
                                        {currentNews.title}
                                    </h2>
                                </div>
                            </div>

                        </div>

                        {/* Navigation Arrows */}
                        {news.length > 1 && (
                            <>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handlePrevious();
                                    }}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    aria-label="Previous slide"
                                >
                                    <ChevronLeft className="w-6 h-6 text-gray-800" />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleNext();
                                    }}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    aria-label="Next slide"
                                >
                                    <ChevronRight className="w-6 h-6 text-gray-800" />
                                </button>
                            </>
                        )}

                        {/* Dot Indicators */}
                        {news.length > 1 && (
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                {news.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setCurrentIndex(index);
                                        }}
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                            ? 'bg-white w-8'
                                            : 'bg-white/50 hover:bg-white/75'
                                            }`}
                                        aria-label={`Go to slide ${index + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
