import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "About Us - Our Team & Vision",
    description: "Meet the SecureTech Research Center team. Learn about our vision, strategic goals, and the dedicated researchers advancing cybersecurity and digital innovation worldwide.",
    keywords: ["research team", "cybersecurity experts", "research center team", "about us", "research vision", "team members"],
    openGraph: {
        title: "About Us - Our Team & Vision | SecureTech Research Center",
        description: "Meet our dedicated team of researchers and learn about our vision for advancing cybersecurity innovation.",
        type: "website",
    },
};

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
