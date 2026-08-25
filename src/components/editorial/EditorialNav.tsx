"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function EditorialNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fcfbf9]/90 backdrop-blur-md border-b border-[#e5e2d9] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Brand / Monogram */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-[#121614] group-hover:text-[#224330] transition-colors">
            {site.name}
          </span>
          <span className="hidden sm:inline-block text-[11px] text-[#78827a] font-mono uppercase tracking-widest pl-2 border-l border-[#e5e2d9]">
            AI & Data Studio
          </span>
        </Link>

        {/* Minimal Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono uppercase tracking-widest text-[#4a524c]">
          <a href="#work" className="hover:text-[#121614] transition-colors">
            Work
          </a>
          <a href="#about" className="hover:text-[#121614] transition-colors">
            About
          </a>
          <a href="#process" className="hover:text-[#121614] transition-colors">
            Process
          </a>
          <a href="#services" className="hover:text-[#121614] transition-colors">
            Services
          </a>
          <a href="#contact" className="hover:text-[#121614] transition-colors">
            Contact
          </a>
        </nav>

        {/* Social Links & Minimal CTA */}
        <div className="flex items-center gap-4">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="text-[#78827a] hover:text-[#121614] transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="text-[#78827a] hover:text-[#121614] transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${site.email}?subject=Project%20Inquiry%20%E2%80%94%20Akhil%20Dondapati`}
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full border border-[#121614] text-[11px] font-mono uppercase tracking-wider text-[#121614] hover:bg-[#121614] hover:text-[#fcfbf9] transition-all"
          >
            Start a Project
          </a>
        </div>
      </div>
    </header>
  );
}
