import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = "", hover = true }) => {
    const baseStyles =
        "backdrop-blur-md bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6 transition-all duration-300";
    const hoverStyles = hover
        ? "hover:border-[var(--accent-prim)] hover:shadow-lg hover:shadow-[var(--accent-prim)]/20 hover:scale-105"
        : "";

    return <div className={`${baseStyles} ${hoverStyles} ${className}`}>{children}</div>;
};
