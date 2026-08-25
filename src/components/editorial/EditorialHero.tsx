"use client";

import React from "react";
import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowDownRight } from "lucide-react";

export function EditorialHero() {
  return (
    <section className="relative min-h-[92vh] pt-36 pb-20 px-6 sm:px-10 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Top Meta Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-12 border-b border-[var(--border-editorial)] text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
        <div>{site.role}</div>
        <div className="flex items-center gap-6">
          <span>Available for Independent AI Engineering</span>
          <span>{site.location}</span>
        </div>
      </div>

      {/* Main Hero Composition */}
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-end py-12 lg:py-16">
        {/* Left Headline Area */}
        <div className="lg:col-span-7 space-y-8">
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal text-[var(--text-primary)] leading-[1.05] tracking-tight uppercase">
            I BUILD AI<br />
            THAT SOLVES<br />
            REAL BUSINESS<br />
            PROBLEMS.
          </h1>

          <div className="max-w-md space-y-4 pt-2">
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-normal">
              {site.editorialIntro}
            </p>

            <div className="pt-2 flex items-center gap-6">
              <a
                href="#work"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent-leaf)] transition-colors group"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={`mailto:${site.email}?subject=Consulting%20Inquiry`}
                className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              >
                Direct Inquiry
              </a>
            </div>
          </div>
        </div>

        {/* Right High-End Editorial Portrait Presentation */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm sm:max-w-md">
            {/* Pure Architectural Frame */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] shadow-md">
              <Image
                src="/images/akhil-hero.jpg"
                alt="Akhil Dondapati — AI/ML Engineer & Data Analyst"
                fill
                priority
                className="object-cover object-[center_18%] filter contrast-[1.02] brightness-[0.99]"
                sizes="(max-width: 768px) 100vw, 420px"
              />

              {/* Gentle Natural Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-page)]/40 via-transparent to-transparent pointer-events-none" />

              {/* Minimal Caption */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[var(--text-primary)] backdrop-blur-md px-3 py-1.5 rounded-lg bg-[var(--bg-surface)]/80 border border-[var(--border-editorial)]">
                <span>Akhil Dondapati</span>
                <span className="opacity-80">Portrait</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Rule */}
      <div className="editorial-divider pt-6 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
        <span>01 — Selected Works</span>
        <span>2024 — Present</span>
      </div>
    </section>
  );
}
