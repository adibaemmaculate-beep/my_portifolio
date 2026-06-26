"use client";

export default function TechStack({ technologies }: { technologies: string[] }) {
  return (
    <div className="relative w-full">
      <div className="bg-surface/80 border border-border-color rounded-xl overflow-hidden shadow-2xl shadow-accent/5">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border-color bg-black/20">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-text-muted text-xs ml-4 font-mono">tech-stack</span>
        </div>
        <div className="p-5 md:p-6 font-mono text-sm leading-relaxed">
          <div className="space-y-0.5">
            <div>
              <span className="text-text-muted/60 pr-3 select-none">1</span>
              <span className="text-code">&lt;stack&gt;</span>
            </div>
            {technologies.map((tech, i) => (
              <div key={tech}>
                <span className="text-text-muted/60 pr-3 select-none">{i + 2}</span>
                <span className="text-code">&lt;{tech}&gt;</span>
              </div>
            ))}
            <div>
              <span className="text-text-muted/60 pr-3 select-none">
                {technologies.length + 2}
              </span>
              <span className="text-code">&lt;/stack&gt;</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
