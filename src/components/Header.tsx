"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import Link from "next/link";
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCodeBracket,
  HiOutlinePencilSquare,
  HiOutlineEnvelope,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineXMark,
  HiOutlineBars3,
  HiOutlineDocumentText,
  HiOutlineTrophy,
  HiOutlineUserGroup,
} from "react-icons/hi2";

const navItems = [
  { href: "#hero", label: "Home", icon: HiOutlineHome, id: "hero" },
  { href: "#about", label: "About", icon: HiOutlineUser, id: "about" },
  { href: "#education", label: "Education", icon: HiOutlineAcademicCap, id: "education" },
  { href: "#experience", label: "Experience", icon: HiOutlineBriefcase, id: "experience" },
  { href: "#projects", label: "Projects", icon: HiOutlineCodeBracket, id: "projects" },
  { href: "#awards", label: "Awards", icon: HiOutlineTrophy, id: "awards" },
  { href: "#leadership", label: "Leadership", icon: HiOutlineUserGroup, id: "leadership" },
  { href: "#blog", label: "Insights", icon: HiOutlinePencilSquare, id: "blog" },
  { href: "#contact", label: "Contact", icon: HiOutlineEnvelope, id: "contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    sections.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      {/* ── Desktop floating pill nav ── */}
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:block transition-all duration-300 ${
          scrolled ? "top-3" : "top-5"
        }`}
      >
        <nav className="flex items-center gap-0.5 px-2 py-2 rounded-full glass shadow-lg shadow-black/5 dark:shadow-black/20 max-w-[min(96vw,56rem)] overflow-x-auto scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="relative group"
              >
                <motion.div
                  className={`p-2 rounded-full transition-all duration-300 flex-shrink-0 ${
                    isActive
                      ? "bg-accent text-background"
                      : "text-text-muted hover:text-accent hover:bg-accent/10"
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.div>
                {/* Tooltip */}
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[11px] font-medium bg-surface text-text-primary px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-lg border border-border-color">
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* Divider */}
          <div className="w-px h-6 bg-border-color mx-1" />

          {/* Resume link */}
          <Link href="/resume" className="relative group">
            <motion.div
              className="p-2.5 rounded-full text-text-muted hover:text-accent hover:bg-accent/10 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <HiOutlineDocumentText className="w-4 h-4" />
            </motion.div>
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[11px] font-medium bg-surface text-text-primary px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-lg border border-border-color">
              Resume
            </span>
          </Link>

          {/* Theme toggle */}
          <motion.button
            onClick={toggleTheme}
            className="p-2.5 rounded-full text-text-muted hover:text-accent hover:bg-accent/10 transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
          >
            {mounted && resolvedTheme === "dark" ? (
              <HiOutlineSun className="w-4 h-4" />
            ) : (
              <HiOutlineMoon className="w-4 h-4" />
            )}
          </motion.button>
        </nav>
      </header>

      {/* ── Mobile hamburger button ── */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="fixed top-4 right-4 z-50 md:hidden p-3 rounded-full glass shadow-lg"
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open menu"
      >
        <HiOutlineBars3 className="w-5 h-5 text-text-primary" />
      </motion.button>

      {/* ── Mobile slide-in drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 glass bg-background/95 md:hidden flex flex-col"
            >
              {/* Close button */}
              <div className="flex justify-end p-4">
                <motion.button
                  onClick={() => setMobileMenuOpen(false)}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-full hover:bg-accent/10 text-text-muted"
                  aria-label="Close menu"
                >
                  <HiOutlineXMark className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Nav items */}
              <nav className="flex flex-col gap-1 px-4 flex-1">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                          isActive
                            ? "bg-accent/10 text-accent"
                            : "text-text-muted hover:text-text-primary hover:bg-surface-hover"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="border-t border-border-color my-3" />

                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: navItems.length * 0.05 + 0.1 }}
                >
                  <Link
                    href="/resume"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-4 px-4 py-3 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all"
                  >
                    <HiOutlineDocumentText className="w-5 h-5" />
                    <span className="text-sm font-medium">Resume</span>
                  </Link>
                </motion.div>
              </nav>

              {/* Theme toggle at bottom */}
              <div className="p-4 border-t border-border-color">
                <motion.button
                  onClick={toggleTheme}
                  className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all"
                  whileTap={{ scale: 0.98 }}
                >
                  {mounted && resolvedTheme === "dark" ? (
                    <>
                      <HiOutlineSun className="w-5 h-5" />
                      <span className="text-sm font-medium">Light Mode</span>
                    </>
                  ) : (
                    <>
                      <HiOutlineMoon className="w-5 h-5" />
                      <span className="text-sm font-medium">Dark Mode</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
