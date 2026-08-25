"use client";

import React from "react";
import { experience, education, certifications } from "@/lib/site";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export function NatureTimeline() {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto space-y-20">
      {/* Header */}
      <div className="max-w-2xl space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#3b6e4d]">
          Background & Credentials
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#18261e] tracking-tight">
          Experience, Education & Certifications
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* ========================================================================= */}
        {/* 1. APPLIED INTERNSHIPS */}
        {/* ========================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-[#e2e8df]">
            <Briefcase className="h-4 w-4 text-[#3b6e4d]" />
            <h3 className="text-lg font-serif text-[#18261e]">Applied Experience</h3>
          </div>

          <div className="space-y-4">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-[#e2e8df] shadow-sm space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#234832]">{exp.company}</span>
                  <span className="text-[#728478] font-mono text-[11px]">{exp.period}</span>
                </div>
                <h4 className="text-sm font-semibold text-[#18261e]">{exp.role}</h4>
                <p className="text-xs text-[#5c6e62] leading-relaxed">{exp.details}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-[#f4f5ee] text-[10px] text-[#4a5c50] border border-[#e2e8df]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. FORMAL EDUCATION */}
        {/* ========================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-[#e2e8df]">
            <GraduationCap className="h-4 w-4 text-[#3a6888]" />
            <h3 className="text-lg font-serif text-[#18261e]">Academic Foundations</h3>
          </div>

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-[#e2e8df] shadow-sm space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#18261e]">{edu.title}</span>
                  <span className="text-[#728478] font-mono text-[11px]">{edu.period}</span>
                </div>
                <div className="text-xs text-[#3b6e4d] font-medium">{edu.place}</div>
                <p className="text-xs text-[#5c6e62] leading-relaxed">{edu.details}</p>
                <span className="inline-block text-[11px] font-mono font-medium text-[#234832] bg-[#e8ede4] px-2 py-0.5 rounded">
                  {edu.grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. VERIFIED CERTIFICATIONS */}
      {/* ========================================================================= */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center gap-2 pb-3 border-b border-[#e2e8df]">
          <Award className="h-4 w-4 text-[#d4af37]" />
          <h3 className="text-lg font-serif text-[#18261e]">Verified Certifications</h3>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white border border-[#e2e8df] shadow-sm space-y-1"
            >
              <span className="text-[10px] uppercase font-semibold text-[#728478] block">
                {cert.issuer}
              </span>
              <h4 className="text-xs font-semibold text-[#18261e] leading-snug">{cert.name}</h4>
              <span className="inline-block text-[10px] text-[#3b6e4d] font-mono font-medium">
                {cert.score}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
