"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedSection from "./AnimatedSection";
import ProfileImage from "./ProfileImage";
import type { SiteContent } from "@/lib/content";

export default function About({ data }: { data: SiteContent["about"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <section id="about" ref={sectionRef} className="section-padding px-6 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection variant="fadeUp">
          <h2 className="section-heading">
            <span className="text-accent font-mono text-lg block mb-2">
              {data.sectionNumber}.
            </span>
            {data.title}
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mt-16">
          <div className="space-y-6">
            {data.paragraphs.map((text, index) => (
              <AnimatedSection key={index} variant="fadeLeft" delay={index * 0.12}>
                <p className="text-text-muted leading-relaxed text-lg">{text}</p>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection variant="fadeRight" delay={0.3}>
            <div className="relative max-w-sm mx-auto lg:mx-0 lg:ml-auto">
              <motion.div style={{ y: imageY, rotate: imageRotate }} className="relative">
                <div className="absolute -inset-3 rounded-2xl border-2 border-accent/20 -z-10 transform translate-x-4 translate-y-4" />

                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] group">
                  <ProfileImage src={data.image} alt={data.imageAlt} priority />
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 w-12 h-12 bg-accent/10 rounded-full blur-md"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 w-8 h-8 bg-code/10 rounded-full blur-md"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
