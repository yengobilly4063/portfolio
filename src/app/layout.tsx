import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Yengo Bill Arnold Achwe | Senior Software Engineer",
    description:
        "Senior Software Engineer with 7+ years of experience building scalable cloud-native systems. Specialized in full-stack development, microservices architecture, and performance optimization.",
    keywords: [
        "Senior Software Engineer",
        "Full Stack Developer",
        "React",
        "Next.js",
        "Node.js",
        "TypeScript",
        "AWS",
        "Microservices",
    ],
    authors: [{ name: "Yengo Bill Arnold Achwe" }],
    openGraph: {
        title: "Yengo Bill Arnold Achwe | Senior Software Engineer",
        description:
            "Senior Software Engineer with 7+ years of experience building scalable cloud-native systems.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
