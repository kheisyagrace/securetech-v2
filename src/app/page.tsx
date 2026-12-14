"use client";

import Link from "next/link";
import {
  Bug,
  Dna,
  Leaf,
  Layers,
  Zap,
  ArrowRight,
  MonitorSmartphone,
  Shield
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { researchThemes, partners, governments, researchAreas } from "@/lib/mockData";
import FadeIn from "@/components/animations/FadeIn";
import NewsBanner from "@/components/home/NewsBanner";

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  bug: Bug,
  monitorSmartphone: MonitorSmartphone,
  dna: Dna,
  leaf: Leaf,
  layers: Layers,
  zap: Zap,
  shield: Shield,
};

import Image from "next/image";

const ResearchSplitLayout = () => {
  return (
    <div className="min-h-screen bg-[#eaf2f8] px-6 py-20" id="research">
      <div className="max-w-7xl mx-auto flex flex-col gap-32">
        {researchAreas.map((item, index) => {
          const isImageLeft = index % 2 === 0;

          return (
            <div
              key={item.id}
              id={`research-${item.id}`}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-white rounded-xl scroll-mt-20"
            >
              {/* IMAGE */}
              <FadeIn
                delay={200}
                direction={isImageLeft ? "left" : "right"}
                className={`order-2 ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}
              >
                <div className="bg-[#6e9bc5] rounded-2xl shadow-xl border border-black/5 p-8 hover:shadow-2xl transition-shadow duration-300">
                  <div className="w-full h-110 relative rounded-xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </FadeIn>

              {/* TEXT */}
              <FadeIn
                delay={400}
                direction={isImageLeft ? "right" : "left"}
                className={`order-1 ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}
              >
                <div className="flex flex-col gap-6 p-6">
                  <h2 className="font-serif text-4xl font-semibold text-gray-900">
                    {item.title}
                  </h2>
                  <div className="h-px w-24 bg-gray-300" />
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {item.overview}
                  </p>
                  <Link href={`/research/${item.slug}`}>
                    <button className="mt-4 w-fit inline-flex items-center gap-2 rounded-lg border border-gray-900 px-5 py-3 text-sm font-semibold hover:bg-gray-900 hover:text-white hover:scale-105 transition-all duration-300">
                      Learn more <ArrowRight size={16} />
                    </button>
                  </Link>
                </div>
              </FadeIn>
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
      <section className="py-8 px-6">
        <FadeIn>
          <div className="max-w-6xl mx-auto text-center">
            {/* Main Logo */}
            <div className="mb-8 flex justify-center">
              <Image
                src="/securetech_logo.webp"
                alt="SecureTech Logo"
                width={120}
                height={120}
                className="object-contain"
              />
            </div>

            <h1 className="max-w-4xl mx-auto font-serif text-5xl md:text-6xl lg:text-7xl mb-4 leading-tight tracking-tight">
              SGU Cybersecurity Research <br />
              Center of Excellence
            </h1>

            <p className="max-w-3xl mx-auto text-lg md:text-xl font-medium text-[#122b3f] mb-6 tracking-wide">
              SecureTech Research Center | Defending Indonesia&apos;s Digital Frontier
            </p>

            {/* News Banner */}
            <NewsBanner />

            <p className="max-w-4xl mx-auto text-lg md:text-xl text-text-secondary mb-10 mx-auto leading-relaxed">
              We are a multidisciplinary research center dedicated to solving the
              world&apos;s most pressing challenges through scientific excellence and
              collaborative innovation.
            </p>
            <div className="max-w-4xl mx-auto flex items-center justify-center gap-4">
              <Link href="/publications">
                <Button variant="solid" className="bg-[#6e9bc5]! text-white hover:bg-[#6e9bc5]/80! hover:text-white">
                  Explore Publications
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/collaborate">
                <Button variant="outline" className="bg-[#EAE0CF]! hover:bg-[#EAE0CF]/70!">Join Us</Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Research Themes Preview */}
      <section className="py-16 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl mb-4">
                Research Areas
              </h2>
              <p className="text-text-secondary mx-auto">
                Our work spans multiple disciplines, united by a commitment to
                scientific rigor and real-world impact.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchThemes.map((theme, index) => {
              const Icon = iconMap[theme.icon];

              const handleClick = () => {
                const targetElement = document.getElementById(`research-${theme.id}`);
                if (targetElement) {
                  targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              };

              return (
                <FadeIn key={theme.id} delay={index * 100} direction="up" className="h-full">
                  <div
                    onClick={handleClick}
                    className="group cursor-pointer h-full"
                  >
                    <Card
                      className="
                        p-6 h-full
                        border border-transparent
                        hover:border-gray-900
                        hover:shadow-lg
                        hover:scale-[1.03]
                        transition-transform transition-shadow transition-colors
                        duration-500 ease-out
                      "
                    >
                      <div
                        className="
                          mb-4
                          transition-transform
                          duration-500
                          ease-out
                          group-hover:translate-x-1.5
                        "
                      >
                        <Icon className="w-8 h-8 stroke-[1.5]" />
                      </div>

                      <h3 className="font-serif text-xl mb-2 transition-colors duration-300 group-hover:text-gray-900">
                        {theme.title}
                      </h3>

                      <p className="text-text-secondary text-sm">
                        {theme.description}
                      </p>
                    </Card>
                  </div>
                </FadeIn>

              );
            })}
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
      {/* <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm text-text-tertiary uppercase tracking-wider mb-6">
              Our industry partner(Contributor)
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
      </section> */}
      {/* Partners Section */}
      <section className="py-20 px-6 border-t bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl">
              Our Industry Partners
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="
                  group
                  flex flex-col items-center justify-center
                  rounded-xl border border-border
                  bg-white p-6
                  transition-all duration-300
                  hover:shadow-md hover:-translate-y-1
                "
              >
                {/* Logo */}
                <div className="relative h-16 w-full mb-4 bg-black/10 rounded-lg">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    className="object-contain group-hover:grayscale-0 transition-all duration-300 p-2"
                  />
                </div>

                {/* Name */}
                <p className="text-sm font-medium text-text-secondary text-center group-hover:text-text-primary transition-colors">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gov Partners Section */}
      <section className="py-20 px-6 border-t bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl">
              Our Government Partners
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {governments.map((government) => (
              <div
                key={government.id}
                className="
                  group
                  flex flex-col items-center justify-center
                  rounded-xl border border-border
                  bg-white p-6
                  transition-all duration-300
                  hover:shadow-md hover:-translate-y-1
                "
              >
                {/* Logo */}
                <div className="relative h-16 w-full mb-4 bg-black/10 rounded-lg">
                  <Image
                    src={government.logo}
                    alt={government.name}
                    fill
                    className="object-contain group-hover:grayscale-0 transition-all duration-300 p-2"
                  />
                </div>

                {/* Name */}
                <p className="text-sm font-medium text-text-secondary text-center group-hover:text-text-primary transition-colors">
                  {government.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 border-t border-border">
        <div className="mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-6 text-center">
            Join Our Research Community
          </h2>
          <p className="text-text-secondary mb-10 mx-auto leading-relaxed text-center">
            We&apos;re always looking for talented researchers, students, and
            collaborators who share our passion for advancing knowledge.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/about">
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
