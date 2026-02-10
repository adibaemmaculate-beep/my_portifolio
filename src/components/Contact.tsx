import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          <span className="text-accent font-mono">06.</span> Contact Me
        </h2>
        <div className="max-w-2xl">
          <p className="text-text-muted text-lg mb-8">
            I&apos;m always open to new opportunities and interesting conversations. 
            Feel free to reach out!
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-accent font-mono">email:</span>
              <Link
                href="mailto:emmaculate.w.adiba.28@dartmouth.edu"
                className="text-text-primary hover:text-accent transition-colors"
              >
                emmaculate.w.adiba.28@dartmouth.edu
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-accent font-mono">phone:</span>
              <Link
                href="tel:603-349-9250"
                className="text-text-primary hover:text-accent transition-colors"
              >
                603-349-9250
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-accent font-mono">location:</span>
              <span className="text-text-muted">Hanover, NH</span>
            </div>
            <div className="flex gap-6 mt-8">
              <SocialLinks showLabels />
            </div>

            {/* Skills & Certifications */}
            <div className="mt-16 pt-16 border-t border-white/10">
              <h3 className="text-xl font-semibold text-text-primary mb-6">
                Skills & Certifications
              </h3>
              <div className="grid sm:grid-cols-2 gap-6 text-text-muted">
                <div>
                  <p className="font-medium text-text-primary mb-1">Computer</p>
                  <p className="text-sm">JavaScript, Java, Python, React, TypeScript, Node.js, Data Structures</p>
                </div>
                <div>
                  <p className="font-medium text-text-primary mb-1">Quantitative Tools</p>
                  <p className="text-sm">Statistical analysis, Data modeling</p>
                </div>
                <div>
                  <p className="font-medium text-text-primary mb-1">Core Strengths</p>
                  <p className="text-sm">Problem-solving, Test-driven development, API design</p>
                </div>
                <div>
                  <p className="font-medium text-text-primary mb-1">Languages</p>
                  <p className="text-sm">English</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
