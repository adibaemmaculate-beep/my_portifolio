"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import type { SiteContent } from "@/lib/content";

export default function Awards({ data }: { data: SiteContent["awards"] }) {
  return (
    <section id="awards" className="section-padding px-6 relative">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.items.map((award, index) => (
            <AnimatedSection key={award.title} variant="fadeUp" delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="h-full p-6 rounded-2xl glass border border-border-color hover:border-accent/30 hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 group"
              >
                <span className="text-3xl mb-4 block" aria-hidden>
                  {award.emoji}
                </span>
                <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {award.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">{award.detail}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
