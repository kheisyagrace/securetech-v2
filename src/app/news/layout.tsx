import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "News & Events - Latest Updates",
    description: "Stay updated with the latest news, events, workshops, and announcements from SecureTech Research Center. Discover breakthrough research findings and upcoming cybersecurity events.",
    keywords: ["research news", "cybersecurity events", "research updates", "workshops", "conferences", "research announcements", "technology news"],
    openGraph: {
        title: "News & Events | SecureTech Research Center",
        description: "Stay updated with the latest developments, events, and breakthrough research from our center.",
        type: "website",
    },
};

export default function NewsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
