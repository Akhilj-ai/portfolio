"use client";

import React from "react";
import { site, education, experience, skillGroups } from "@/lib/site";

export function EditorialAbout() {
  return (
    <section id="about" className="py-28 bg-[var(--bg-surface)] border-y border-[var(--border-editorial)]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-24">
        {/* ========================================================================= */}
        {/* 1. SHORT EDITORIAL INTRODUCTION */}
        {/* ========================================================================= */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="editorial-number block">ABOUT & BACKGROUND</span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)]">
              Grounded, practical intelligence.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            <p className="font-editorial text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
              {site.editorialIntro}
            </p>
            <p>
              I believe the most effective AI applications are those that respect domain boundaries, keep financial calculations deterministic, and eliminate guesswork through explicit citation and verifiable context.
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. EXPERIENCE TIMELINE & EDUCATION */}
        {/* ========================================================================= */}
        <div className="grid lg:grid-cols-12 gap-12 pt-8 border-t border-[var(--border-editorial)]">
          {/* Experience Timeline */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-1">
              <span className="editorial-number block">APPLIED EXPERIENCE</span>
              <h3 className="font-editorial text-2xl text-[var(--text-primary)]">Experience Timeline</h3>
            </div>

            <div className="space-y-6">
              {experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-semibold text-[var(--text-primary)]">{exp.company}</span>
                    <span className="text-[var(--text-muted)]">{exp.period}</span>
                  </div>
                  <div className="text-xs font-mono text-[var(--accent-leaf)] uppercase tracking-wider">
                    {exp.role}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{exp.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-1">
              <span className="editorial-number block">ACADEMIC CREDENTIALS</span>
              <h3 className="font-editorial text-2xl text-[var(--text-primary)]">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-semibold text-[var(--text-primary)]">{edu.degree}</span>
                    <span className="text-[var(--text-muted)]">{edu.period}</span>
                  </div>
                  <div className="text-xs font-mono text-[var(--accent-sky)] uppercase tracking-wider">
                    {edu.institution}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. SKILLS */}
        {/* ========================================================================= */}
        <div id="skills" className="space-y-8 pt-8 border-t border-[var(--border-editorial)]">
          <div className="space-y-1">
            <span className="editorial-number block">CORE COMPETENCIES</span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
              Skills & Disciplines
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((grp) => (
              <div
                key={grp.category}
                className="p-6 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] space-y-4"
              >
                <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-[var(--text-primary)] pb-3 border-b border-[var(--border-editorial)]">
                  {grp.category}
                </h4>
                <div className="space-y-2 text-xs font-mono text-[var(--text-secondary)]">
                  {grp.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-leaf)]" />
                      <span>{skill}</span>
                    </div>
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
