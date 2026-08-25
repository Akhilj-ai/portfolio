"use client";

import React from "react";
import Link from "next/link";
import {
  primaryFlagship,
  secondaryFlagship,
  predictiveMLProjects,
  dataAnalyticsProjects,
} from "@/lib/site";
import { GithubIcon } from "@/components/icons";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  Brain,
  Scale,
  LineChart,
} from "lucide-react";

export function NatureProjects() {
  return (
    <section id="work" className="py-24 px-6 max-w-6xl mx-auto space-y-20">
      {/* Section Header */}
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8ede4] border border-[#cbd5c0] text-xs font-medium text-[#234832]">
          <Sparkles className="h-3.5 w-3.5 text-[#3b6e4d]" />
          <span>Selected Work & Prototypes</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#18261e] tracking-tight">
          Systems engineered for precision and real-world utility
        </h2>
        <p className="text-xs sm:text-sm text-[#5c6e62] leading-relaxed">
          Grounded architectures designed to eliminate hallucinations in high-stakes domains and surface actionable intelligence.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 1. PRIMARY FLAGSHIP — MATERNAL CARE RAG */}
      {/* ========================================================================= */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white/90 border border-[#e2e8df] shadow-sm space-y-8 relative overflow-hidden">
        {/* Subtle Green/Sky Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#e8ede4]/50 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#e2e8df]">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3b6e4d]">
              {primaryFlagship.badge}
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#18261e]">
              {primaryFlagship.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5c6e62] max-w-2xl leading-relaxed">
              {primaryFlagship.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={primaryFlagship.href}
              className="px-5 py-2.5 rounded-full bg-[#234832] hover:bg-[#1b3b28] text-white text-xs font-medium transition-colors shadow-sm flex items-center gap-1.5"
            >
              <span>Explore Interactive Prototype</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={primaryFlagship.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#f4f5ee] hover:bg-[#e8ede4] text-[#234832] border border-[#cbd5c0] text-xs font-medium transition-colors flex items-center gap-1.5"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Breakdown: Problem, Solution, Technology, Result */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2 p-5 rounded-2xl bg-[#fbfbf8] border border-[#e2e8df]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#728478] block">
              Problem
            </span>
            <p className="text-xs text-[#334138] leading-relaxed">{primaryFlagship.problem}</p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-[#fbfbf8] border border-[#e2e8df]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3b6e4d] block">
              Solution
            </span>
            <p className="text-xs text-[#334138] leading-relaxed">{primaryFlagship.solution}</p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-[#fbfbf8] border border-[#e2e8df]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3a6888] block">
              Technology
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {primaryFlagship.technology.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-white border border-[#cbd5c0] text-[10px] font-medium text-[#234832]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-[#e8ede4]/50 border border-[#cbd5c0]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#234832] block">
              Verified Result
            </span>
            <p className="text-xs text-[#234832] leading-relaxed font-medium">
              {primaryFlagship.result}
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SECONDARY FLAGSHIP — VENDOR RECONCILIATION COPILOT */}
      {/* ========================================================================= */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white/90 border border-[#e2e8df] shadow-sm space-y-8 relative overflow-hidden">
        {/* Subtle Sky/Sand Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#e2edf8]/50 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#e2e8df]">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3a6888]">
              {secondaryFlagship.badge}
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#18261e]">
              {secondaryFlagship.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5c6e62] max-w-2xl leading-relaxed">
              {secondaryFlagship.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={secondaryFlagship.href}
              className="px-5 py-2.5 rounded-full bg-[#234832] hover:bg-[#1b3b28] text-white text-xs font-medium transition-colors shadow-sm flex items-center gap-1.5"
            >
              <span>Explore Interactive Prototype</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={secondaryFlagship.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#f4f5ee] hover:bg-[#e8ede4] text-[#234832] border border-[#cbd5c0] text-xs font-medium transition-colors flex items-center gap-1.5"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Breakdown: Problem, Solution, Technology, Result */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2 p-5 rounded-2xl bg-[#fbfbf8] border border-[#e2e8df]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#728478] block">
              Problem
            </span>
            <p className="text-xs text-[#334138] leading-relaxed">{secondaryFlagship.problem}</p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-[#fbfbf8] border border-[#e2e8df]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3a6888] block">
              Solution
            </span>
            <p className="text-xs text-[#334138] leading-relaxed">{secondaryFlagship.solution}</p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-[#fbfbf8] border border-[#e2e8df]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3b6e4d] block">
              Technology
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {secondaryFlagship.technology.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-white border border-[#cbd5c0] text-[10px] font-medium text-[#234832]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-[#e2edf8]/50 border border-[#c5dcfa]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3a6888] block">
              Verified Result
            </span>
            <p className="text-xs text-[#1e382b] leading-relaxed font-medium">
              {secondaryFlagship.result}
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. PREDICTIVE MACHINE LEARNING LAB */}
      {/* ========================================================================= */}
      <div className="space-y-8 pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3b6e4d]">
              Statistical Modeling
            </span>
            <h3 className="text-2xl font-serif text-[#18261e]">
              Predictive Machine Learning
            </h3>
          </div>
          <span className="text-xs font-medium text-[#728478]">4 Projects</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {predictiveMLProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-7 rounded-3xl bg-white border border-[#e2e8df] shadow-sm flex flex-col justify-between hover:border-[#8da58f] transition-all hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#e8ede4] text-[#234832] text-[11px] font-medium border border-[#cbd5c0]">
                    {proj.badge}
                  </span>
                  <span className="text-[11px] text-[#728478] font-medium">{proj.category}</span>
                </div>

                <h4 className="text-xl font-serif text-[#18261e]">{proj.title}</h4>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-[#fbfbf8] border border-[#e2e8df]">
                    <span className="text-[10px] font-semibold uppercase text-[#728478] block">
                      Problem:
                    </span>
                    <p className="text-[#334138] leading-snug mt-0.5">{proj.problem}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#fbfbf8] border border-[#e2e8df]">
                    <span className="text-[10px] font-semibold uppercase text-[#3b6e4d] block">
                      Solution:
                    </span>
                    <p className="text-[#334138] leading-snug mt-0.5">{proj.solution}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#e8ede4]/40 border border-[#cbd5c0]">
                    <span className="text-[10px] font-semibold uppercase text-[#234832] block">
                      Result:
                    </span>
                    <p className="text-[#234832] leading-snug mt-0.5 font-medium">{proj.result}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e2e8df] flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {proj.technology.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-[#f4f5ee] border border-[#e2e8df] text-[10px] text-[#4a5c50]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full hover:bg-[#e8ede4] text-[#4a5c50] hover:text-[#18261e] transition-colors"
                  aria-label={`View ${proj.title} on GitHub`}
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. POWER BI & DATA ANALYTICS */}
      {/* ========================================================================= */}
      <div className="space-y-8 pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3a6888]">
              Business Intelligence & Analytics
            </span>
            <h3 className="text-2xl font-serif text-[#18261e]">
              Power BI & Exploratory Data Analysis
            </h3>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {dataAnalyticsProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-7 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-4 hover:border-[#8da58f] transition-all hover:shadow-md"
            >
              <span className="px-3 py-1 rounded-full bg-[#e2edf8] text-[#3a6888] text-[11px] font-medium border border-[#c5dcfa]">
                {proj.badge}
              </span>

              <h4 className="text-xl font-serif text-[#18261e]">{proj.title}</h4>

              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-[#fbfbf8] border border-[#e2e8df]">
                  <span className="text-[10px] font-semibold uppercase text-[#728478] block">
                    Problem:
                  </span>
                  <p className="text-[#334138] leading-snug mt-0.5">{proj.problem}</p>
                </div>

                <div className="p-3 rounded-xl bg-[#fbfbf8] border border-[#e2e8df]">
                  <span className="text-[10px] font-semibold uppercase text-[#3a6888] block">
                    Solution:
                  </span>
                  <p className="text-[#334138] leading-snug mt-0.5">{proj.solution}</p>
                </div>

                <div className="p-3 rounded-xl bg-[#e2edf8]/40 border border-[#c5dcfa]">
                  <span className="text-[10px] font-semibold uppercase text-[#18261e] block">
                    Result:
                  </span>
                  <p className="text-[#18261e] leading-snug mt-0.5 font-medium">{proj.result}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {proj.technology.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-[#f4f5ee] border border-[#e2e8df] text-[10px] text-[#4a5c50]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
