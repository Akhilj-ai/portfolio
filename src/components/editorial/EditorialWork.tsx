"use client";

import React from "react";
import Link from "next/link";
import {
  featuredWork01,
  featuredWork02,
  secondaryProjects,
} from "@/lib/site";
import { GithubIcon } from "@/components/icons";
import { ArrowUpRight, CheckCircle2, ArrowRight } from "lucide-react";

export function EditorialWork() {
  return (
    <section id="work" className="py-28 px-6 sm:px-10 max-w-7xl mx-auto space-y-28">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--border-editorial)]">
        <div className="space-y-2">
          <span className="editorial-number block">INDEX 01</span>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            Selected Works
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] font-mono max-w-md">
          A curated record of grounded AI applications, RAG pipelines, deterministic financial workflows, and predictive models.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* FEATURED WORK #01: MATERNAL CARE CHATBOT (RAG) */}
      {/* ========================================================================= */}
      <div className="space-y-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-widest">
                <span>Featured 01</span>
                <span>·</span>
                <span>{featuredWork01.category}</span>
                <span>·</span>
                <span>{featuredWork01.year}</span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)] leading-tight">
                {featuredWork01.title}
              </h3>
              <p className="text-xs font-mono text-[var(--accent-leaf)] uppercase tracking-wider">
                {featuredWork01.subtitle}
              </p>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {featuredWork01.shortDesc}
            </p>

            {/* Problem & Approach Brief */}
            <div className="space-y-3 pt-2 text-xs text-[var(--text-secondary)]">
              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                  Problem Context:
                </span>
                <p>{featuredWork01.problem}</p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-leaf)] block">
                  Grounding Solution:
                </span>
                <p>{featuredWork01.approach}</p>
              </div>
            </div>

            {/* Visible Clinical Disclaimer */}
            <div className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-[11px] font-mono text-[var(--text-secondary)]">
              <strong>Note:</strong> {featuredWork01.disclaimer}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={featuredWork01.caseStudyHref}
                className="px-5 py-2.5 rounded-full bg-[var(--text-primary)] hover:bg-[var(--accent-forest)] text-[var(--bg-page)] text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href={featuredWork01.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-full border border-[var(--border-editorial)] hover:border-[var(--text-primary)] text-[var(--text-primary)] text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Visual & Architecture Showcase */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--border-editorial)] pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-medium">
                  RAG Execution Architecture
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--accent-leaf)]">
                  Ollama / Phi-3 Mini Active
                </span>
              </div>

              {/* RAG Linear Flow */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
                  Pipeline Step Flow
                </span>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                  {featuredWork01.ragFlow.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <span className="px-2.5 py-1 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--text-primary)]">
                        {step}
                      </span>
                      {idx < featuredWork01.ragFlow.length - 1 && (
                        <span className="text-[var(--text-muted)]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Actual Curated Knowledge Sources */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
                  Curated Clinical Knowledge Corpus
                </span>
                <div className="grid sm:grid-cols-2 gap-2 text-xs">
                  {featuredWork01.actualSources.map((src, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--text-secondary)] flex items-center gap-2"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-leaf)] shrink-0" />
                      <span className="text-[11px] leading-snug">{src}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Tags */}
              <div className="space-y-2 pt-2 border-t border-[var(--border-editorial)]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
                  Actual Engineering Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {featuredWork01.actualStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[11px] font-mono text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="editorial-divider" />

      {/* ========================================================================= */}
      {/* FEATURED WORK #02: VENDOR RECONCILIATION COPILOT */}
      {/* ========================================================================= */}
      <div className="space-y-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-widest">
                <span>Featured 02</span>
                <span>·</span>
                <span>{featuredWork02.category}</span>
                <span>·</span>
                <span>{featuredWork02.year}</span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)] leading-tight">
                {featuredWork02.title}
              </h3>
              <p className="text-xs font-mono text-[var(--accent-sky)] uppercase tracking-wider">
                {featuredWork02.subtitle}
              </p>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {featuredWork02.shortDesc}
            </p>

            {/* Problem & Approach Brief */}
            <div className="space-y-3 pt-2 text-xs text-[var(--text-secondary)]">
              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                  Problem Context:
                </span>
                <p>{featuredWork02.problem}</p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sky)] block">
                  Hybrid Approach:
                </span>
                <p>{featuredWork02.approach}</p>
              </div>
            </div>

            {/* Deterministic Clarity Note */}
            <div className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-[11px] font-mono text-[var(--text-secondary)]">
              <strong>Engineering Principle:</strong> {featuredWork02.deterministicNote}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={featuredWork02.caseStudyHref}
                className="px-5 py-2.5 rounded-full bg-[var(--text-primary)] hover:bg-[var(--accent-forest)] text-[var(--bg-page)] text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href={featuredWork02.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-full border border-[var(--border-editorial)] hover:border-[var(--text-primary)] text-[var(--text-primary)] text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Workflow Showcase */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--border-editorial)] pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-medium">
                  Deterministic Audit & AI Summary Workflow
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--accent-sky)]">
                  Exact Parity Rules
                </span>
              </div>

              {/* Workflow Flow */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
                  Reconciliation Sequence
                </span>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                  {featuredWork02.reconFlow.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <span className="px-2.5 py-1 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--text-primary)]">
                        {step}
                      </span>
                      {idx < featuredWork02.reconFlow.length - 1 && (
                        <span className="text-[var(--text-muted)]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Sample Line Item Matching Preview */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
                  Deterministic Parity Matrix
                </span>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border-editorial)] text-[var(--text-muted)] text-[10px]">
                        <th className="py-2">Line Item</th>
                        <th className="py-2">Invoice Rate</th>
                        <th className="py-2">PO Rate</th>
                        <th className="py-2">Parity Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-editorial)]/60 text-[11px]">
                      <tr>
                        <td className="py-2 text-[var(--text-primary)]">Compute Cluster Node</td>
                        <td className="py-2">$420.00</td>
                        <td className="py-2">$420.00</td>
                        <td className="py-2 text-[var(--accent-leaf)]">100% Match</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-[var(--text-primary)]">Vector Shards (x4)</td>
                        <td className="py-2">$850.00</td>
                        <td className="py-2">$850.00</td>
                        <td className="py-2 text-[var(--accent-leaf)]">100% Match</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-[var(--text-primary)]">Network Over-Quota</td>
                        <td className="py-2">$280.00</td>
                        <td className="py-2">$250.00</td>
                        <td className="py-2 text-amber-500">Variance (+$30)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Technology Tags */}
              <div className="space-y-2 pt-2 border-t border-[var(--border-editorial)]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
                  Core Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {featuredWork02.actualStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[11px] font-mono text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="editorial-divider" />

      {/* ========================================================================= */}
      {/* SECONDARY WORK */}
      {/* ========================================================================= */}
      <div className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <div className="space-y-1">
            <span className="editorial-number block">INDEX 02</span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
              Predictive Models & Analytics Projects
            </h3>
          </div>
          <span className="text-xs font-mono text-[var(--text-muted)]">5 Selected Studies</span>
        </div>

        <div className="divide-y divide-[var(--border-editorial)] border-y border-[var(--border-editorial)]">
          {secondaryProjects.map((proj) => (
            <div
              key={proj.number}
              className="py-8 grid md:grid-cols-12 gap-6 items-start hover:bg-[var(--bg-surface)]/50 transition-colors px-4 -mx-4 rounded-xl"
            >
              <div className="md:col-span-1 text-[11px] font-mono text-[var(--text-muted)]">
                {proj.number}
              </div>

              <div className="md:col-span-4 space-y-1">
                <h4 className="font-editorial text-xl text-[var(--text-primary)]">{proj.title}</h4>
                <span className="text-xs font-mono text-[var(--accent-leaf)] uppercase tracking-wider">
                  {proj.category}
                </span>
              </div>

              <div className="md:col-span-5 text-xs text-[var(--text-secondary)] leading-relaxed">
                {proj.description}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {proj.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-[10px] font-mono text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 flex justify-start md:justify-end">
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent-leaf)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
