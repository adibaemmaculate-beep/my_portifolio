"use client";

import { useState, useEffect, useCallback } from "react";
import type { SiteContent } from "@/lib/content";

// ─── Helpers ────────────────────────────────────────────────
function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// ─── Section tab names ──────────────────────────────────────
const SECTIONS = [
  { key: "hero", label: "Hero" },
  { key: "about", label: "About" },
  { key: "education", label: "Education" },
  { key: "experience", label: "Experience" },
  { key: "work", label: "Projects" },
  { key: "awards", label: "Awards" },
  { key: "leadership", label: "Leadership" },
  { key: "blog", label: "Blog" },
  { key: "contact", label: "Contact" },
  { key: "social", label: "Social Links" },
  { key: "meta", label: "Site Meta" },
] as const;

type SectionKey = (typeof SECTIONS)[number]["key"];

// ─── Main component ─────────────────────────────────────────
export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [activeTab, setActiveTab] = useState<SectionKey>("hero");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // ── Auth ──
  const handleLogin = async () => {
    setLoginError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      const { token: t } = await res.json();
      setToken(t);
      sessionStorage.setItem("admin_token", t);
    } else {
      setLoginError("Wrong password");
    }
  };

  // ── Load content ──
  const loadContent = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/content");
    if (res.ok) {
      setContent(await res.json());
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("admin_token");
    if (saved) setToken(saved);
  }, []);

  useEffect(() => {
    if (token) loadContent();
  }, [token, loadContent]);

  // ── Save section ──
  const saveSection = async (section: SectionKey) => {
    if (!content || !token) return;
    setSaving(true);
    setSaveMsg("");
    const res = await fetch("/api/content", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        section,
        data: content[section],
      }),
    });
    setSaving(false);
    setSaveMsg(res.ok ? "Saved ✓" : "Error saving");
    setTimeout(() => setSaveMsg(""), 3000);
  };

  // ── Generic updater ──
  const update = <K extends keyof SiteContent>(
    section: K,
    updater: (prev: SiteContent[K]) => SiteContent[K]
  ) => {
    setContent((prev) => {
      if (!prev) return prev;
      const clone = deepClone(prev);
      clone[section] = updater(clone[section]);
      return clone;
    });
  };

  // ─── Login gate ────────────────────────────────────────────
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 w-full max-w-sm shadow-xl">
          <h1 className="text-2xl font-bold text-white mb-6 text-center">
            Admin Login
          </h1>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full mb-4 px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-teal-400 outline-none"
          />
          {loginError && (
            <p className="text-red-400 text-sm mb-3">{loginError}</p>
          )}
          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-lg bg-teal-500 text-gray-950 font-semibold hover:bg-teal-400 transition-colors"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  if (loading || !content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        Loading content...
      </div>
    );
  }

  // ─── Dashboard ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-teal-400">Portfolio Admin</h1>
          <div className="flex items-center gap-4">
            {saveMsg && (
              <span className={`text-sm ${saveMsg.includes("✓") ? "text-teal-400" : "text-red-400"}`}>
                {saveMsg}
              </span>
            )}
            <button
              onClick={() => saveSection(activeTab)}
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-teal-500 text-gray-950 font-medium hover:bg-teal-400 transition-colors disabled:opacity-50 text-sm"
            >
              {saving ? "Saving..." : `Save ${SECTIONS.find((s) => s.key === activeTab)?.label}`}
            </button>
            <button
              onClick={() => {
                setToken(null);
                sessionStorage.removeItem("admin_token");
              }}
              className="text-gray-400 hover:text-white text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        {/* Sidebar tabs */}
        <nav className="w-48 flex-shrink-0 space-y-1">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveTab(s.key)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${
                activeTab === s.key
                  ? "bg-teal-500/10 text-teal-400 font-medium"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>

        {/* Content area */}
        <div className="flex-1 min-w-0">
          {activeTab === "hero" && <HeroEditor content={content} update={update} />}
          {activeTab === "about" && <AboutEditor content={content} update={update} />}
          {activeTab === "education" && <EducationEditor content={content} update={update} />}
          {activeTab === "experience" && <ExperienceEditor content={content} update={update} />}
          {activeTab === "work" && <WorkEditor content={content} update={update} />}
          {activeTab === "awards" && <AwardsEditor content={content} update={update} />}
          {activeTab === "leadership" && <LeadershipEditor content={content} update={update} />}
          {activeTab === "blog" && <BlogEditor content={content} update={update} />}
          {activeTab === "contact" && <ContactEditor content={content} update={update} />}
          {activeTab === "social" && <SocialEditor content={content} update={update} />}
          {activeTab === "meta" && <MetaEditor content={content} update={update} />}
        </div>
      </div>
    </div>
  );
}

// ─── Shared UI ──────────────────────────────────────────────
type EditorProps = {
  content: SiteContent;
  update: <K extends keyof SiteContent>(
    section: K,
    updater: (prev: SiteContent[K]) => SiteContent[K]
  ) => void;
};

function Field({
  label,
  value,
  onChange,
  multiline = false,
  placeholder = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-teal-400 outline-none resize-y text-sm"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-teal-400 outline-none text-sm"
        />
      )}
    </div>
  );
}

function Card({
  children,
  title,
  onRemove,
}: {
  children: React.ReactNode;
  title?: string;
  onRemove?: () => void;
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
      {(title || onRemove) && (
        <div className="flex items-center justify-between">
          {title && <h4 className="text-sm font-semibold text-white">{title}</h4>}
          {onRemove && (
            <button
              onClick={onRemove}
              className="text-red-400 hover:text-red-300 text-xs"
            >
              Remove
            </button>
          )}
        </div>
      )}
      {children}
    </div>
  );
}

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="w-full py-3 rounded-lg border-2 border-dashed border-gray-700 text-gray-400 hover:border-teal-500 hover:text-teal-400 transition-colors text-sm"
    >
      + {label}
    </button>
  );
}

function PointsList({
  label = "Bullet Points",
  points,
  onChange,
}: {
  label?: string;
  points: string[];
  onChange: (pts: string[]) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
        {label}
      </label>
      {points.map((pt, i) => (
        <div key={i} className="flex gap-2">
          <input
            type="text"
            value={pt}
            onChange={(e) => {
              const copy = [...points];
              copy[i] = e.target.value;
              onChange(copy);
            }}
            className="flex-1 px-3 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-teal-400 outline-none text-sm"
          />
          <button
            onClick={() => onChange(points.filter((_, j) => j !== i))}
            className="text-red-400 hover:text-red-300 px-2 text-sm"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        onClick={() => onChange([...points, ""])}
        className="text-teal-400 text-xs hover:underline"
      >
        + Add point
      </button>
    </div>
  );
}

// ─── Section Editors ────────────────────────────────────────

function HeroEditor({ content, update }: EditorProps) {
  const h = content.hero;
  const set = (partial: Partial<typeof h>) =>
    update("hero", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Hero Section</h2>
      <Card>
        <Field label="Greeting" value={h.greeting} onChange={(v) => set({ greeting: v })} />
        <Field label="Name" value={h.name} onChange={(v) => set({ name: v })} />
        <Field
          label="Description (use <accent>text</accent> for highlights)"
          value={h.description}
          onChange={(v) => set({ description: v })}
          multiline
        />
        <Field
          label="Secondary Description"
          value={h.secondaryDescription}
          onChange={(v) => set({ secondaryDescription: v })}
          multiline
        />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Primary CTA Text" value={h.ctaPrimary.text} onChange={(v) => set({ ctaPrimary: { ...h.ctaPrimary, text: v } })} />
          <Field label="Primary CTA Link" value={h.ctaPrimary.href} onChange={(v) => set({ ctaPrimary: { ...h.ctaPrimary, href: v } })} />
          <Field label="Secondary CTA Text" value={h.ctaSecondary.text} onChange={(v) => set({ ctaSecondary: { ...h.ctaSecondary, text: v } })} />
          <Field label="Secondary CTA Link" value={h.ctaSecondary.href} onChange={(v) => set({ ctaSecondary: { ...h.ctaSecondary, href: v } })} />
        </div>
      </Card>

      <h3 className="text-lg font-semibold">Highlights</h3>
      {h.highlights.map((item, i) => (
        <Card
          key={i}
          title={item.text || `Highlight ${i + 1}`}
          onRemove={() => set({ highlights: h.highlights.filter((_, j) => j !== i) })}
        >
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Emoji"
              value={item.emoji}
              onChange={(v) => {
                const copy = [...h.highlights];
                copy[i] = { ...copy[i], emoji: v };
                set({ highlights: copy });
              }}
            />
            <Field
              label="Text"
              value={item.text}
              onChange={(v) => {
                const copy = [...h.highlights];
                copy[i] = { ...copy[i], text: v };
                set({ highlights: copy });
              }}
            />
          </div>
        </Card>
      ))}
      <AddButton
        label="Add Highlight"
        onClick={() => set({ highlights: [...h.highlights, { emoji: "", text: "" }] })}
      />

      <h3 className="text-lg font-semibold">Tech Stack</h3>
      {h.techStack.map((tech, i) => (
        <Card
          key={i}
          title={tech || `Tech ${i + 1}`}
          onRemove={() => set({ techStack: h.techStack.filter((_, j) => j !== i) })}
        >
          <Field
            label="Technology"
            value={tech}
            onChange={(v) => {
              const copy = [...h.techStack];
              copy[i] = v;
              set({ techStack: copy });
            }}
          />
        </Card>
      ))}
      <AddButton label="Add Tech" onClick={() => set({ techStack: [...h.techStack, ""] })} />
    </div>
  );
}

function AboutEditor({ content, update }: EditorProps) {
  const a = content.about;
  const set = (partial: Partial<typeof a>) =>
    update("about", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">About Section</h2>
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Section Number" value={a.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
          <Field label="Title" value={a.title} onChange={(v) => set({ title: v })} />
        </div>
        <Field label="Image Path" value={a.image} onChange={(v) => set({ image: v })} placeholder="/IMG_3446.jpg" />
        <Field label="Image Alt Text" value={a.imageAlt} onChange={(v) => set({ imageAlt: v })} />
      </Card>

      <h3 className="text-lg font-semibold">Paragraphs</h3>
      {a.paragraphs.map((p, i) => (
        <Card
          key={i}
          title={`Paragraph ${i + 1}`}
          onRemove={() =>
            set({ paragraphs: a.paragraphs.filter((_, j) => j !== i) })
          }
        >
          <Field
            label="Text"
            value={p}
            onChange={(v) => {
              const copy = [...a.paragraphs];
              copy[i] = v;
              set({ paragraphs: copy });
            }}
            multiline
          />
        </Card>
      ))}
      <AddButton
        label="Add Paragraph"
        onClick={() => set({ paragraphs: [...a.paragraphs, ""] })}
      />
    </div>
  );
}

function EducationEditor({ content, update }: EditorProps) {
  const e = content.education;
  const set = (partial: Partial<typeof e>) =>
    update("education", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Education Section</h2>
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Section Number" value={e.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
          <Field label="Title" value={e.title} onChange={(v) => set({ title: v })} />
        </div>
      </Card>

      {e.items.map((edu, i) => (
        <Card
          key={i}
          title={edu.title || `School ${i + 1}`}
          onRemove={() =>
            set({ items: e.items.filter((_, j) => j !== i) })
          }
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="School Name" value={edu.title} onChange={(v) => { const c = [...e.items]; c[i] = { ...c[i], title: v }; set({ items: c }); }} />
            <Field label="Location" value={edu.location} onChange={(v) => { const c = [...e.items]; c[i] = { ...c[i], location: v }; set({ items: c }); }} />
            <Field label="Degree / Role" value={edu.role} onChange={(v) => { const c = [...e.items]; c[i] = { ...c[i], role: v }; set({ items: c }); }} />
            <Field label="Period" value={edu.period} onChange={(v) => { const c = [...e.items]; c[i] = { ...c[i], period: v }; set({ items: c }); }} />
          </div>
          <PointsList
            label="Coursework"
            points={edu.coursework}
            onChange={(pts) => { const c = [...e.items]; c[i] = { ...c[i], coursework: pts }; set({ items: c }); }}
          />
          <PointsList
            label="Highlights"
            points={edu.highlights}
            onChange={(pts) => { const c = [...e.items]; c[i] = { ...c[i], highlights: pts }; set({ items: c }); }}
          />
          <PointsList
            label="Other Points"
            points={edu.points}
            onChange={(pts) => { const c = [...e.items]; c[i] = { ...c[i], points: pts }; set({ items: c }); }}
          />
        </Card>
      ))}
      <AddButton
        label="Add School"
        onClick={() =>
          set({
            items: [
              ...e.items,
              { title: "", location: "", role: "", period: "", coursework: [], highlights: [], points: [] },
            ],
          })
        }
      />
    </div>
  );
}

function ExperienceEditor({ content, update }: EditorProps) {
  const x = content.experience;
  const set = (partial: Partial<typeof x>) =>
    update("experience", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Experience Section</h2>
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Section Number" value={x.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
          <Field label="Title" value={x.title} onChange={(v) => set({ title: v })} />
        </div>
      </Card>

      {x.items.map((exp, i) => (
        <Card
          key={i}
          title={exp.role || `Experience ${i + 1}`}
          onRemove={() =>
            set({ items: x.items.filter((_, j) => j !== i) })}
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="Role" value={exp.role} onChange={(v) => { const c = [...x.items]; c[i] = { ...c[i], role: v }; set({ items: c }); }} />
            <Field label="Organization" value={exp.organization} onChange={(v) => { const c = [...x.items]; c[i] = { ...c[i], organization: v }; set({ items: c }); }} />
          </div>
          <Field label="Period" value={exp.period} onChange={(v) => { const c = [...x.items]; c[i] = { ...c[i], period: v }; set({ items: c }); }} />
          <PointsList
            points={exp.points}
            onChange={(pts) => { const c = [...x.items]; c[i] = { ...c[i], points: pts }; set({ items: c }); }}
          />
        </Card>
      ))}
      <AddButton
        label="Add Experience"
        onClick={() =>
          set({
            items: [...x.items, { organization: "", role: "", period: "", points: [] }],
          })
        }
      />
    </div>
  );
}

function WorkEditor({ content, update }: EditorProps) {
  const w = content.work;
  const set = (partial: Partial<typeof w>) =>
    update("work", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Work / Projects Section</h2>
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Section Number" value={w.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
          <Field label="Title" value={w.title} onChange={(v) => set({ title: v })} />
        </div>
        <Field label="Subtitle" value={w.subtitle} onChange={(v) => set({ subtitle: v })} />
      </Card>

      {w.projects.map((proj, i) => (
        <Card
          key={i}
          title={proj.title || `Project ${i + 1}`}
          onRemove={() =>
            set({ projects: w.projects.filter((_, j) => j !== i) })
          }
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="Title" value={proj.title} onChange={(v) => { const c = [...w.projects]; c[i] = { ...c[i], title: v }; set({ projects: c }); }} />
            <Field label="Category Tag" value={proj.category} onChange={(v) => { const c = [...w.projects]; c[i] = { ...c[i], category: v }; set({ projects: c }); }} />
            <Field label="Period" value={proj.period} onChange={(v) => { const c = [...w.projects]; c[i] = { ...c[i], period: v }; set({ projects: c }); }} />
            <Field label="GitHub URL" value={proj.github} onChange={(v) => { const c = [...w.projects]; c[i] = { ...c[i], github: v }; set({ projects: c }); }} />
            <Field label="Learn More URL" value={proj.learnMore} onChange={(v) => { const c = [...w.projects]; c[i] = { ...c[i], learnMore: v }; set({ projects: c }); }} />
            <label className="flex items-center gap-2 text-sm text-gray-300 col-span-2">
              <input
                type="checkbox"
                checked={proj.featured}
                onChange={(e) => {
                  const c = [...w.projects];
                  c[i] = { ...c[i], featured: e.target.checked };
                  set({ projects: c });
                }}
              />
              Featured project
            </label>
          </div>
          <Field label="Description" value={proj.description} onChange={(v) => { const c = [...w.projects]; c[i] = { ...c[i], description: v }; set({ projects: c }); }} multiline />
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={proj.tags.join(", ")}
              onChange={(e) => {
                const c = [...w.projects];
                c[i] = { ...c[i], tags: e.target.value.split(",").map((t) => t.trim()) };
                set({ projects: c });
              }}
              className="w-full px-3 py-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-teal-400 outline-none text-sm"
            />
          </div>
          <PointsList
            label="Features"
            points={proj.features}
            onChange={(pts) => { const c = [...w.projects]; c[i] = { ...c[i], features: pts }; set({ projects: c }); }}
          />
        </Card>
      ))}
      <AddButton
        label="Add Project"
        onClick={() =>
          set({
            projects: [
              ...w.projects,
              {
                title: "",
                category: "",
                period: "",
                description: "",
                features: [],
                tags: [],
                featured: false,
                github: "",
                learnMore: "",
              },
            ],
          })
        }
      />
    </div>
  );
}

function AwardsEditor({ content, update }: EditorProps) {
  const a = content.awards;
  const set = (partial: Partial<typeof a>) =>
    update("awards", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Awards Section</h2>
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Section Number" value={a.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
          <Field label="Title" value={a.title} onChange={(v) => set({ title: v })} />
        </div>
        <Field label="Subtitle" value={a.subtitle} onChange={(v) => set({ subtitle: v })} />
      </Card>

      {a.items.map((award, i) => (
        <Card
          key={i}
          title={award.title || `Award ${i + 1}`}
          onRemove={() => set({ items: a.items.filter((_, j) => j !== i) })}
        >
          <div className="grid grid-cols-3 gap-4">
            <Field label="Emoji" value={award.emoji} onChange={(v) => { const c = [...a.items]; c[i] = { ...c[i], emoji: v }; set({ items: c }); }} />
            <Field label="Title" value={award.title} onChange={(v) => { const c = [...a.items]; c[i] = { ...c[i], title: v }; set({ items: c }); }} />
            <Field label="Detail" value={award.detail} onChange={(v) => { const c = [...a.items]; c[i] = { ...c[i], detail: v }; set({ items: c }); }} />
          </div>
        </Card>
      ))}
      <AddButton
        label="Add Award"
        onClick={() => set({ items: [...a.items, { emoji: "", title: "", detail: "" }] })}
      />
    </div>
  );
}

function LeadershipEditor({ content, update }: EditorProps) {
  const l = content.leadership;
  const set = (partial: Partial<typeof l>) =>
    update("leadership", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Leadership Section</h2>
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Section Number" value={l.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
          <Field label="Title" value={l.title} onChange={(v) => set({ title: v })} />
        </div>
        <Field label="Subtitle" value={l.subtitle} onChange={(v) => set({ subtitle: v })} />
      </Card>

      {l.items.map((item, i) => (
        <Card
          key={i}
          title={item.title || `Role ${i + 1}`}
          onRemove={() => set({ items: l.items.filter((_, j) => j !== i) })}
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="Title" value={item.title} onChange={(v) => { const c = [...l.items]; c[i] = { ...c[i], title: v }; set({ items: c }); }} />
            <Field label="Organization" value={item.organization} onChange={(v) => { const c = [...l.items]; c[i] = { ...c[i], organization: v }; set({ items: c }); }} />
            <Field label="Period" value={item.period} onChange={(v) => { const c = [...l.items]; c[i] = { ...c[i], period: v }; set({ items: c }); }} />
          </div>
        </Card>
      ))}
      <AddButton
        label="Add Leadership Role"
        onClick={() => set({ items: [...l.items, { title: "", organization: "", period: "" }] })}
      />
    </div>
  );
}

function BlogEditor({ content, update }: EditorProps) {
  const b = content.blog;
  const set = (partial: Partial<typeof b>) =>
    update("blog", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Blog Section</h2>
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Section Number" value={b.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
          <Field label="Title" value={b.title} onChange={(v) => set({ title: v })} />
        </div>
        <Field label="Subtitle" value={b.subtitle} onChange={(v) => set({ subtitle: v })} />
      </Card>

      {b.posts.map((post, i) => (
        <Card
          key={i}
          title={post.title || `Post ${i + 1}`}
          onRemove={() =>
            set({ posts: b.posts.filter((_, j) => j !== i) })
          }
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="Title" value={post.title} onChange={(v) => { const c = [...b.posts]; c[i] = { ...c[i], title: v }; set({ posts: c }); }} />
            <Field label="Platform" value={post.platform} onChange={(v) => { const c = [...b.posts]; c[i] = { ...c[i], platform: v }; set({ posts: c }); }} placeholder="LinkedIn, Medium, Dev.to" />
            <Field label="URL" value={post.url} onChange={(v) => { const c = [...b.posts]; c[i] = { ...c[i], url: v }; set({ posts: c }); }} />
            <Field label="Date" value={post.date} onChange={(v) => { const c = [...b.posts]; c[i] = { ...c[i], date: v }; set({ posts: c }); }} />
          </div>
          <Field label="Excerpt" value={post.excerpt} onChange={(v) => { const c = [...b.posts]; c[i] = { ...c[i], excerpt: v }; set({ posts: c }); }} multiline />
        </Card>
      ))}
      <AddButton
        label="Add Post"
        onClick={() =>
          set({
            posts: [
              ...b.posts,
              { title: "", platform: "LinkedIn", url: "", excerpt: "", date: "" },
            ],
          })
        }
      />
    </div>
  );
}

function ContactEditor({ content, update }: EditorProps) {
  const c = content.contact;
  const set = (partial: Partial<typeof c>) =>
    update("contact", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Contact Section</h2>
      <Card>
        <Field label="Section Number" value={c.sectionNumber} onChange={(v) => set({ sectionNumber: v })} />
        <Field label="CTA Heading" value={c.title} onChange={(v) => set({ title: v })} />
        <Field label="Subtitle" value={c.subtitle} onChange={(v) => set({ subtitle: v })} multiline />
      </Card>
      <Card title="Contact Details">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Email" value={c.email} onChange={(v) => set({ email: v })} />
          <Field label="Phone" value={c.phone} onChange={(v) => set({ phone: v })} />
          <Field label="Location" value={c.location} onChange={(v) => set({ location: v })} />
          <Field label="Resume Link" value={c.resumeHref} onChange={(v) => set({ resumeHref: v })} />
        </div>
      </Card>
    </div>
  );
}

function SocialEditor({ content, update }: EditorProps) {
  const s = content.social;
  const set = (partial: Partial<typeof s>) =>
    update("social", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Social Links</h2>
      {s.links.map((link, i) => (
        <Card
          key={i}
          title={link.platform || `Link ${i + 1}`}
          onRemove={() => set({ links: s.links.filter((_, j) => j !== i) })}
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="Platform" value={link.platform} onChange={(v) => { const c = [...s.links]; c[i] = { ...c[i], platform: v }; set({ links: c }); }} placeholder="GitHub, LinkedIn, Twitter" />
            <Field label="URL" value={link.url} onChange={(v) => { const c = [...s.links]; c[i] = { ...c[i], url: v }; set({ links: c }); }} />
          </div>
        </Card>
      ))}
      <AddButton label="Add Social Link" onClick={() => set({ links: [...s.links, { platform: "", url: "" }] })} />
    </div>
  );
}

function MetaEditor({ content, update }: EditorProps) {
  const m = content.meta;
  const set = (partial: Partial<typeof m>) =>
    update("meta", (prev) => ({ ...prev, ...partial }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Site Metadata</h2>
      <Card>
        <Field label="Your Name" value={m.name} onChange={(v) => set({ name: v })} />
        <Field label="Page Title (browser tab)" value={m.title} onChange={(v) => set({ title: v })} />
        <Field label="Meta Description" value={m.description} onChange={(v) => set({ description: v })} multiline />
        <Field label="Footer Text" value={m.footerText} onChange={(v) => set({ footerText: v })} />
      </Card>
    </div>
  );
}
