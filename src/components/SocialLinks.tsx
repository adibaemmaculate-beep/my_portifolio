"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube, FaMedium, FaDev } from "react-icons/fa";
import type { IconType } from "react-icons";
import type { SiteContent } from "@/lib/content";

const PLATFORM_ICONS: Record<string, IconType> = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Twitter: FaTwitter,
  YouTube: FaYoutube,
  Medium: FaMedium,
  "Dev.to": FaDev,
};

export default function SocialLinks({
  data,
  vertical = false,
  showLabels = false,
}: {
  data: SiteContent["social"];
  vertical?: boolean;
  showLabels?: boolean;
}) {
  return (
    <div className={`flex gap-4 ${vertical ? "flex-col" : "items-center"}`}>
      {data.links.map((link) => {
        const Icon = PLATFORM_ICONS[link.platform] || FaGithub;
        return (
          <motion.div key={link.url} whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.95 }}>
            <Link
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors flex items-center gap-2 group"
              aria-label={link.platform}
            >
              <Icon className="w-5 h-5" />
              {showLabels && (
                <span className="text-sm group-hover:text-accent transition-colors">
                  {link.platform}
                </span>
              )}
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
