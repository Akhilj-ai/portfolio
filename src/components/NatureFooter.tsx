import React from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Leaf } from "lucide-react";

export function NatureFooter() {
  return (
    <footer className="bg-[#fbfbf8] border-t border-[#e2e8df] py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-full bg-[#e8ede4] border border-[#cbd5c0] flex items-center justify-center text-[#234832]">
            <Leaf className="h-3.5 w-3.5 text-[#3b6e4d]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#18261e] block">
              {site.name}
            </span>
            <span className="text-[11px] text-[#728478] block">
              {site.role} · {site.location}
            </span>
          </div>
        </div>

        {/* Note */}
        <div className="text-[11px] text-[#728478] text-center">
          © {new Date().getFullYear()} {site.name}. Built with precision, care & natural simplicity.
        </div>

        {/* Socials: Strictly GitHub & LinkedIn */}
        <div className="flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-full text-[#5c6e62] hover:text-[#18261e] hover:bg-[#e8ede4]/50 transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-full text-[#5c6e62] hover:text-[#18261e] hover:bg-[#e8ede4]/50 transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
