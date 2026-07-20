"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import { HiOutlineArrowTopRightOnSquare } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import {
  HiOutlineCube,
  HiOutlineSparkles,
  HiOutlineTrophy,
  HiOutlineBolt,
  HiOutlineCircleStack,
} from "react-icons/hi2";
import type { IconType } from "react-icons";
import type { SiteContent } from "@/lib/content";

const PROJECT_THEMES: Record<
  string,
  { gradient: string; icon: IconType; glow: string }
> = {
  "Strategy Backtester": {
    gradient: "from-sky-500/20 via-accent/10 to-indigo-500/20",
    icon: HiOutlineBolt,
    glow: "from-sky-400/30",
  },
  "Options Pricing Lab": {
    gradient: "from-violet-500/20 via-accent/10 to-fuchsia-500/15",
    icon: HiOutlineCircleStack,
    glow: "from-violet-400/25",
  },
  "AR Town Planning Platform": {
    gradient: "from-cyan-500/20 via-accent/10 to-violet-500/20",
    icon: HiOutlineCube,
    glow: "from-cyan-400/30",
  },
  "Bite Buddy": {
    gradient: "from-emerald-500/20 via-accent/10 to-teal-500/15",
    icon: HiOutlineSparkles,
    glow: "from-emerald-400/25",
  },
  "AI for Real-World Impact Project": {
    gradient: "from-amber-500/25 via-accent/15 to-yellow-500/10",
    icon: HiOutlineTrophy,
    glow: "from-amber-400/30",
  },
  "Emergency Resource Allocator": {
    gradient: "from-orange-500/20 via-red-500/10 to-accent/10",
    icon: HiOutlineBolt,
    glow: "from-orange-400/25",
  },
  "Data Cleaning and Validation Pipeline": {
    gradient: "from-blue-500/20 via-indigo-500/10 to-accent/10",
    icon: HiOutlineCircleStack,
    glow: "from-blue-400/25",
  },
};

const DEFAULT_THEME = {
  gradient: "from-accent/15 via-surface to-code/10",
  icon: HiOutlineCube,
  glow: "from-accent/30",
};

function ProjectCard({
  project,
  featured = false,
}: {
  project: SiteContent["work"]["projects"][0];
  index: number;
  featured?: boolean;
}) {
  const theme = PROJECT_THEMES[project.title] ?? DEFAULT_THEME;
  const Icon = theme.icon;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`group h-full rounded-2xl glass overflow-hidden border border-border-color hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${theme.gradient} ${
          featured ? "h-56 md:h-72" : "h-40 md:h-48"
        }`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-tr ${theme.glow} to-transparent opacity-60`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--accent-glow),transparent_50%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon
            className={`text-accent/20 group-hover:text-accent/40 transition-colors duration-500 ${
              featured ? "w-28 h-28 md:w-36 md:h-36" : "w-20 h-20"
            }`}
          />
        </div>
        {featured && (
          <span className="absolute top-4 left-4 text-xs font-mono px-3 py-1 rounded-full bg-accent text-background font-semibold">
            Featured
          </span>
        )}
        <span className="absolute top-4 right-4 text-xs font-mono px-3 py-1 rounded-full border border-accent/30 text-accent bg-background/50 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className={`${featured ? "p-8 md:p-10" : "p-6 md:p-7"}`}>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <h3
            className={`font-bold text-text-primary group-hover:text-accent transition-colors ${
              featured ? "text-2xl md:text-3xl" : "text-xl"
            }`}
          >
            {project.title}
          </h3>
          <span className="text-accent text-xs font-mono px-3 py-1 rounded-full bg-accent/10">
            {project.period}
          </span>
        </div>

        <p
          className={`text-text-muted mb-5 leading-relaxed ${
            featured ? "text-base md:text-lg max-w-3xl" : "text-sm"
          }`}
        >
          {project.description}
        </p>

        {project.features.length > 0 && (
          <ul className={`space-y-2 mb-6 ${featured ? "grid sm:grid-cols-2 gap-x-6" : ""}`}>
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-text-muted text-sm">
                <span className="text-accent flex-shrink-0">▹</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-3 py-1 rounded-full border border-accent/20 text-accent bg-accent/5"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-border-color text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            GitHub
          </Link>
          <Link
            href={project.learnMore}
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent hover:bg-accent/20 transition-colors"
          >
            Learn More
            <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Work({ data }: { data: SiteContent["work"] }) {
  const featured = data.projects.filter((p) => p.featured);
  const rest = data.projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding px-6 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection variant="fadeUp">
          <h2 className="section-heading">
            <span className="text-accent font-mono text-lg block mb-2">
              {data.sectionNumber}.
            </span>
            {data.title}
          </h2>
          <p className="text-text-muted mt-2 mb-14 max-w-2xl text-lg">{data.subtitle}</p>
        </AnimatedSection>

        <div className="space-y-8">
          {featured.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8">
              {featured.map((project, index) => (
                <AnimatedSection
                  key={project.title}
                  variant="scale"
                  delay={0.1 + index * 0.08}
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    featured={featured.length === 1}
                  />
                </AnimatedSection>
              ))}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {rest.map((project, index) => (
              <AnimatedSection
                key={project.title}
                variant="fadeUp"
                delay={0.1 + index * 0.08}
              >
                <ProjectCard project={project} index={featured.length + index} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
