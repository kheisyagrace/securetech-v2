import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Publications & Research Impact",
    description: "Explore our peer-reviewed research papers, patents, case studies, and awards. Discover cutting-edge cybersecurity research and scientific contributions from SecureTech Research Center.",
    keywords: ["research publications", "scientific papers", "cybersecurity research papers", "patents", "research awards", "academic publications", "peer-reviewed research"],
    openGraph: {
        title: "Publications & Research Impact | SecureTech Research Center",
        description: "Explore our peer-reviewed research papers, patents, and scientific contributions in cybersecurity and digital innovation.",
        type: "website",
    },
};

export default function PublicationsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
