import React from "react";
import { skillCategories } from "@/data";
import { Section } from "./Section";
import { Card } from "./Card";

export const Skills: React.FC = () => {
    return (
        <Section id="skills" className="bg-[var(--background-secondary)]">
            <div className="space-y-12">
                {/* Section Header */}
                <div className="text-center space-y-4">
                    <h2 className="text-4xl sm:text-5xl font-bold text-[var(--text-prim)]">
                        Tech <span className="text-[var(--accent-prim)]">Arsenal</span>
                    </h2>
                    <p className="text-[var(--text-sec)] max-w-2xl mx-auto text-lg">
                        Technologies and tools I use to bring ideas to life
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <Card key={index}>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-[var(--accent-prim)]">
                                    {category.category}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1.5 text-sm rounded-lg bg-[var(--background)] text-[var(--text-prim)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] hover:scale-105 transition-all cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
};
