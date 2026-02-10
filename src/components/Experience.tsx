export default function Experience() {
  const experiences = [
    {
      title: "Thayer School of Engineering, Dartmouth College",
      role: "FYREE Intern",
      period: "January 2025 – June 2025",
      points: [
        "Developed an augmented-reality town-planning prototype enabling interactive exploration of infrastructure and spatial data.",
        "Translated conceptual designs into functional engineering features through iterative prototyping.",
      ],
    },
    {
      title: "Dartmouth Academic Skills Center, Dartmouth College",
      role: "Calculus Teaching Assistant",
      period: "September 2025 – November 2025",
      points: [
        "Led structured problem-solving sessions emphasizing analytical reasoning and logical decomposition.",
        "Provided one-on-one academic support by diagnosing conceptual gaps and guiding rigorous solutions.",
      ],
    },
    {
      title: "STEAMINA, Ghana",
      role: "Director of Technical Facilitations",
      period: "March 2025 – Present",
      points: [
        "Direct hands-on robotics and engineering workshops for high school students from across Africa.",
        "Lead building sessions, mentor facilitators and ensure smooth delivery of technical STEM content through proper curriculum building.",
      ],
    },
    {
      title: "African Science Academy Robotics Club, Ghana",
      role: "Project Coordinator and Club President",
      period: "August 2023 – June 2024",
      points: [
        "Facilitated brainstorming sessions and delegated tasks based on team members' strengths, promoting an inclusive and productive environment.",
        "Spearheaded two creative solutions, MediBot and Eco-PowerBot, to address challenges of hospital congestion and waste recycling respectively.",
      ],
    },
    {
      title: "Evangelical Presbyterian Church School, Ghana",
      role: "Volunteer Tutor",
      period: "January 2023 – August 2023",
      points: [
        "Taught mathematics and IT to junior high school students.",
        "Organized one-on-one and group instruction in core subjects for final-year students preparing for their final exams.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          <span className="text-accent font-mono">03.</span> Experience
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
