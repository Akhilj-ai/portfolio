"use client";

import React from "react";
import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowDown, ArrowUpRight, Sparkles, Compass } from "lucide-react";

export function NatureHero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 px-6 nature-gradient-hero overflow-hidden">
      {/* Subtle Ambient Shapes */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#e2edf8]/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#e8ede4]/70 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Headline & Bio */}
        <div className="lg:col-span-7 space-y-7 text-left">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e8ede4]/80 border border-[#cbd5c0]/80 text-xs font-medium text-[#234832]">
            <span className="h-2 w-2 rounded-full bg-[#3b6e4d] animate-pulse" />
            <span>Available for AI Engineering & Consulting</span>
            <span className="text-[#8da58f]">·</span>
            <span className="text-[#4a5c50]">{site.location}</span>
          </div>

          {/* Identity & Subheading */}
          <div className="space-y-2">
            <h1 className="text-sm font-semibold tracking-wide uppercase text-[#3b6e4d]">
              {site.name}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-[#728478] tracking-normal">
              {site.role}
            </p>
          </div>

          {/* Hero Main Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#18261e] leading-[1.15] tracking-tight font-normal">
            “I build AI that solves <br className="hidden sm:inline" />
            <span className="italic text-[#234832]">real business problems.</span>”
          </h2>

          {/* Hero Subtext */}
          <p className="text-sm sm:text-base text-[#4a5c50] max-w-xl leading-relaxed font-normal">
            {site.heroSubtext}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#work"
              className="px-6 py-3 rounded-full bg-[#234832] hover:bg-[#1b3b28] text-white text-xs sm:text-sm font-medium transition-all shadow-sm flex items-center gap-2 group"
            >
              <span>Explore My Work</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-white/90 hover:bg-white text-[#234832] border border-[#cbd5c0] text-xs sm:text-sm font-medium transition-all hover:border-[#8da58f]"
            >
              Start a Conversation
            </a>
          </div>

          {/* Core Focus Badges */}
          <div className="pt-6 border-t border-[#e2e8df]/80 flex flex-wrap gap-2.5">
            {["RAG Systems", "Predictive ML", "Power BI Dashboards", "Statistical Modeling"].map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full bg-[#f4f5ee] border border-[#e2e8df] text-[11px] font-medium text-[#4a5c50]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Natural Portrait Presentation */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm sm:max-w-md">
            {/* Soft Organic Backing Card */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#e8ede4] via-[#f0ece1] to-[#e2edf8] p-3 border border-[#cbd5c0]/60 shadow-lg shadow-[#234832]/5">
              <div className="relative h-[420px] sm:h-[480px] w-full rounded-2xl overflow-hidden bg-[#fafafa]">
                <Image
                  src="/images/akhil-hero.jpg"
                  alt="Akhil Dondapati Portrait"
                  fill
                  priority
                  className="object-cover object-top filter contrast-[1.02] brightness-[0.98]"
                  sizes="(max-width: 768px) 100vw, 420px"
                />

                {/* Subtle Soft Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#18261e]/40 via-transparent to-transparent" />

                {/* Quiet Card Caption */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold text-[#18261e] block">
                      {site.name}
                    </span>
                    <span className="text-[10px] text-[#728478] block">
                      Autonomous Intelligence & Data Products
                    </span>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-[#3b6e4d]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
