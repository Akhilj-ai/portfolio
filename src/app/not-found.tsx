import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="space-y-2">
        <span className="editorial-number block">404 — PAGE NOT FOUND</span>
        <h1 className="font-editorial text-4xl sm:text-5xl">This page could not be found.</h1>
        <p className="text-sm text-[var(--text-secondary)] font-mono max-w-md mx-auto">
          The requested path does not exist or has been moved.
        </p>
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text-primary)] hover:bg-[var(--accent-forest)] text-[var(--bg-page)] text-xs font-mono uppercase tracking-wider transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Portfolio</span>
      </Link>
    </main>
  );
}
