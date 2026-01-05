"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { toast } from "sonner";
import { Globe, ArrowRight } from "lucide-react";

export default function LoginPage() {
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
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginInput) => {
        setIsLoading(true);
        try {
            const response = await fetch(
                `/api/auth/login`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Invalid credentials");
            }

            // Success
            localStorage.setItem("access_token", result.data.access_token);
            localStorage.setItem("refresh_token", result.data.refresh_token);
            localStorage.setItem("user", JSON.stringify(result.data.user));

            window.dispatchEvent(new Event("auth-change"));

            toast.success("Welcome back!", {
                description: "You have successfully logged in.",
            });

            router.push("/admin"); // Redirect to dashboard
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Invalid credentials";
            toast.error("Authentication Failed", {
                description: errorMessage,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="space-y-6">
                <div className="space-y-2 text-center">
                    <h1 className="font-serif text-3xl text-[#2C3E50]">Welcome back</h1>
                    <p className="text-sm text-gray-500">
                        Enter your credentials to access the portal.
                    </p>
                </div>

                {/* Social Auth */}
                <button
                    type="button"
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
                    onClick={() => toast.info("Social auth not implemented in demo")}
                >
                    <Globe className="w-5 h-5 text-gray-400" />
                    Continue with Google
                </button>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-[#FFFCF9] px-2 text-gray-400 tracking-wider">
                            Or continue with email
                        </span>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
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
                                autoComplete="current-password"
                            />
                            {errors.password && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex items-center justify-center gap-2 bg-[#2C3E50] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#34495E] transition-all disabled:opacity-70 disabled:cursor-not-allowed group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2C3E50]"
                    >
                        {isLoading ? "Signing in..." : "Sign In"}
                        {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500">
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/auth/register"
                        className="font-medium text-[#2C3E50] hover:underline underline-offset-4"
                    >
                        Join the Research Hub
                    </Link>
                </p>
            </div>
        </>
    );
}
