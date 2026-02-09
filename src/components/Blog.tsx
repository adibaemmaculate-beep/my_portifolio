export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          <span className="text-accent font-mono">04.</span> Blog
        </h2>
        <div className="bg-surface/50 border border-white/10 rounded-lg p-12 text-center">
          <p className="text-text-muted mb-4">
            I&apos;m working on sharing my thoughts and learnings through blog posts.
          </p>
          <p className="text-text-muted text-sm">
            Check back soon for updates!
          </p>
        </div>
      </div>
    </section>
  );
}
