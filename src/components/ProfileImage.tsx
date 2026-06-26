"use client";

import Image from "next/image";
import { useState } from "react";

const FALLBACK = "/headshot-placeholder.svg";

export default function ProfileImage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      className="object-cover transition-transform duration-700 group-hover:scale-105"
      sizes="(max-width: 1024px) 384px, 320px"
      priority={priority}
      onError={() => {
        if (imageSrc !== FALLBACK) setImageSrc(FALLBACK);
      }}
    />
  );
}
