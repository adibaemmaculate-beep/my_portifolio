import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import AnimatedSection from "@/components/AnimatedSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <AnimatedSection>
        <About />
      </AnimatedSection>
      <AnimatedSection>
        <Education />
      </AnimatedSection>
      <AnimatedSection>
        <Experience />
      </AnimatedSection>
      <AnimatedSection>
        <Work />
      </AnimatedSection>
      <AnimatedSection>
        <Blog />
      </AnimatedSection>
      <AnimatedSection>
        <Contact />
      </AnimatedSection>
      <footer className="py-8 px-6 text-center text-text-muted text-sm border-t border-white/5">
        <p>Designed & Built by Emmaculate Adiba</p>
      </footer>
    </main>
  );
}
