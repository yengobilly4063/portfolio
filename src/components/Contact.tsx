"use client";

import React, { useState } from "react";
import { contactInfo, personalInfo } from "@/data";
import { Section } from "./Section";
import { Card } from "./Card";
import { Button } from "./Button";

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Implement form submission logic here
        const mailtoLink = `mailto:${contactInfo.email}?subject=Portfolio Contact from ${formData.name}&body=${formData.message}%0D%0A%0D%0AFrom: ${formData.email}`;
        window.location.href = mailtoLink;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <Section id="contact">
            <div className="space-y-12">
                {/* Section Header */}
                <div className="text-center space-y-4">
                    <h2 className="text-4xl sm:text-5xl font-bold text-[var(--text-prim)]">
                        Get In <span className="text-[var(--accent-prim)]">Touch</span>
                    </h2>
                    <p className="text-[var(--text-sec)] max-w-2xl mx-auto text-lg">
                        Let&apos;s discuss your project or just say hi!
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Contact Information */}
                    <div className="space-y-6">
                        <Card hover={false}>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-[var(--text-prim)] mb-4">
                                        Contact Information
                                    </h3>
                                    <p className="text-[var(--text-sec)]">
                                        Feel free to reach out through any of these channels
                                    </p>
                                </div>

                                {/* Email */}
                                <div className="flex items-start space-x-4">
                                    <div className="text-2xl">📧</div>
                                    <div>
                                        <p className="font-semibold text-[var(--text-prim)]">
                                            Email
                                        </p>
                                        <a
                                            href={`mailto:${contactInfo.email}`}
                                            className="text-[var(--accent-prim)] hover:underline"
                                        >
                                            {contactInfo.email}
                                        </a>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-start space-x-4">
                                    <div className="text-2xl">📞</div>
                                    <div>
                                        <p className="font-semibold text-[var(--text-prim)]">
                                            Phone
                                        </p>
                                        <a
                                            href={`tel:${contactInfo.phone}`}
                                            className="text-[var(--accent-prim)] hover:underline"
                                        >
                                            {contactInfo.phone}
                                        </a>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-start space-x-4">
                                    <div className="text-2xl">📍</div>
                                    <div>
                                        <p className="font-semibold text-[var(--text-prim)]">
                                            Location
                                        </p>
                                        <p className="text-[var(--text-sec)]">
                                            {personalInfo.location}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Social Links */}
                        <Card hover={false}>
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-[var(--text-prim)]">
                                    Connect With Me
                                </h3>
                                <div className="flex flex-wrap gap-4">
                                    <a
                                        href={contactInfo.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                                    >
                                        <span>🔗</span>
                                        <span>LinkedIn</span>
                                    </a>
                                    <a
                                        href={contactInfo.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                                    >
                                        <span>👨‍💻</span>
                                        <span>GitHub</span>
                                    </a>
                                    <a
                                        href={contactInfo.youtube}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--border-color)] hover:border-[var(--accent-prim)] transition-all"
                                    >
                                        <span>🎥</span>
                                        <span>YouTube</span>
                                    </a>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <Card hover={false}>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <h3 className="text-2xl font-bold text-[var(--text-prim)] mb-4">
                                Send a Message
                            </h3>

                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-semibold text-[var(--text-prim)] mb-2"
                                >
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--border-color)] text-[var(--text-prim)] focus:border-[var(--accent-prim)] focus:outline-none transition-colors"
                                    placeholder="Your name"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-[var(--text-prim)] mb-2"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--border-color)] text-[var(--text-prim)] focus:border-[var(--accent-prim)] focus:outline-none transition-colors"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-semibold text-[var(--text-prim)] mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--border-color)] text-[var(--text-prim)] focus:border-[var(--accent-prim)] focus:outline-none transition-colors resize-none"
                                    placeholder="Your message..."
                                />
                            </div>

                            {/* Submit Button */}
                            <Button type="submit" variant="primary" size="lg" className="w-full">
                                Send Message 🚀
                            </Button>
                        </form>
                    </Card>
                </div>
            </div>
        </Section>
    );
};
