import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Resume | Emmaculate Weyamu Adiba",
  description: "Resume of Emmaculate Weyamu Adiba - Dartmouth College, Computer Science & Mathematics",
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
          <a
            href="/resume.png"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent border border-accent px-4 py-2 rounded hover:bg-accent/10 transition-colors w-fit"
          >
            Open image in new tab
          </a>
        </div>

        <div className="bg-white rounded-lg overflow-hidden shadow-xl">
          <Image
            src="/resume.png"
            alt="Emmaculate Weyamu Adiba - Resume"
            width={1200}
            height={1600}
            className="w-full h-auto"
            priority
            unoptimized
          />
        </div>
      </div>
    </main>
  );
}
