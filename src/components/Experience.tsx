export default function Experience() {
  const experiences = [
    {
      title: "Thayer School of Engineering, Dartmouth College",
      role: "Research / Teaching Role",
      period: "January 2025 – June 2025",
      points: [
        "Contributed to research and teaching initiatives in software engineering and computer science.",
        "Collaborated with faculty and students on technical projects.",
      ],
    },
    {
      title: "Dartmouth College",
      role: "Student",
      period: "Expected June 2028",
      points: [
        "Pursuing degree in Computer Science / Engineering.",
        "GPA: 3.8/4.0",
        "Relevant coursework: Data Structures and Algorithms, Software Design, and more.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          <span className="text-accent font-mono">02.</span> Experience
        </h2>
        <div className="space-y-12">
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className="group hover:bg-surface/50 rounded-lg p-6 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <h3 className="text-xl font-semibold text-text-primary">
                  {exp.title}
                </h3>
                <span className="text-accent text-sm font-mono">{exp.period}</span>
              </div>
              {exp.role && (
                <p className="text-accent-muted text-sm mb-4">{exp.role}</p>
              )}
              <ul className="space-y-2 text-text-muted">
                {exp.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-accent mt-1.5">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
