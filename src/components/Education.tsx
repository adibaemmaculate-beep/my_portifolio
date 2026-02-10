export default function Education() {
  const education = [
    {
      title: "Dartmouth College",
      location: "Hanover, NH",
      role: "Bachelor of Arts, Major in Computer Science & Mathematics",
      period: "Expected June 2028",
      points: [
        "GPA: 3.8/4.0",
        "Relevant coursework: Data Structures and Algorithms, Object-oriented programming, Software Design and Implementation",
        "Honors/Awards: Dartmouth King Scholar, First Year Research in Engineering Experience (FYREE) awardee",
      ],
    },
    {
      title: "African Science Academy",
      location: "Ghana-Tema",
      role: "",
      period: "June 2024",
      points: [
        "GPA: 4.00",
        "Honors/Awards: Most Disciplined Student",
        "Activities: ASA Robotics Club, Badminton team",
      ],
    },
    {
      title: "Bolgatanga Girls Senior High School",
      location: "Ghana-Bolgatanga",
      role: "",
      period: "August 2022",
      points: [
        "GPA: 4.00",
        "Honors/Awards: Overall Best Graduating Student",
        "Activities: National Science and Math Quiz Contestant, Peer Tutor",
      ],
    },
  ];

  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          <span className="text-accent font-mono">02.</span> Education
        </h2>
        <div className="space-y-12">
          {education.map((edu) => (
            <div
              key={edu.title}
              className="group hover:bg-surface/50 rounded-lg p-6 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <h3 className="text-xl font-semibold text-text-primary">
                  {edu.title}
                </h3>
                <span className="text-accent text-sm font-mono">{edu.period}</span>
              </div>
              {(edu.role || edu.location) && (
                <p className="text-accent-muted text-sm mb-4">
                  {[edu.role, edu.location].filter(Boolean).join(" · ")}
                </p>
              )}
              <ul className="space-y-2 text-text-muted">
                {edu.points.map((point) => (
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
