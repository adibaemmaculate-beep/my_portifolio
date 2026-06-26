"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import TextScramble from "./TextScramble";
import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlinePaperAirplane,
  HiOutlineDocumentText,
} from "react-icons/hi2";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { SiteContent } from "@/lib/content";

export default function Contact({
  data,
  socialData,
}: {
  data: SiteContent["contact"];
  socialData: SiteContent["social"];
}) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const github = socialData.links.find((l) => l.platform === "GitHub");
  const linkedin = socialData.links.find((l) => l.platform === "LinkedIn");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formState.name}`);
    const body = encodeURIComponent(
      `From: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
    setFormState({ name: "", email: "", message: "" });
  };

  const quickLinks = [
    github && {
      label: "GitHub",
      href: github.url,
      icon: FaGithub,
      external: true,
    },
    linkedin && {
      label: "LinkedIn",
      href: linkedin.url,
      icon: FaLinkedin,
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${data.email}`,
      icon: HiOutlineEnvelope,
      external: false,
    },
    {
      label: "Resume",
      href: data.resumeHref,
      icon: HiOutlineDocumentText,
      external: false,
    },
  ].filter(Boolean) as {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    external: boolean;
  }[];

  return (
    <section id="contact" className="section-padding px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <AnimatedSection variant="fadeUp" className="text-center mb-16">
          <span className="text-accent font-mono text-lg block mb-4">
            {data.sectionNumber}.
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <TextScramble
              text={data.title}
              className="text-gradient"
              delay={300}
              speed={20}
            />
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        </AnimatedSection>

        <AnimatedSection variant="fadeUp" delay={0.15} className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.div key={link.label} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-border-color text-text-muted hover:text-accent hover:border-accent/40 transition-colors text-sm font-medium"
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <AnimatedSection variant="fadeLeft" delay={0.2}>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <motion.label
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focused === "name" || formState.name
                      ? "top-1 text-[10px] text-accent"
                      : "top-4 text-sm text-text-muted"
                  }`}
                >
                  Your Name
                </motion.label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  className="w-full px-4 pt-6 pb-3 rounded-xl glass text-text-primary bg-transparent outline-none border border-border-color focus:border-accent transition-colors duration-300"
                  required
                />
              </div>

              <div className="relative">
                <motion.label
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focused === "email" || formState.email
                      ? "top-1 text-[10px] text-accent"
                      : "top-4 text-sm text-text-muted"
                  }`}
                >
                  Your Email
                </motion.label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  className="w-full px-4 pt-6 pb-3 rounded-xl glass text-text-primary bg-transparent outline-none border border-border-color focus:border-accent transition-colors duration-300"
                  required
                />
              </div>

              <div className="relative">
                <motion.label
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focused === "message" || formState.message
                      ? "top-1 text-[10px] text-accent"
                      : "top-4 text-sm text-text-muted"
                  }`}
                >
                  Your Message
                </motion.label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  rows={5}
                  className="w-full px-4 pt-6 pb-3 rounded-xl glass text-text-primary bg-transparent outline-none border border-border-color focus:border-accent transition-colors duration-300 resize-none"
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="group relative w-full py-4 px-8 rounded-xl bg-accent text-background font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Send Message
                  <HiOutlinePaperAirplane className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </motion.button>
            </form>
          </AnimatedSection>

          <AnimatedSection variant="fadeRight" delay={0.3}>
            <div className="space-y-4">
              <motion.a
                href={`mailto:${data.email}`}
                className="flex items-center gap-4 p-5 rounded-xl glass hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 group"
                whileHover={{ x: 4 }}
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <HiOutlineEnvelope className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted font-mono">email</p>
                  <p className="text-text-primary group-hover:text-accent transition-colors">
                    {data.email}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={`tel:${data.phone}`}
                className="flex items-center gap-4 p-5 rounded-xl glass hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 group"
                whileHover={{ x: 4 }}
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <HiOutlinePhone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted font-mono">phone</p>
                  <p className="text-text-primary group-hover:text-accent transition-colors">
                    {data.phone}
                  </p>
                </div>
              </motion.a>

              <div className="flex items-center gap-4 p-5 rounded-xl glass">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <HiOutlineMapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted font-mono">location</p>
                  <p className="text-text-primary">{data.location}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
