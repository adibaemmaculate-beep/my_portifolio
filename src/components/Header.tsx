"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { href: "#about", label: "01. about me", number: "01", id: "about" },
  { href: "#experience", label: "02. experience", number: "02", id: "experience" },
  { href: "#work", label: "03. work", number: "03", id: "work" },
  { href: "#blog", label: "04. blog", number: "04", id: "blog" },
  { href: "#contact", label: "05. contact me", number: "05", id: "contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-white/5">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-text-primary hover:text-accent transition-colors">
          emmaculate.adiba
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
        <ul className="flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm transition-colors group ${
                  activeSection === item.id ? "text-text-primary" : "text-text-muted hover:text-accent"
                }`}
              >
                <span className="text-accent font-mono">{item.number}.</span>{" "}
                <span className="group-hover:text-text-primary">{item.label.split(". ")[1]}</span>
              </Link>
            </li>
          ))}
        </ul>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-accent border border-accent px-4 py-2 rounded hover:bg-accent/10 transition-colors"
        >
          Resume
        </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-text-primary hover:text-accent transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-white/5 px-6 py-4">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-text-muted hover:text-accent transition-colors block py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-accent font-mono">{item.number}.</span>{" "}
                  {item.label.split(". ")[1]}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-white/10">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent block py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
