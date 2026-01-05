import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "outline" | "solid";
    children: React.ReactNode;
}

export default function Button({
    variant = "outline",
    children,
    className = "",
    ...props
}: ButtonProps) {
    const baseClasses = "btn";
    const variantClasses = variant === "solid" ? "btn-solid" : "btn-outline";

    return (
        <button
            className={`${baseClasses} ${variantClasses} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
