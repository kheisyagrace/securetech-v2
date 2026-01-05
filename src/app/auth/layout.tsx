import { Quote } from "lucide-react";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-[#eaf2f8]">
            {/* Left Panel: Clean Form */}
            <div className="flex-1 flex items-center justify-center p-8 lg:p-12 xl:p-24 bg-[#eaf2f8]">
                <div className="w-full space-y-8">
                    {children}
                </div>
            </div>

            {/* Right Panel: Featured Research */}
            <div className="hidden lg:flex flex-1 bg-[#dfe3e5] relative flex-col justify-between p-12 xl:p-24 text-[#2C3E50]">
                <div className="z-10">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="h-px w-8 bg-[#2C3E50]/60"></div>
                        <span className="text-sm font-medium tracking-widest uppercase text-[#2C3E50]/80">
                            Featured Research
                        </span>
                    </div>
                    <blockquote className="font-serif text-3xl xl:text-4xl leading-tight">
                        &quot;The most exciting phrase to hear in science, the one that heralds new
                        discoveries, is not &apos;Eureka!&apos; but &apos;That&apos;s funny...&apos;&quot;
                    </blockquote>
                    <cite className="block mt-6 text-lg not-italic font-medium">
                        — Isaac Asimov
                    </cite>
                </div>

                <div className="z-10">
                    <p className="text-sm font-medium opacity-80">
                        SecureTech Research Portal &copy; {new Date().getFullYear()}
                    </p>
                </div>

                {/* Abstract Background Decoration */}
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
                    <Quote className="absolute -bottom-24 -right-24 w-96 h-96 text-[#2C3E50]" />
                </div>
            </div>
        </div>
    );
}
