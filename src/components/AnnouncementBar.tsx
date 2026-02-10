"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, X } from "lucide-react";

interface Announcement {
    id: number;
    title: string;
    text: string;
    link_url: string | null;
    link_label: string;
    start_date: string;
    end_date: string;
    is_active: boolean;
}

export default function AnnouncementBar() {
    const [announcement, setAnnouncement] = useState<Announcement | null>(null);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const res = await fetch("/api/announcements");
                const data = await res.json();
                if (data.success && data.data && data.data.length > 0) {
                    setAnnouncement(data.data[0]);
                }
            } catch (error) {
                console.error("Failed to fetch announcements:", error);
            }
        };

        fetchAnnouncements();
    }, []);

    if (!announcement || dismissed) return null;

    return (
        <div className="announcement-bar relative bg-[#0e3a5c] text-white overflow-hidden z-40">
            <div className="flex items-center h-10 max-w-full">
                {/* Static Label */}
                <div className="announcement-label flex-shrink-0 flex items-center gap-2 px-4 h-full bg-[#000000] font-semibold text-sm text-white/60! hover:text-white! transition-colors whitespace-nowrap z-10">
                    <span>{announcement.title}</span>
                </div>

                {/* Marquee Text */}
                <div className="announcement-marquee flex-1 overflow-hidden h-full flex items-center">
                    <div className="announcement-marquee-inner whitespace-nowrap text-sm text-white/90">
                        <span className="inline-block px-8">{announcement.text}</span>
                        <span className="inline-block px-8">{announcement.text}</span>
                    </div>
                </div>

                {/* Link */}
                {announcement.link_url && (
                    <Link
                        href={announcement.link_url}
                        className="announcement-link flex-shrink-0 flex items-center gap-1 px-4 h-full text-sm font-medium text-white/80! hover:text-white! transition-colors whitespace-nowrap z-10 bg-[#000000]"
                    >
                        {announcement.link_label}
                        <ChevronRight size={14} />
                    </Link>
                )}

                {/* Dismiss Button */}
                <button
                    onClick={() => setDismissed(true)}
                    className="flex-shrink-0 flex items-center justify-center w-10 h-full text-white/60 hover:text-white transition-colors z-10 bg-[#000000]"
                    aria-label="Dismiss announcement"
                >
                    <X size={14} />
                </button>
            </div>
        </div>
    );
}
