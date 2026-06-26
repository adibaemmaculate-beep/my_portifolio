"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { HiOutlineBriefcase } from "react-icons/hi2";
import type { SiteContent } from "@/lib/content";

export default function Experience({ data }: { data: SiteContent["experience"] }) {
  return (
    <section id="experience" className="section-padding px-6 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection variant="fadeUp">
          <h2 className="section-heading">
            <span className="text-accent font-mono text-lg block mb-2">
              {data.sectionNumber}.
            </span>
            {data.title}
          </h2>
        </AnimatedSection>

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent origin-top"
          />

          <div className="space-y-14 md:space-y-20">
            {data.items.map((exp, index) => {
              const isLeft = index % 2 === 0;
              return (
                <AnimatedSection
                  key={`${exp.role}-${exp.organization}`}
                  variant={isLeft ? "fadeRight" : "fadeLeft"}
                  delay={index * 0.12}
                >
                  <div
                    className={`relative flex items-start gap-8 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                      <motion.div
                        whileInView={{ scale: [0, 1.2, 1] }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.12 + 0.3, duration: 0.5 }}
                        className="w-8 h-8 rounded-full bg-background border-2 border-accent flex items-center justify-center"
                      >
                        <HiOutlineBriefcase className="w-4 h-4 text-accent" />
                      </motion.div>
                    </div>

                    <div
                      className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                        isLeft ? "" : "md:ml-auto"
                      }`}
                    >
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.3 }}
                        className="p-6 md:p-7 rounded-2xl glass hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 group"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                            {exp.role}
                          </h3>
                          <span className="text-accent text-xs font-mono px-3 py-1 rounded-full bg-accent/10 whitespace-nowrap flex-shrink-0">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-accent-muted text-sm mb-4 font-medium">
                          {exp.organization}
                        </p>
                        <ul className="space-y-2">
                          {exp.points.map((point) => (
                            <li key={point} className="flex gap-3 text-text-muted text-sm">
                              <span className="text-accent mt-0.5 flex-shrink-0">▹</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
