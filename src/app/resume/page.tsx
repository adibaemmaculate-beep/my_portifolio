import type { Metadata } from "next";
import Link from "next/link";
import ResumeViewer from "@/components/ResumeViewer";

export const metadata: Metadata = {
  title: "Resume | Emmaculate Adiba",
  description:
    "Resume of Emmaculate Adiba — Dartmouth College, Computer Science & Mathematics",
};

export default function ResumePage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <Link
            href="/"
            className="text-accent hover:text-accent/80 transition-colors text-sm font-medium inline-flex items-center gap-2"
          >
            <span aria-hidden>←</span> Back to home
          </Link>
          <div className="flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-accent border border-accent px-4 py-2 rounded-full hover:bg-accent/10 transition-colors w-fit"
            >
              Open in new tab
            </a>
            <a
              href="/resume.pdf"
              download="Emmaculate_Adiba_Resume.pdf"
              className="text-sm text-accent border border-accent px-4 py-2 rounded-full hover:bg-accent/10 transition-colors w-fit"
            >
              Download PDF
            </a>
          </div>
        </div>

        <ResumeViewer />
      </div>
    </main>
  );
}
