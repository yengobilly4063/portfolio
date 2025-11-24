"use client";

import React from "react";
import { personalInfo, contactInfo } from "@/data";
import { Button } from "./Button";
import { Section } from "./Section";

export const Hero: React.FC = () => {
    return (
        <Section className="min-h-screen flex items-center justify-center pt-16">
            <div className="text-center space-y-8 animate-fade-in">
                {/* Availability Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] text-[var(--text-sec)] text-sm">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                    {personalInfo.availability}
                </div>

                {/* Main Heading */}
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                    <span className="block text-[var(--text-prim)]">{personalInfo.name}</span>
                    <span className="block text-[var(--accent-prim)] mt-2">
                        {personalInfo.title}
                    </span>
                </h1>

                {/* Tagline */}
                <p className="text-xl sm:text-2xl text-[var(--text-sec)] max-w-3xl mx-auto">
                    {personalInfo.tagline}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold text-[var(--accent-prim)]">
                            {personalInfo.yearsOfExperience}+
                        </div>
                        <div className="text-[var(--text-sec)] mt-1">Years Experience</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-[var(--accent-prim)]">50+</div>
                        <div className="text-[var(--text-sec)] mt-1">Projects Completed</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-[var(--accent-prim)]">4</div>
                        <div className="text-[var(--text-sec)] mt-1">Companies</div>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap justify-center gap-4 pt-8">
                    <Button href="#projects" variant="primary" size="lg">
                        View My Work
                    </Button>
                    <Button href="#contact" variant="outline" size="lg">
                        Get In Touch
                    </Button>
                    <Button
                        href={contactInfo.github}
                        variant="secondary"
                        size="lg"
                        onClick={(e) => {
                            e.preventDefault();
                            window.open(contactInfo.github, "_blank");
                        }}
                    >
                        GitHub
                    </Button>
                </div>

                {/* Scroll Indicator */}
                <div className="pt-12 animate-bounce">
                    <a href="#about" className="text-[var(--accent-prim)]">
                        <svg
                            className="w-6 h-6 mx-auto"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </Section>
    );
};
