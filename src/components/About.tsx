import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          <span className="text-accent font-mono">01.</span> About Me
        </h2>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4 text-text-muted leading-relaxed">
            <p>
              I&apos;m an experienced Software Engineer with a strong foundation in programming 
              and a passion for building elegant UIs and crafting great APIs.
            </p>
            <p>
              On the frontend, I use frameworks like React.js and Vue.js to consume APIs and 
              build scalable applications. On the backend, I&apos;m skilled in building RESTful 
              APIs, implementing continuous integration and delivery using GitHub Actions and 
              Circle CI.
            </p>
            <p>
              I&apos;m an avid fan of test-driven development and I believe that no feature is 
              complete unless it is adequately tested.
            </p>
            <p>
              I love programming, learning new technologies, and everything in-between.
            </p>
          </div>
          <div className="relative">
            <div className="relative bg-surface/80 border border-white/10 rounded-lg overflow-hidden shadow-xl aspect-[4/5] max-w-sm mx-auto lg:mx-0">
              <Image
                src="/IMG_3446.jpg"
                alt="Emmaculate Adiba"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 384px, 320px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
