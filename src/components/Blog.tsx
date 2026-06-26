"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";
import { HiOutlinePencilSquare, HiOutlineArrowTopRightOnSquare } from "react-icons/hi2";
import type { SiteContent } from "@/lib/content";

export default function Blog({ data }: { data: SiteContent["blog"] }) {
  return (
    <section id="blog" className="section-padding px-6 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection variant="fadeUp">
          <h2 className="section-heading">
            <span className="text-accent font-mono text-lg block mb-2">
              {data.sectionNumber}.
            </span>
            {data.title}
          </h2>
          <p className="text-text-muted mt-2 mb-14 max-w-2xl text-lg">{data.subtitle}</p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.posts.map((post, index) => {
            const isLive = post.url && post.url !== "#";
            const Card = (
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`h-full p-6 rounded-2xl glass group hover:shadow-xl hover:shadow-accent/10 hover:border-accent/20 border border-transparent transition-all duration-300 ${
                  isLive ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <HiOutlinePencilSquare className="w-5 h-5 text-accent" />
                    <span className="text-xs font-mono text-text-muted">{post.platform}</span>
                  </div>
                  {isLive ? (
                    <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 group-hover:text-accent transition-all" />
                  ) : (
                    <span className="text-accent text-xs font-mono">{post.date}</span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-3">{post.excerpt}</p>
                {isLive && (
                  <span className="text-accent text-xs font-mono">{post.date}</span>
                )}
              </motion.div>
            );

            return (
              <AnimatedSection key={post.title} variant="fadeUp" delay={index * 0.1}>
                {isLive ? (
                  <Link href={post.url} className="block h-full">
                    {Card}
                  </Link>
                ) : (
                  Card
                )}
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
