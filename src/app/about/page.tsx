import { people } from "@/lib/mockData";
import Image from "next/image";

const peopleByRole = people.reduce<Record<string, typeof people>>(
  (acc, person) => {
    if (!acc[person.role]) {
      acc[person.role] = [];
    }
    acc[person.role].push(person);
    return acc;
  },
  {}
);

export default function AboutPage() {
  return (
    <main className="py-16 px-16">
      <div className="mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl mb-8">About Us</h1>

        {/* Vision & Strategic Goals */}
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

        {/* Leadership Message */}
        <section className="border-l-2 border-accent pl-8 py-4">
          <blockquote className="text-xl font-serif italic mb-4">
            &quot;Science is not just about discovery—it&apos;s about creating a better
            future for all of humanity through knowledge, collaboration, and
            unwavering dedication to truth.&quot;
          </blockquote>
          <p className="text-text-secondary">
            — Research Center
          </p>
        </section>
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
              {members.map((person) => (
                <div key={person.slug} className="relative">
                  <div className="relative bg-white rounded-2xl shadow-lg">
                    {/* Avatar */}
                    <div className="relative w-full h-80 rounded-lg overflow-hidden border-white mx-auto">
                      <Image
                        src="/images/honeypot.png"
                        alt={person.name}
                        fill
                        className="object-cover"
                      />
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
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
