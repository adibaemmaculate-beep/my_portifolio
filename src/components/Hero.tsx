import TechStack from "./TechStack";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 relative">
      {/* Left sidebar - social links (desktop only) */}
      <div className="hidden lg:flex flex-col items-center fixed left-6 bottom-0 gap-6">
        <SocialLinks vertical />
        <div className="w-px h-24 bg-text-muted/30" />
      </div>
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent font-mono text-sm mb-4">Hi, my name is</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
              I&apos;m Emmaculate Adiba.
            </h1>
            <p className="text-xl text-text-muted max-w-xl leading-relaxed mb-6">
              I&apos;m a student at{" "}
              <span className="text-accent">Dartmouth College</span> studying Computer Science 
              and Mathematics. I love building software, from algorithms and data pipelines to 
              web apps, and I&apos;m always learning something new.
            </p>
            <p className="text-text-muted italic mb-8">
              The world is better with great code in it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <a
                href="#contact"
                className="inline-block text-accent border border-accent px-6 py-3 rounded hover:bg-accent/10 transition-colors text-center"
              >
                Get in touch
              </a>
              <div className="flex gap-4 lg:hidden">
                <SocialLinks />
              </div>
            </div>
          </div>
          <TechStack />
        </div>
      </div>
    </section>
  );
}
