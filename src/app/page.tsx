import Link from "next/link";
import {
  Bug,
  Dna,
  Leaf,
  Layers,
  Zap,
  ArrowRight,
  MonitorSmartphone
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { researchThemes, partners, researchDatas } from "@/lib/mockData";

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  bug: Bug,
  monitorSmartphone: MonitorSmartphone,
  dna: Dna,
  leaf: Leaf,
  layers: Layers,
  zap: Zap,
};

import Image from "next/image";

const ResearchSplitLayout = () => {
  return (
    <div className="min-h-screen bg-[#eaf2f8] px-6 py-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-32">
        {researchDatas.map((item, index) => {
          const isImageLeft = index % 2 === 0;

          return (
            <div
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
            >
              {/* IMAGE */}
              <div
                className={`${isImageLeft ? "order-1" : "order-2"} bg-[#6e9bc5] rounded-2xl shadow-xl border border-black/5 p-8`}
              >
                <div className="w-full h-110 relative rounded-xl overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div
                className={`${isImageLeft ? "order-2" : "order-1"} flex flex-col gap-6`}
              >
                <h2 className="font-serif text-4xl font-semibold text-gray-900">
                  {item.title}
                </h2>
                <div className="h-px w-24 bg-gray-300" />
                <ul className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  {item.description.map((desc, i) => (
                    <li key={i}>• {desc}</li>
                  ))}
                </ul>
                <button className="mt-4 w-fit inline-flex items-center gap-2 rounded-lg border border-gray-900 px-5 py-3 text-sm font-semibold hover:bg-gray-900 hover:text-white transition">
                  Learn more <ArrowRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight tracking-tight">
            Advancing Knowledge Through Innovative Research
          </h1>
          <p className="text-lg md:text-xl text-text-secondary mb-10 mx-auto leading-relaxed">
            We are a multidisciplinary research center dedicated to solving the
            world&apos;s most pressing challenges through scientific excellence and
            collaborative innovation.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/research">
              <Button variant="solid">
                Explore Research
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/collaborate">
              <Button variant="outline">Join Us</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Research Themes Preview */}
      <section className="py-16 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Research Areas
            </h2>
            <p className="text-text-secondary mx-auto">
              Our work spans multiple disciplines, united by a commitment to
              scientific rigor and real-world impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchThemes.map((theme) => {
              const Icon = iconMap[theme.icon];
              return (
                <Card key={theme.id} className="p-6 hover:shadow-sm">
                  <div className="mb-4">
                    <Icon className="w-8 h-8 text-accent stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-xl mb-2">{theme.title}</h3>
                  <p className="text-text-secondary text-sm">
                    {theme.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/research">
              <Button variant="outline">
                View All Projects
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Research Hero */}
      <section className="relative overflow-hidden bg-[#122b3f]">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-28">
          <h1 className="font-serif text-4xl md:text-5xl leading-tight text-white! capitalize">
            reach the depths of the ocean
          </h1>
          <span className="mt-6 text-lg text-white/80 leading-relaxed">
            Join the Research Center to understand more quickly what science already knows,
            so that you can discover the unknown.
          </span>
        </div>
      </section>


      {/* Research Page */}
      <ResearchSplitLayout />

      {/* Partners Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm text-text-tertiary uppercase tracking-wider mb-6">
              Trusted By Leading Institutions
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-12">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="text-2xl font-serif text-text-tertiary opacity-40 hover:opacity-60 transition-opacity"
              >
                {partner.logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-surface border-t border-border">
        <div className="mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-6 text-center">
            Join Our Research Community
          </h2>
          <p className="text-text-secondary mb-10 mx-auto leading-relaxed text-center">
            We&apos;re always looking for talented researchers, students, and
            collaborators who share our passion for advancing knowledge.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/people">
              <Button variant="outline">Meet Our Team</Button>
            </Link>
            <Link href="/collaborate">
              <Button variant="solid">Apply for Fellowship</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
