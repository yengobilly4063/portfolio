import React from "react";

interface SectionProps {
    id?: string;
    children: React.ReactNode;
    className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, children, className = "" }) => {
    return (
        <section id={id} className={`relative py-20 px-4 sm:px-6 lg:px-8 ${className}`}>
            <div className="max-w-7xl mx-auto">{children}</div>
        </section>
    );
};
