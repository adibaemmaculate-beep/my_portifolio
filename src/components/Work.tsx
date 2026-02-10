import Link from "next/link";

type Project = {
  title: string;
  period: string;
  description: string;
  points: string[];
  tags: string[];
  github?: string;
  live?: string;
};

export default function Work() {
  const projects: Project[] = [
    {
      title: "Emergency Resource Allocator (Java)",
      period: "2025",
      description: "A decision-support system to allocate constrained resources to incidents based on severity and availability.",
      points: [
        "Designed a system that models real-world entities using object-oriented design and implements priority-based allocation logic.",
        "Produced clear deployment plans highlighting tradeoffs when demand exceeds capacity.",
        "Optimized allocation decisions under constrained resources, similar to risk-reward tradeoffs in competitive environments.",
      ],
      tags: ["Java", "Algorithms", "Data Structures", "OOP"],
    },
    {
      title: "Data Cleaning and Validation Pipeline (Python)",
      period: "2025",
      description: "An end-to-end data preprocessing pipeline to clean, validate, and summarize messy real-world datasets.",
      points: [
        "Built using Python's standard library to clean, validate, and summarize datasets.",
        "Prepared high-integrity datasets suitable for downstream statistical analysis and modeling.",
        "Generated transparent data-quality reports to support operational and decision-making workflows.",
      ],
      tags: ["Python", "Data Preprocessing", "Data Validation"],
    },
    {
      title: "Portfolio Website",
      period: "2025",
      description: "Personal portfolio built with Next.js, featuring modern design and responsive layout.",
      points: [
        "Built with Next.js, TypeScript, and Tailwind CSS.",
        "Fully responsive design with dark theme and smooth animations.",
      ],
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      // Add your repo URL when ready: github: "https://github.com/adibaemmaculate-beep/my_portifolio",
    },
  ];

  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          <span className="text-accent font-mono">04.</span> Work
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group block bg-surface/50 border border-white/10 rounded-lg p-6 hover:border-accent/50 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted hover:text-accent transition-colors"
                      aria-label="View on GitHub"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  )}
                  {project.live && (
                    <Link
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted hover:text-accent transition-colors"
                      aria-label="View live site"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </Link>
                  )}
                </div>
                <span className="text-accent text-sm font-mono">{project.period}</span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-text-muted text-sm mb-4">{project.description}</p>
              <ul className="space-y-1 text-text-muted text-sm mb-4">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-accent">▹</span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-accent font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
