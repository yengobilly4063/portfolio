import React from "react";
import { contactInfo, personalInfo } from "@/data";

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-color)]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-[var(--accent-prim)]">
                            {personalInfo.initials}
                        </h3>
                        <p className="text-[var(--text-sec)] text-sm">
                            {personalInfo.title} passionate about building scalable,
                            high-performance applications.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-[var(--text-prim)]">
                            Quick Links
                        </h4>
                        <div className="flex flex-col space-y-2">
                            <a
                                href="#about"
                                className="text-[var(--text-sec)] hover:text-[var(--accent-prim)] transition-colors"
                            >
                                About
                            </a>
                            <a
                                href="#experience"
                                className="text-[var(--text-sec)] hover:text-[var(--accent-prim)] transition-colors"
                            >
                                Experience
                            </a>
                            <a
                                href="#projects"
                                className="text-[var(--text-sec)] hover:text-[var(--accent-prim)] transition-colors"
                            >
                                Projects
                            </a>
                            <a
                                href="#blog"
                                className="text-[var(--text-sec)] hover:text-[var(--accent-prim)] transition-colors"
                            >
                                Blog
                            </a>
                            <a
                                href="#contact"
                                className="text-[var(--text-sec)] hover:text-[var(--accent-prim)] transition-colors"
                            >
                                Contact
                            </a>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-[var(--text-prim)]">Connect</h4>
                        <div className="flex space-x-4">
                            <a
                                href={contactInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                                aria-label="LinkedIn"
                            >
                                🔗
                            </a>
                            <a
                                href={contactInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                                aria-label="GitHub"
                            >
                                👨‍💻
                            </a>
                            <a
                                href={contactInfo.youtube}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                                aria-label="YouTube"
                            >
                                🎥
                            </a>
                            <a
                                href={`mailto:${contactInfo.email}`}
                                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                                aria-label="Email"
                            >
                                📧
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-12 pt-8 border-t border-[var(--border-color)] text-center">
                    <p className="text-[var(--text-sec)] text-sm">
                        © {currentYear} {personalInfo.name}. Built with Next.js, TypeScript &
                        TailwindCSS.
                    </p>
                </div>
            </div>
        </footer>
    );
};
