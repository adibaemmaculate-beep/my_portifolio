"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SocialLinks from "./SocialLinks";
import TechStack from "./TechStack";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { SiteContent } from "@/lib/content";

function parseDescription(text: string) {
  const parts = text.split(/(<accent>.*?<\/accent>)/g);
  return parts.map((part, i) => {
    const match = part.match(/^<accent>(.*)<\/accent>$/);
    if (match) {
      return (
        <span key={i} className="text-accent font-medium">
          {match[1]}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function Hero({
  data,
  socialData,
}: {
  data: SiteContent["hero"];
  socialData: SiteContent["social"];
}) {
  const github = socialData.links.find((l) => l.platform === "GitHub")?.url;
  const linkedin = socialData.links.find((l) => l.platform === "LinkedIn")?.url;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-20 overflow-hidden"
    >
      <div className="hidden lg:flex flex-col items-center fixed left-6 bottom-0 gap-6 z-10">
        <SocialLinks data={socialData} vertical />
        <div className="w-px h-24 bg-text-muted/30" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-accent font-mono text-sm mb-4">{data.greeting}</p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-6 tracking-tight">
              {data.name}
            </h1>

            <div className="space-y-4 mb-8">
              <p className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed">
                {parseDescription(data.description)}
              </p>
              <p className="text-base text-text-muted/90 max-w-xl leading-relaxed">
                {data.secondaryDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-10">
              {data.highlights.map((item) => (
                <span
                  key={item.text}
                  className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-text-muted hover:border-accent/40 hover:text-text-primary transition-colors"
                >
                  <span aria-hidden>{item.emoji}</span>
                  <span>{item.text}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <a
                href={data.ctaPrimary.href}
                className="inline-block text-accent border border-accent px-6 py-2.5 rounded-full hover:bg-accent/10 transition-all duration-300 text-center font-medium text-sm"
              >
                {data.ctaPrimary.text}
              </a>
              <a
                href={data.ctaSecondary.href}
                className="inline-block text-text-primary bg-accent/10 border border-accent/20 px-6 py-2.5 rounded-full hover:bg-accent/20 transition-all duration-300 text-center font-medium text-sm"
              >
                {data.ctaSecondary.text}
              </a>
              {github && (
                <Link
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-border-color text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-5 h-5" />
                </Link>
              )}
              {linkedin && (
                <Link
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-border-color text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5" />
                </Link>
              )}
              <div className="flex gap-3 lg:hidden w-full pt-2">
                <SocialLinks data={socialData} />
              </div>
            </div>
          </div>

          <div className="relative">
            <TechStack technologies={data.techStack} />
            <div className="absolute -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-text-muted text-xs font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-text-muted/30 flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-accent rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
