"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { HiOutlineUserGroup } from "react-icons/hi2";
import type { SiteContent } from "@/lib/content";

export default function Leadership({ data }: { data: SiteContent["leadership"] }) {
  return (
    <section id="leadership" className="section-padding px-6 relative">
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

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent origin-top"
          />

          <div className="space-y-8">
            {data.items.map((item, index) => (
              <AnimatedSection key={item.title} variant="fadeLeft" delay={index * 0.1}>
                <div className="relative flex items-start gap-6 pl-16 md:pl-20">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                    className="absolute left-3 md:left-5 w-10 h-10 rounded-full bg-background border-2 border-accent flex items-center justify-center z-10"
                  >
                    <HiOutlineUserGroup className="w-4 h-4 text-accent" />
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 p-5 md:p-6 rounded-2xl glass hover:shadow-xl hover:shadow-accent/10 border border-transparent hover:border-accent/20 transition-all duration-300 group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono text-accent px-3 py-1 rounded-full bg-accent/10 whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-text-muted text-sm">{item.organization}</p>
                  </motion.div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
