"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ResumeViewer() {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <div className="p-12 md:p-16 text-center rounded-lg border border-border-color bg-surface">
        <p className="text-text-muted mb-4">
          Resume not found. Add your resume as{" "}
          <code className="text-accent font-mono text-sm">public/resume.pdf</code>{" "}
          and <code className="text-accent font-mono text-sm">public/resume.png</code>.
        </p>
        <Link
          href="/#contact"
          className="inline-block text-accent border border-accent px-6 py-2 rounded-full hover:bg-accent/10 transition-colors text-sm"
        >
          Get in touch instead
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-xl">
      <Image
        src="/resume.png"
        alt="Emmaculate Adiba — Resume"
        width={1582}
        height={2048}
        className="w-full h-auto"
        priority
        unoptimized
        onError={() => setMissing(true)}
      />
    </div>
  );
}
