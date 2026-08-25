import React from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function EditorialFooter() {
  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-editorial)] py-14 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono">
        <div className="space-y-1 text-center sm:text-left">
          <div className="font-editorial text-lg text-[var(--text-primary)] font-bold">
            {site.name}
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {site.role} · {site.location}
          </div>
        </div>

        <div className="text-[11px] text-[var(--text-muted)] text-center">
          © {new Date().getFullYear()} {site.name}. Curated with precision & editorial clarity.
        </div>

        <div className="flex items-center gap-6 text-[11px] uppercase tracking-widest text-[var(--text-primary)]">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--accent-leaf)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--accent-leaf)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${site.email}?subject=Resume%20Request%20%E2%80%94%20Akhil%20Dondapati`}
            className="hover:text-[var(--accent-leaf)] transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
