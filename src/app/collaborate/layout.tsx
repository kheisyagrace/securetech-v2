import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Collaborate With Us - Research Partnerships",
    description: "Join SecureTech Research Center in advancing cybersecurity innovation. Explore partnership opportunities, collaborative research programs, and global university partnerships.",
    keywords: ["research collaboration", "partnership opportunities", "university partnerships", "research cooperation", "joint research", "academic collaboration", "research fellowship"],
    openGraph: {
        title: "Collaborate With Us | SecureTech Research Center",
        description: "Join us in advancing cybersecurity innovation through collaborative research and global partnerships.",
        type: "website",
    },
};

export default function CollaborateLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
