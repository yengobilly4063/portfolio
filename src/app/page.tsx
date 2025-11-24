import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
    return (
        <>
            {/* Gradient Background Effect */}
            <div className="gradient-bg" />

            {/* Main Content */}
            <div className="relative z-10">
                <Navigation />
                <main>
                    <Hero />
                    <About />
                    <Experience />
                    <Skills />
                    <Projects />
                    <Blog />
                    <Contact />
                </main>
                <Footer />
            </div>
        </>
    );
}
