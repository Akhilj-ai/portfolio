"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#fcfbf9] text-[#121614] flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-mono text-[#78827a] uppercase tracking-widest block">
            ERROR
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif">Something went wrong</h1>
          <p className="text-xs font-mono text-[#4a524c]">
            An unexpected error occurred.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-full bg-[#121614] text-[#fcfbf9] text-xs font-mono uppercase tracking-wider"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-full border border-[#121614] text-[#121614] text-xs font-mono uppercase tracking-wider"
          >
            Return Home
          </Link>
        </div>
      </body>
    </html>
  );
}
