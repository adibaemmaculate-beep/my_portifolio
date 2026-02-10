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
              I&apos;m a student at Dartmouth College studying Computer Science and Mathematics, 
              with a passion for building things and solving problems with code.
            </p>
            <p>
              I enjoy working on the full stack—from frontend frameworks like React to backend logic 
              in Java and Python—and I&apos;m always picking up new tools and concepts through coursework 
              and side projects.
            </p>
            <p>
              Beyond class, I like to stay involved: I&apos;ve been a calculus TA, a volunteer tutor, 
              and I lead technical workshops with STEAMINA for high school students. I also care 
              about writing clear, thoughtful code and testing my work.
            </p>
            <p>
              I love learning, building, and exploring where tech can make a difference.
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
