"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        if (token) {
            router.push("/admin");
        }
    }, [router]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterInput) => {
        setIsLoading(true);
        try {
            const response = await fetch(
                `/api/auth/register`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: data.full_name,
                        email: data.email,
                        password: data.password,
                        // Backend doesn't support affiliation yet, but we collect it in UI as requested
                        // Ideally backend user model should be updated to store this
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Registration failed");
            }

            toast.success("Account created!", {
                description: "Please sign in with your new credentials.",
            });

            // Optional: Auto-login or redirect to login
            setTimeout(() => router.push("/auth/login"), 1500);

        } catch (error: any) {
            toast.error("Registration Failed", {
                description: error.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="space-y-6">
                <div className="space-y-2 text-center lg:text-left">
                    <h1 className="font-serif text-3xl text-[#2C3E50]">Join the Research Hub</h1>
                    <p className="text-sm text-gray-500">
                        Create an account to collaborate and access resources.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <input
                                {...register("full_name")}
                                type="text"
                                placeholder="Full Name"
                                className="w-full px-0 py-2 bg-transparent border-b border-gray-300 focus:border-[#2C3E50] focus:outline-none text-base placeholder-gray-400 transition-colors"
                            />
                            {errors.full_name && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.full_name.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <input
                                {...register("affiliation")}
                                type="text"
                                placeholder="Academic Affiliation (Optional)"
                                className="w-full px-0 py-2 bg-transparent border-b border-gray-300 focus:border-[#2C3E50] focus:outline-none text-base placeholder-gray-400 transition-colors"
                            />
                            {errors.affiliation && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.affiliation.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <input
                                {...register("email")}
                                type="email"
                                placeholder="Email Address"
                                className="w-full px-0 py-2 bg-transparent border-b border-gray-300 focus:border-[#2C3E50] focus:outline-none text-base placeholder-gray-400 transition-colors"
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <input
                                {...register("password")}
                                type="password"
                                placeholder="Password"
                                className="w-full px-0 py-2 bg-transparent border-b border-gray-300 focus:border-[#2C3E50] focus:outline-none text-base placeholder-gray-400 transition-colors"
                            />
                            {errors.password && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-2 bg-[#2C3E50] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#34495E] transition-all disabled:opacity-70 disabled:cursor-not-allowed group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2C3E50]"
                        >
                            {isLoading ? "Creating Account..." : "Create Account"}
                            {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
                        </button>

                        <p className="text-xs text-center text-gray-400 leading-relaxed">
                            By joining, you agree to our <a href="#" className="underline hover:text-gray-600">Open Science Policy</a>.
                        </p>
                    </div>
                </form>

                <p className="text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link
                        href="/auth/login"
                        className="font-medium text-[#2C3E50] hover:underline underline-offset-4"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </>
    );
}
