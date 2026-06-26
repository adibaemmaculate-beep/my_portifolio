"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { HiOutlineAcademicCap } from "react-icons/hi2";
import type { SiteContent } from "@/lib/content";

export default function Education({ data }: { data: SiteContent["education"] }) {
  return (
    <section id="education" className="section-padding px-6 relative">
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
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent origin-top"
          />

          <div className="space-y-14 md:space-y-20">
            {data.items.map((edu, index) => {
              const isLeft = index % 2 === 0;
              return (
                <AnimatedSection
                  key={edu.title}
                  variant={isLeft ? "fadeRight" : "fadeLeft"}
                  delay={index * 0.15}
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
                        transition={{ delay: index * 0.15 + 0.3, duration: 0.5 }}
                        className="w-8 h-8 rounded-full bg-background border-2 border-accent flex items-center justify-center"
                      >
                        <HiOutlineAcademicCap className="w-4 h-4 text-accent" />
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
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                          <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                            {edu.title}
                          </h3>
                          <span className="text-accent text-xs font-mono px-3 py-1 rounded-full bg-accent/10 whitespace-nowrap">
                            {edu.period}
                          </span>
                        </div>
                        {(edu.role || edu.location) && (
                          <p className="text-accent-muted text-sm mb-4 font-medium">
                            {[edu.role, edu.location].filter(Boolean).join(" · ")}
                          </p>
                        )}

                        {edu.coursework.length > 0 && (
                          <div className="mb-4">
                            <p className="text-xs font-mono text-accent mb-2 uppercase tracking-wider">
                              Relevant Coursework
                            </p>
                            <ul className="grid sm:grid-cols-2 gap-1.5">
                              {edu.coursework.map((course) => (
                                <li
                                  key={course}
                                  className="flex gap-2 text-text-muted text-sm"
                                >
                                  <span className="text-accent flex-shrink-0">▹</span>
                                  <span>{course}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {edu.highlights.length > 0 && (
                          <div className="mb-3">
                            <p className="text-xs font-mono text-accent mb-2 uppercase tracking-wider">
                              Highlights
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {edu.highlights.map((highlight) => (
                                <span
                                  key={highlight}
                                  className="text-xs font-mono px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent"
                                >
                                  {highlight}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {edu.points.length > 0 && (
                          <ul className="space-y-2 mt-3">
                            {edu.points.map((point) => (
                              <li key={point} className="flex gap-3 text-text-muted text-sm">
                                <span className="text-accent mt-0.5 flex-shrink-0">▹</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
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
