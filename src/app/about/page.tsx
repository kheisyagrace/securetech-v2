"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import FadeIn from "@/components/animations/FadeIn";

interface TeamMember {
  id: number;
  name: string;
  slug?: string;
  role: string;
  specialization: string[];
  bio?: string;
  email?: string;
  photo_url?: string;
  display_order: number;
}

export default function AboutPage() {
  const [people, setPeople] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    try {
      const response = await fetch('/api/team');
      const data = await response.json();
      if (data.success) {
        setPeople(data.data);
      }
    } catch (error) {
      console.error('Error fetching team members:', error);
    } finally {
      setLoading(false);
    }
  };

  // Sort people first by display_order (non-zero first, then zero)
  const sortedPeople = [...people].sort((a, b) => {
    // If one has display_order 0 and the other doesn't, non-zero comes first
    if (a.display_order === 0 && b.display_order !== 0) return 1;
    if (a.display_order !== 0 && b.display_order === 0) return -1;

    // If both are 0 or both are non-zero, sort by display_order ascending
    if (a.display_order !== b.display_order) {
      return a.display_order - b.display_order;
    }

    // If display_order is the same, maintain original order (stable sort)
    return 0;
  });

  // Group by role while maintaining the sorted order
  const peopleByRole = sortedPeople.reduce<Record<string, TeamMember[]>>(
    (acc, person) => {
      if (!acc[person.role]) {
        acc[person.role] = [];
      }
      acc[person.role].push(person);
      return acc;
    },
    {}
  );

  // Sort members within each role by display_order
  Object.keys(peopleByRole).forEach(role => {
    peopleByRole[role].sort((a, b) => {
      // Same logic: non-zero first, then zero
      if (a.display_order === 0 && b.display_order !== 0) return 1;
      if (a.display_order !== 0 && b.display_order === 0) return -1;
      return a.display_order - b.display_order;
    });
  });

  if (loading) {
    return (
      <main className="py-16 px-16">
        <div className="max-w-5xl mx-auto space-y-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-6 border rounded-xl animate-pulse bg-white"
            >
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-4" />
              <div className="h-3 bg-gray-200 rounded w-full mb-2" />
              <div className="h-3 bg-gray-200 rounded w-5/6 mb-2" />
              <div className="h-3 bg-gray-200 rounded w-2/3" />
            </div>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="py-16 px-16">
      <div className="mx-auto">
        <FadeIn>
          <h1 className="font-serif text-4xl md:text-5xl mb-8">About Us</h1>
        </FadeIn>

        {/* Vision & Strategic Goals */}
        <FadeIn delay={200}>
          <section className="mb-16">
            <h2 className="font-serif text-2xl mb-4">Vision & Strategic Goals</h2>
            <div className="">
              <p className="text-text-secondary mb-4">
                Our research center is committed to advancing the frontiers of
                knowledge through rigorous scientific inquiry and collaborative
                innovation. We strive to address the world&apos;s most pressing
                challenges through multidisciplinary research excellence.
              </p>
              <p className="text-text-secondary mb-4">
                Our strategic goals include fostering breakthrough discoveries,
                cultivating the next generation of research leaders, and
                translating scientific insights into real-world impact.
              </p>
            </div>
          </section>
        </FadeIn>

        {/* Leadership Message */}
        <FadeIn delay={400} direction="left">
          <section className="border-l-2 border-accent pl-8 py-4">
            <blockquote className="text-xl font-serif italic mb-4">
              &quot;Science is not just about discovery it&apos;s about creating a better
              future for all of humanity through knowledge, collaboration, and
              unwavering dedication to truth.&quot;
            </blockquote>
            <p className="text-text-secondary">
              — Research Center
            </p>
          </section>
        </FadeIn>
      </div>

      <div className="max-w-screen mx-auto">
        {/* Role Sections */}
        {Object.entries(peopleByRole).map(([role, members]) => (
          <section
            key={role}
            className="mb-24 last:mb-0"
          >
            {/* Role Header */}
            <div className="my-10">
              <h2 className="font-serif text-3xl mb-10 text-center">
                {role}
              </h2>
              <div className="h-px w-24 bg-border" />
            </div>

            {/* Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-16">
              {members.map((person, index) => (
                <FadeIn key={person.id} delay={index * 100} direction="up">
                  <div className="relative group">
                    <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                      {/* Avatar */}
                      <div className="relative w-full h-80 rounded-lg overflow-hidden border-white mx-auto bg-neutral-100">
                        {person.photo_url ? (
                          <Image
                            src={person.photo_url}
                            alt={person.name}
                            fill
                            className="object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                        )}
                      </div>

                      <div className="pt-8 p-8">
                        {/* Quote / Bio */}
                        <blockquote className="font-serif text-xl leading-snug text-[#0f3d3e] mb-6">
                          “SecureTech can extract technically complex variables
                          from an enormous volume of papers with researcher-level
                          accuracy—that’s incredible.”
                        </blockquote>

                        {/* Identity */}
                        <div className="mb-6">
                          <p className="font-medium text-[#0f3d3e]">
                            {person.name}
                          </p>
                          <p className="text-sm text-[#4f6f73]">
                            {person.role}
                          </p>
                        </div>

                        {/* Specializations */}
                        <div className="flex flex-wrap gap-2">
                          {person.specialization.map((spec) => (
                            <span
                              key={spec}
                              className="text-xs px-3 py-1 bg-background rounded-full text-text-tertiary"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
