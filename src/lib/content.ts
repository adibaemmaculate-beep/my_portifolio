import fs from "fs";
import path from "path";

export type SiteContent = {
  hero: {
    greeting: string;
    name: string;
    description: string;
    secondaryDescription: string;
    highlights: { emoji: string; text: string }[];
    ctaPrimary: { text: string; href: string };
    ctaSecondary: { text: string; href: string };
    techStack: string[];
  };
  about: {
    sectionNumber: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
  };
  education: {
    sectionNumber: string;
    title: string;
    items: {
      title: string;
      location: string;
      role: string;
      period: string;
      coursework: string[];
      highlights: string[];
      points: string[];
    }[];
  };
  experience: {
    sectionNumber: string;
    title: string;
    items: {
      organization: string;
      role: string;
      period: string;
      points: string[];
    }[];
  };
  work: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    projects: {
      title: string;
      category: string;
      period: string;
      description: string;
      features: string[];
      tags: string[];
      featured: boolean;
      github: string;
      learnMore: string;
    }[];
  };
  awards: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    items: { emoji: string; title: string; detail: string }[];
  };
  leadership: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      organization: string;
      period: string;
    }[];
  };
  blog: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    posts: {
      title: string;
      platform: string;
      url: string;
      excerpt: string;
      date: string;
    }[];
  };
  contact: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    location: string;
    resumeHref: string;
  };
  social: {
    links: { platform: string; url: string }[];
  };
  meta: {
    name: string;
    title: string;
    description: string;
    footerText: string;
  };
};

const CONTENT_PATH = path.join(process.cwd(), "src/data/content.json");

export function getContent(): SiteContent {
  const raw = fs.readFileSync(CONTENT_PATH, "utf-8");
  return JSON.parse(raw) as SiteContent;
}

export function saveContent(data: SiteContent): void {
  fs.writeFileSync(CONTENT_PATH, JSON.stringify(data, null, 2), "utf-8");
}
