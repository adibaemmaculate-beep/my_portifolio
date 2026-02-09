import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
      <p className="text-text-muted text-xl mb-8">Page not found</p>
      <Link
        href="/"
        className="text-accent border border-accent px-6 py-3 rounded hover:bg-accent/10 transition-colors"
      >
        Back to home
      </Link>
    </main>
  );
}
