import React from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#040812] py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-lg bg-slate-900 border border-[#d4af37]/30 flex items-center justify-center font-serif text-xs font-bold text-[#d4af37]">
            {site.monogram}
          </div>
          <div>
            <span className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider">
              {site.name}
            </span>
            <span className="text-[11px] font-mono text-slate-500 block">
              {site.role} · {site.location}
            </span>
          </div>
        </div>

        {/* Note */}
        <div className="text-[11px] font-mono text-slate-500 text-center">
          © {new Date().getFullYear()} {site.brand}. 60 FPS WebGL Engine. All rights reserved.
        </div>

        {/* Socials: Strictly GitHub and LinkedIn only */}
        <div className="flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white transition-colors"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
