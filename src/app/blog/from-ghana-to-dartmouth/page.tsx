import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "From Ghana to Dartmouth | Emmaculate Adiba",
  description:
    "Why I chose Computer Science and Mathematics — reflections on robotics, research, mentorship, and building technology with real-world impact.",
};

const tags = [
  "ComputerScience",
  "Mathematics",
  "Dartmouth",
  "Technology",
  "PersonalJourney",
];

export default function FromGhanaToDartmouthPost() {
  return (
    <main className="min-h-screen pt-24 pb-20 px-4">
      <article className="blog-article max-w-3xl mx-auto">
        <header className="blog-article-header">
          <Link href="/#blog" className="blog-back-link">
            <span aria-hidden>←</span> Back to Thoughts &amp; Insights
          </Link>

          <p className="blog-article-label font-mono">essay / personal</p>

          <h1 className="blog-article-title">
            From Ghana to Dartmouth: Why I Chose Computer Science and Mathematics
          </h1>

          <div className="blog-article-meta">
            <span>Published: June 2026</span>
            <span className="blog-meta-dot" aria-hidden>
              ·
            </span>
            <span>Reading Time: 4 min</span>
          </div>

          <div className="blog-tags">
            {tags.map((tag) => (
              <span key={tag} className="blog-tag">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <div className="blog-article-body">
          <p className="blog-lead">
            Long before I wrote my first line of code, I was captivated by difficult problems.
            Whether it was competing in mathematics competitions, building robotics projects, or
            leading science teams in Ghana, I was drawn to challenges that required curiosity,
            persistence, and creativity.
          </p>

          <p>
            I still remember standing in a robotics workshop at the African Science Academy,
            watching a machine we had spent weeks designing finally work. It wasn&apos;t perfect,
            and there was still a long list of things to improve, but in that moment I learned
            something important: <strong>ideas become powerful when you can build them.</strong>
          </p>

          <p>That realization eventually led me to Computer Science and Mathematics.</p>

          <p>
            When people ask why I chose these fields, the simple answer is that I enjoy solving
            problems. The longer answer is that I love the process of transforming ideas into
            systems that can create real impact. Mathematics teaches me how to think rigorously,
            while computer science gives me the tools to turn that thinking into something
            tangible.
          </p>

          <p>
            Growing up in Ghana, I was fortunate to be surrounded by opportunities that challenged
            me to think beyond the classroom. At the African Science Academy, I became involved
            in robotics, served as Student Body President, and participated in science and
            mathematics competitions. These experiences taught me leadership, resilience, and the
            value of collaboration. More importantly, they showed me that technology is most
            meaningful when it helps people solve real problems.
          </p>

          <p>
            Today, I study Computer Science and Mathematics at{" "}
            <span className="text-accent">Dartmouth College</span>, where I continue to explore the
            intersection of technology, innovation, and impact.
          </p>

          <p>
            One of the things I love most about computer science is its versatility. The same
            principles that power a simple application can also be used to build artificial
            intelligence systems, optimize transportation networks, analyze financial markets, or
            create tools that help communities make better decisions. The possibilities are almost
            limitless.
          </p>

          <p>
            Since arriving at Dartmouth, I have had the opportunity to explore those possibilities
            through research, coursework, and hands-on projects. As a FYREE Research Intern, I
            worked on an augmented reality town-planning platform that helps communities visualize
            future development projects before construction begins. The experience introduced me to
            the challenges of designing technology for real users and reinforced the importance of
            building solutions that are both innovative and practical.
          </p>

          <p>
            More recently, I participated in the Technigala AI Competition, where my team was
            honored with the <strong>AI for Real-World Impact Award</strong>. While receiving the
            award was exciting, what mattered most was the reminder that technology has the
            greatest value when it addresses meaningful challenges beyond the classroom.
          </p>

          <p>
            Outside of technical work, I have also spent time mentoring students, tutoring
            mathematics, and supporting first-generation students. Teaching has become one of the
            most rewarding parts of my journey. Explaining a difficult concept to someone else
            often deepens my own understanding, and helping others succeed reminds me of the
            mentors who invested their time and energy in me.
          </p>

          <p>
            As I continue my studies, I am particularly interested in software engineering,
            artificial intelligence, quantitative finance, and emerging technologies. I enjoy
            building systems, learning new concepts, and exploring how mathematics, data, and
            computation can be used to solve meaningful problems.
          </p>

          <p>
            This blog is a place where I plan to document that journey. Some posts will focus on
            technical concepts, projects, and research. Others will explore leadership,
            mentorship, and lessons learned along the way. My hope is that these reflections will
            be useful to anyone pursuing a similar path—or simply curious about technology and its
            potential to create positive change.
          </p>

          <p>
            From Ghana to Dartmouth, the common thread throughout my journey has been a love for
            learning and a desire to create meaningful impact. I don&apos;t know exactly where
            technology will take me next, but I know I&apos;ll continue building, exploring, and
            sharing what I learn along the way.
          </p>

          <p className="blog-closing">There is always another problem to solve.</p>
        </div>

        <footer className="blog-article-footer">
          <p className="blog-signature">— Emmaculate Adiba</p>
          <Link href="/#contact" className="blog-cta">
            Get in touch →
          </Link>
        </footer>
      </article>
    </main>
  );
}
