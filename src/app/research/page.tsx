import { Metadata } from 'next';
import Link from "next/link";
import Card from "@/components/ui/Card";
import { researchProjects } from "@/lib/mockData";

export const metadata: Metadata = {
  title: "Research Areas & Projects",
  description: "Explore our cutting-edge research areas in cybersecurity, network security, AI security, cryptography, and digital innovation. Discover ongoing research projects and initiatives.",
  keywords: ["research areas", "cybersecurity research", "research projects", "AI security", "network security", "cryptography", "ongoing research"],
  openGraph: {
    title: "Research Areas & Projects | SecureTech Research Center",
    description: "Explore our cutting-edge research in cybersecurity, network security, and digital innovation.",
    type: "website",
  },
};

export default function ResearchPage() {
  return (
    <main className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">
            Research Projects
          </h1>
          <p className="text-text-secondary text-lg">
            Explore our ongoing research initiatives spanning artificial
            intelligence, quantum computing, biotechnology, and more.
          </p>
        </div>

        {/* Placeholder for sidebar filter - to be implemented */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {researchProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/research/${project.slug}`}
                className="block"
              >
                <Card className="p-6 hover:shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="font-serif text-2xl">{project.title}</h2>
                    <span className="text-xs px-3 py-1 bg-background rounded-full text-text-secondary">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-text-secondary mb-4">
                    {project.abstract}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-text-tertiary">
                    <span>Team:</span>
                    <span>{project.team.join(", ")}</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}
