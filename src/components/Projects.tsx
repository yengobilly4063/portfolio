import React from "react";
import { projects } from "@/data";
import { Section } from "./Section";
import { Card } from "./Card";
import { Button } from "./Button";

export const Projects: React.FC = () => {
    const featuredProjects = projects.filter((p) => p.featured);

    return (
        <Section id="projects">
            <div className="space-y-12">
                {/* Section Header */}
                <div className="text-center space-y-4">
                    <h2 className="text-4xl sm:text-5xl font-bold text-[var(--text-prim)]">
                        Featured <span className="text-[var(--accent-prim)]">Projects</span>
                    </h2>
                    <p className="text-[var(--text-sec)] max-w-2xl mx-auto text-lg">
                        Showcasing impactful solutions and innovative systems I've built
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {featuredProjects.map((project, index) => (
                        <Card key={index}>
                            <div className="space-y-4 h-full flex flex-col">
                                {/* Project Header */}
                                <div>
                                    <h3 className="text-2xl font-bold text-[var(--text-prim)] mb-2">
                                        {project.title}
                                    </h3>
                                    <p className="text-[var(--text-sec)]">{project.description}</p>
                                </div>

                                {/* Impact */}
                                <div className="p-3 rounded-lg bg-[var(--accent-prim)]/10 border border-[var(--accent-prim)]/30">
                                    <p className="text-sm text-[var(--accent-prim)] font-semibold">
                                        🎯 Impact: {project.impact}
                                    </p>
                                </div>

                                {/* Highlights */}
                                <div className="flex-grow">
                                    <h4 className="font-semibold text-[var(--text-prim)] mb-2">
                                        Highlights:
                                    </h4>
                                    <ul className="space-y-1">
                                        {project.highlights.map((highlight, i) => (
                                            <li
                                                key={i}
                                                className="text-sm text-[var(--text-sec)] pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[var(--accent-prim)]"
                                            >
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Technologies */}
                                <div>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 6).map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-2 py-1 text-xs rounded-md bg-[var(--background)] text-[var(--text-sec)] border border-[var(--border-color)]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                {(project.liveUrl || project.githubUrl) && (
                                    <div className="flex gap-3 pt-2">
                                        {project.liveUrl && (
                                            <Button
                                                href={project.liveUrl}
                                                variant="primary"
                                                size="sm"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    window.open(project.liveUrl, "_blank");
                                                }}
                                            >
                                                Live Demo
                                            </Button>
                                        )}
                                        {project.githubUrl && (
                                            <Button
                                                href={project.githubUrl}
                                                variant="outline"
                                                size="sm"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    window.open(project.githubUrl, "_blank");
                                                }}
                                            >
                                                GitHub
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
};
