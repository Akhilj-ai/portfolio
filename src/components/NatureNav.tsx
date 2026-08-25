"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Leaf } from "lucide-react";

export function NatureNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fbfbf8]/90 backdrop-blur-md border-b border-[#e2e8df] py-3.5 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="h-8 w-8 rounded-full bg-[#e8ede4] border border-[#cbd5c0] flex items-center justify-center text-[#234832] transition-transform group-hover:scale-105">
            <Leaf className="h-4 w-4 text-[#3b6e4d]" />
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-[#18261e] tracking-tight">
              {site.name}
            </span>
            <span className="text-[11px] text-[#728478] font-normal -mt-0.5">
              AI/ML & Data Studio
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[#4a5c50]">
          <a href="#work" className="hover:text-[#234832] transition-colors">
            Selected Work
          </a>
          <a href="#about" className="hover:text-[#234832] transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-[#234832] transition-colors">
            Services
          </a>
          <a href="#skills" className="hover:text-[#234832] transition-colors">
            Skills
          </a>
          <a href="#experience" className="hover:text-[#234832] transition-colors">
            Experience
          </a>
        </nav>

        {/* Socials & Contact */}
        <div className="flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-full text-[#5c6e62] hover:text-[#18261e] hover:bg-[#e8ede4]/60 transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-full text-[#5c6e62] hover:text-[#18261e] hover:bg-[#e8ede4]/60 transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-[#234832] hover:bg-[#1b3b28] text-white text-xs font-medium transition-all shadow-sm"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </header>
  );
}
