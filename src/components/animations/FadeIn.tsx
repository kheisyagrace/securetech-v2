"use client";

import { useEffect, useRef, useState } from "react";

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    className?: string;
}

export default function FadeIn({
    children,
    delay = 0,
    direction = "up",
    className = "",
}: FadeInProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        setIsVisible(true);
                    }, delay);
                }
            },
            {
                threshold: 0.1,
                rootMargin: "50px",
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [delay]);

    const getDirectionClasses = () => {
        if (!isVisible) {
            switch (direction) {
                case "up":
                    return "translate-y-10";
                case "down":
                    return "-translate-y-10";
                case "left":
                    return "translate-x-10";
                case "right":
                    return "-translate-x-10";
                default:
                    return "";
            }
        }
        return "translate-y-0 translate-x-0";
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100" : "opacity-0"
                } ${getDirectionClasses()} ${className}`}
        >
            {children}
        </div>
    );
}
