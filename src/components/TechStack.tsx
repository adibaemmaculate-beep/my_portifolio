export default function TechStack() {
  const technologies = [
    "JavaScript",
    "Java",
    "Python",
    "React",
    "TypeScript",
    "Node.js",
    "and more...",
  ];

  return (
    <div className="relative">
      <div className="bg-surface/80 border border-white/10 rounded-lg overflow-hidden shadow-xl">
        {/* Code editor header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-black/20">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-text-muted text-xs ml-4 font-mono">tech-stack</span>
        </div>
        <div className="p-6 font-mono text-sm">
          <div className="space-y-1">
            <div>
              <span className="text-text-muted pr-4">1</span>
              <span className="text-code">&lt;stack&gt;</span>
            </div>
            {technologies.map((tech, i) => (
              <div key={tech}>
                <span className="text-text-muted pr-4">{i + 2}</span>
                <span className="text-code">&lt;{tech}&gt;</span>
              </div>
            ))}
            <div>
              <span className="text-text-muted pr-4">{technologies.length + 2}</span>
              <span className="text-code">&lt;/stack&gt;</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
