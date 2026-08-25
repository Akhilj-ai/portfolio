"use client";

import React from "react";
import { site, services, skillCategories } from "@/lib/site";
import { Heart, Compass, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export function NatureAboutSkills() {
  return (
    <section id="about" className="py-24 bg-[#f4f5ee]/60 border-y border-[#e2e8df]">
      <div className="max-w-6xl mx-auto px-6 space-y-24">
        {/* ========================================================================= */}
        {/* 1. ABOUT & ENGINEERING PHILOSOPHY */}
        {/* ========================================================================= */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8ede4] border border-[#cbd5c0] text-xs font-medium text-[#234832]">
              <Compass className="h-3.5 w-3.5 text-[#3b6e4d]" />
              <span>Philosophy & Background</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#18261e] leading-tight">
              Natural first, technological second.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#4a5c50] leading-relaxed">
            <p>
              {site.aboutText}
            </p>
            <p>
              Rather than rushing to deploy ungrounded models, I believe the most enduring AI systems are built on disciplined data foundations, deterministic checks, and transparent human-in-the-loop workflows.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white border border-[#e2e8df] space-y-1">
                <span className="text-xs font-semibold text-[#234832] flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#3b6e4d]" />
                  <span>Verifiable Provenance</span>
                </span>
                <p className="text-xs text-[#728478]">
                  Every generated synthesis cites verifiable source documents.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#e2e8df] space-y-1">
                <span className="text-xs font-semibold text-[#234832] flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#3b6e4d]" />
                  <span>Zero Hallucination Tolerance</span>
                </span>
                <p className="text-xs text-[#728478]">
                  Deterministic boundaries for high-stakes business environments.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. SERVICES — WHAT I BUILD */}
        {/* ========================================================================= */}
        <div id="services" className="space-y-10 pt-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3b6e4d]">
              Services & Offerings
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#18261e]">
              What I Build for Clients & Teams
            </h3>
            <p className="text-xs sm:text-sm text-[#5c6e62]">
              Concrete assets and pipelines engineered to solve operational friction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv) => (
              <div
                key={srv.number}
                className="p-6 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-3 hover:border-[#8da58f] transition-all hover:shadow-md"
              >
                <span className="text-xs font-semibold text-[#3b6e4d] font-mono block">
                  {srv.number}
                </span>
                <h4 className="text-base font-semibold text-[#18261e]">{srv.title}</h4>
                <p className="text-xs text-[#5c6e62] leading-relaxed">{srv.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. SKILLS ARSENAL */}
        {/* ========================================================================= */}
        <div id="skills" className="space-y-8 pt-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3a6888]">
              Technical Disciplines
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#18261e]">
              Skills & Engineering Arsenal
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {skillCategories.map((cat) => (
              <div
                key={cat.category}
                className="p-6 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-4"
              >
                <h4 className="text-sm font-semibold text-[#234832] pb-3 border-b border-[#e2e8df]">
                  {cat.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-[#f4f5ee] border border-[#e2e8df] text-xs font-medium text-[#334138]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
