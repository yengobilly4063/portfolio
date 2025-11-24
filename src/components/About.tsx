import React from "react";
import { personalInfo, competencies } from "@/data";
import { Section } from "./Section";
import { Card } from "./Card";

export const About: React.FC = () => {
    return (
        <Section id="about">
            <div className="space-y-12">
                {/* Section Header */}
                <div className="text-center space-y-4">
                    <h2 className="text-4xl sm:text-5xl font-bold text-[var(--text-prim)]">
                        About <span className="text-[var(--accent-prim)]">Me</span>
                    </h2>
                    <p className="text-[var(--text-sec)] max-w-3xl mx-auto text-lg">
                        {personalInfo.bio}
                    </p>
                </div>

                {/* Core Competencies Grid */}
                <div>
                    <h3 className="text-2xl font-bold text-[var(--text-prim)] mb-8 text-center">
                        Core Competencies
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {competencies.map((competency, index) => (
                            <Card key={index}>
                                <div className="space-y-4">
                                    <div className="text-4xl">{competency.icon}</div>
                                    <h4 className="text-xl font-semibold text-[var(--text-prim)]">
                                        {competency.title}
                                    </h4>
                                    <p className="text-[var(--text-sec)]">
                                        {competency.description}
                                    </p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};
