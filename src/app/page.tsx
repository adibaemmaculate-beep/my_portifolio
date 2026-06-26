import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Awards from "@/components/Awards";
import Leadership from "@/components/Leadership";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default function Home() {
  const content = getContent();

  return (
    <main>
      <Hero data={content.hero} socialData={content.social} />

      <div className="section-divider" />
      <About data={content.about} />

      <div className="section-divider" />
      <Education data={content.education} />

      <div className="section-divider" />
      <Experience data={content.experience} />

      <div className="section-divider" />
      <Work data={content.work} />

      <div className="section-divider" />
      <Awards data={content.awards} />

      <div className="section-divider" />
      <Leadership data={content.leadership} />

      <div className="section-divider" />
      <Blog data={content.blog} />

      <div className="section-divider" />
      <Contact data={content.contact} socialData={content.social} />

      <footer className="py-10 px-6 text-center text-text-muted text-sm border-t border-border-color relative z-10">
        <p className="font-mono text-xs">{content.meta.footerText}</p>
      </footer>
    </main>
  );
}
