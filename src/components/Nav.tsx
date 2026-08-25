"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070c18]/85 backdrop-blur-xl border-b border-slate-800/80 py-3.5 shadow-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#1a2948] to-[#0d1424] border border-[#d4af37]/40 flex items-center justify-center font-serif font-bold text-xs text-[#d4af37] shadow-md group-hover:border-[#d4af37] transition-colors">
            {site.monogram}
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-xs font-bold tracking-widest text-slate-100 uppercase">
              {site.brand}
            </span>
            <span className="text-[10px] font-mono text-slate-400">AI / ML Studio</span>
          </div>
        </Link>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-slate-300">
          <a href="#section-head" className="hover:text-[#d4af37] transition-colors">
            Identity
          </a>
          <a href="#section-neck" className="hover:text-[#d4af37] transition-colors">
            Maternal RAG
          </a>
          <a href="#section-torso" className="hover:text-[#d4af37] transition-colors">
            Vendor Recon
          </a>
          <a href="#section-arms" className="hover:text-[#d4af37] transition-colors">
            Services
          </a>
          <a href="#section-waist" className="hover:text-[#d4af37] transition-colors">
            Predictive ML
          </a>
          <a href="#section-legs" className="hover:text-[#d4af37] transition-colors">
            Foundations
          </a>
        </nav>

        {/* Socials & Contact */}
        <div className="flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <GithubIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href="#section-final"
            className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white text-xs font-medium transition-all shadow-md shadow-blue-900/30"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
