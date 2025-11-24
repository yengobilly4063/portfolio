import React from "react";
import { blogPosts } from "@/data";
import { Section } from "./Section";
import { Card } from "./Card";

export const Blog: React.FC = () => {
    const featuredPosts = blogPosts.filter((post) => post.featured);

    return (
        <Section id="blog" className="bg-[var(--background-secondary)]">
            <div className="space-y-12">
                {/* Section Header */}
                <div className="text-center space-y-4">
                    <h2 className="text-4xl sm:text-5xl font-bold text-[var(--text-prim)]">
                        Latest <span className="text-[var(--accent-prim)]">Articles</span>
                    </h2>
                    <p className="text-[var(--text-sec)] max-w-2xl mx-auto text-lg">
                        Sharing insights, experiences, and technical knowledge
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredPosts.map((post, index) => (
                        <Card key={index}>
                            <div className="space-y-4">
                                {/* Date & Read Time */}
                                <div className="flex items-center justify-between text-sm text-[var(--text-sec)]">
                                    <span>
                                        📅{" "}
                                        {new Date(post.date).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric",
                                        })}
                                    </span>
                                    <span>🕒 {post.readTime}</span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold text-[var(--text-prim)] hover:text-[var(--accent-prim)] transition-colors cursor-pointer">
                                    {post.title}
                                </h3>

                                {/* Excerpt */}
                                <p className="text-[var(--text-sec)] text-sm">{post.excerpt}</p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {post.tags.slice(0, 3).map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-2 py-1 text-xs rounded-md bg-[var(--accent-prim)]/10 text-[var(--accent-prim)] border border-[var(--accent-prim)]/30"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Read More */}
                                <button className="text-[var(--accent-prim)] text-sm font-semibold hover:underline">
                                    Read more →
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center">
                    <p className="text-[var(--text-sec)] italic">
                        More articles coming soon! Follow my journey on{" "}
                        <a
                            href="https://www.youtube.com/@xcodebill"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent-prim)] hover:underline"
                        >
                            YouTube
                        </a>
                    </p>
                </div>
            </div>
        </Section>
    );
};
