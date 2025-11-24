"use client";

import React, { useState, useEffect } from "react";
import { navigationItems, personalInfo } from "@/data";

export const Navigation: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [theme, setTheme] = useState<"dark" | "light">(() => {
        // Initialize from localStorage on mount
        if (typeof window !== "undefined") {
            const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
            return savedTheme || "dark";
        }
        return "dark";
    });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Sync theme to DOM whenever it changes
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
    };

    const handleNavClick = (href: string) => {
        setMobileMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b border-[var(--border-color)]/80 flex justify-center ${
                scrolled ? "backdrop-blur-md bg-[var(--background)]/80 shadow-lg" : ""
            }`}
        >
            <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <a href="#" className="text-2xl font-bold text-[var(--accent-prim)]">
                        {personalInfo.initials}
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex gap-2 items-center space-x-8">
                        {navigationItems.map((item) => (
                            <button
                                key={item.href}
                                onClick={() => handleNavClick(item.href)}
                                className="text-[var(--text-sec)] hover:text-[var(--accent-prim)] transition-colors duration-300"
                            >
                                {item.label}
                            </button>
                        ))}

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? "🌞" : "🌙"}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4 gap-1">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)]"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? "🌞" : "🌙"}
                        </button>
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-[var(--text-prim)]"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {mobileMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 w-full md:hidden backdrop-blur-md bg-[var(--background)]/95 border-t border-[var(--border-color)]">
                    <div className="flex flex-col items-center">
                        {navigationItems.map((item) => (
                            <button
                                key={item.href}
                                onClick={() => handleNavClick(item.href)}
                                className="block w-full text-center py-2 text-[var(--text-sec)] hover:text-[var(--accent-prim)] transition-colors duration-300 hover:bg-[var(--accent-prim)]/10 hover:text-[var(--accent-prim)]"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};
