"use client";

import React from "react";
import { processSteps } from "@/lib/site";

export function EditorialProcess() {
  return (
    <section id="process" className="py-28 px-6 sm:px-10 max-w-7xl mx-auto space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--border-editorial)]">
        <div className="space-y-2">
          <span className="editorial-number block">INDEX 03</span>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            How I Build
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] font-mono max-w-md">
          A disciplined, six-stage engineering method designed for reliability, clarity, and reproducible results.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {processSteps.map((step) => (
          <div
            key={step.step}
            className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-4 hover:border-[var(--text-primary)] transition-colors"
          >
            <span className="editorial-number text-base text-[var(--accent-leaf)] font-bold block">
              {step.step}
            </span>
            <h3 className="font-editorial text-2xl text-[var(--text-primary)]">{step.title}</h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
