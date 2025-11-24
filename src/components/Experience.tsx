"use client";

import React, { useState } from "react";
import { experiences } from "@/data";
import { Section } from "./Section";
import { Card } from "./Card";

export const Experience: React.FC = () => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

    return (
        <Section id="experience">
            <div className="space-y-12">
                {/* Section Header */}
                <div className="text-center space-y-4">
                    <h2 className="text-4xl sm:text-5xl font-bold text-[var(--text-prim)]">
                        Professional <span className="text-[var(--accent-prim)]">Journey</span>
                    </h2>
                    <p className="text-[var(--text-sec)] max-w-2xl mx-auto text-lg">
                        My career path across innovative companies and challenging projects
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative space-y-8">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-[var(--border-color)] transform md:-translate-x-1/2"></div>

                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className={`relative flex items-center ${
                                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                            }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-[var(--accent-prim)] rounded-full transform -translate-x-1/2 md:-translate-x-1/2 border-4 border-[var(--background)] z-10"></div>

                            {/* Content */}
                            <div className="w-full md:w-1/2 pl-8 md:pl-0 md:pr-12">
                                <Card hover={false}>
                                    <div className="space-y-4">
                                        {/* Header */}
                                        <div
                                            className="cursor-pointer"
                                            onClick={() =>
                                                setExpandedIndex(
                                                    expandedIndex === index ? null : index
                                                )
                                            }
                                        >
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h3 className="text-xl font-bold text-[var(--text-prim)]">
                                                        {exp.position}
                                                    </h3>
                                                    <p className="text-[var(--accent-prim)] font-semibold">
                                                        {exp.company}
                                                    </p>
                                                    <p className="text-sm text-[var(--text-sec)] mt-1">
                                                        {exp.period} • {exp.type} • {exp.location}
                                                    </p>
                                                </div>
                                                <button className="text-[var(--accent-prim)] text-2xl">
                                                    {expandedIndex === index ? "−" : "+"}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Expanded Content */}
                                        {expandedIndex === index && (
                                            <div className="space-y-4 pt-4 border-t border-[var(--border-color)] animate-fade-in">
                                                <p className="text-[var(--text-sec)] text-sm italic">
                                                    {exp.description}
                                                </p>
                                                <div>
                                                    <h4 className="font-semibold text-[var(--text-prim)] mb-2">
                                                        Key Achievements:
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {exp.achievements.map((achievement, i) => (
                                                            <li
                                                                key={i}
                                                                className="text-sm text-[var(--text-sec)] pl-4 relative before:content-['▹'] before:absolute before:left-0 before:text-[var(--accent-prim)]"
                                                            >
                                                                {achievement}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-[var(--text-prim)] mb-2">
                                                        Technologies:
                                                    </h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {exp.technologies.map((tech, i) => (
                                                            <span
                                                                key={i}
                                                                className="px-3 py-1 text-xs rounded-full bg-[var(--accent-prim)]/10 text-[var(--accent-prim)] border border-[var(--accent-prim)]/30"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
