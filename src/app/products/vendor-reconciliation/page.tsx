"use client";

import React, { useState } from "react";
import Link from "next/link";
import { featuredWork02, site } from "@/lib/site";
import { GithubIcon } from "@/components/icons";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  Layers,
  Scale,
} from "lucide-react";

function VendorReconConsole() {
  const [reconciling, setReconciling] = useState(false);

  const handleSimulate = () => {
    setReconciling(true);
    setTimeout(() => setReconciling(false), 500);
  };

  const invoiceItems = [
    {
      sku: "SKU-9920",
      desc: "Cloud Compute Node Instance (Tier-2)",
      invRate: "$420.00",
      poRate: "$420.00",
      status: "100% Parity Match",
      isMatch: true,
    },
    {
      sku: "SKU-4412",
      desc: "High-Throughput Vector DB Shards",
      invRate: "$850.00",
      poRate: "$850.00",
      status: "100% Parity Match",
      isMatch: true,
    },
    {
      sku: "SKU-1088",
      desc: "Network Egress Over-Quota Billing",
      invRate: "$280.00",
      poRate: "$250.00",
      status: "Rate Variance (+$30.00)",
      isMatch: false,
    },
  ];

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] space-y-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border-editorial)] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-sky)] animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-medium">
            Deterministic Reconciliation Matrix
          </span>
        </div>
        <button
          onClick={handleSimulate}
          disabled={reconciling}
          className="px-4 py-1.5 rounded-full bg-[var(--text-primary)] hover:bg-[var(--accent-forest)] text-[var(--bg-page)] text-xs font-mono uppercase tracking-wider transition-colors"
        >
          {reconciling ? "Auditing..." : "Re-Run Match"}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-editorial)] text-[var(--text-muted)] text-[10px] uppercase tracking-wider">
              <th className="py-2.5 px-3">Item / SKU</th>
              <th className="py-2.5 px-3">Description</th>
              <th className="py-2.5 px-3">Invoice Rate</th>
              <th className="py-2.5 px-3">PO Rate</th>
              <th className="py-2.5 px-3">Parity Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-editorial)]/60">
            {invoiceItems.map((item, idx) => (
              <tr key={idx} className="hover:bg-[var(--bg-surface)]">
                <td className="py-3 px-3 text-[var(--text-primary)] font-medium">{item.sku}</td>
                <td className="py-3 px-3 text-[var(--text-secondary)]">{item.desc}</td>
                <td className="py-3 px-3 text-[var(--text-primary)]">{item.invRate}</td>
                <td className="py-3 px-3 text-[var(--text-muted)]">{item.poRate}</td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] ${
                      item.isMatch
                        ? "bg-[var(--bg-surface)] text-[var(--accent-leaf)] border border-[var(--border-editorial)]"
                        : "bg-amber-500/10 text-amber-500 border border-amber-500/30"
                    }`}
                  >
                    {item.isMatch ? (
                      <CheckCircle2 className="h-3 w-3 text-[var(--accent-leaf)]" />
                    ) : (
                      <AlertTriangle className="h-3 w-3 text-amber-500" />
                    )}
                    <span>{item.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-xs font-mono text-[var(--text-secondary)] flex items-center justify-between">
        <span>Automated Voucher Generated: <strong>VCH-2024-0914</strong></span>
        <span className="text-[var(--accent-leaf)]">Reconciliation Status: Approved with Variance Note</span>
      </div>
    </div>
  );
}

export default function VendorReconciliationCaseStudyPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] py-20 px-6 sm:px-10">
      <article className="max-w-4xl mx-auto space-y-16">
        {/* Navigation Back */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio Index</span>
          </Link>
        </div>

        {/* Header Block */}
        <header className="space-y-4 pb-8 border-b border-[var(--border-editorial)]">
          <div className="flex items-center gap-3 text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest">
            <span>Case Study</span>
            <span>·</span>
            <span>{featuredWork02.category}</span>
            <span>·</span>
            <span>{featuredWork02.year}</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[var(--text-primary)] tracking-tight">
            {featuredWork02.title}
          </h1>
          <p className="text-sm font-mono text-[var(--accent-sky)] uppercase tracking-wider">
            {featuredWork02.subtitle}
          </p>
        </header>

        {/* Deterministic Principle Note */}
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-xs font-mono text-[var(--text-secondary)]">
          <strong>Engineering Principle:</strong> {featuredWork02.deterministicNote}
        </div>

        {/* 01 — THE PROBLEM */}
        <section className="space-y-4">
          <span className="editorial-number block">01 — THE PROBLEM</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Manual statement auditing & ledger discrepancies
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {featuredWork02.problem}
          </p>
        </section>

        {/* 02 — THE APPROACH */}
        <section className="space-y-4">
          <span className="editorial-number block">02 — THE APPROACH</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Deterministic line-item comparison with AI explanations
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {featuredWork02.approach}
          </p>
        </section>

        {/* 03 — ARCHITECTURE */}
        <section className="space-y-6">
          <span className="editorial-number block">03 — ARCHITECTURE</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Reconciliation Pipeline Sequence
          </h2>

          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {featuredWork02.reconFlow.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span className="px-3 py-1 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--text-primary)]">
                    {step}
                  </span>
                  {idx < featuredWork02.reconFlow.length - 1 && (
                    <span className="text-[var(--text-muted)]">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — IMPLEMENTATION & PREVIEW */}
        <section className="space-y-6">
          <span className="editorial-number block">04 — IMPLEMENTATION</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Line-by-Line Parity Validation
          </h2>
          <VendorReconConsole />
        </section>

        {/* 05 — RESULT */}
        <section className="space-y-4">
          <span className="editorial-number block">05 — RESULT</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Automated Audit Readiness
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {featuredWork02.result}
          </p>
        </section>

        {/* 06 — TECHNOLOGY */}
        <section className="space-y-4">
          <span className="editorial-number block">06 — TECHNOLOGY</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">Engineering Stack</h2>
          <div className="flex flex-wrap gap-2">
            {featuredWork02.actualStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-xs font-mono text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 07 — GITHUB / DEMO */}
        <section className="space-y-4 pt-6 border-t border-[var(--border-editorial)]">
          <span className="editorial-number block">07 — REPOSITORY</span>
          <div className="flex items-center gap-4">
            <a
              href={featuredWork02.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text-primary)] hover:bg-[var(--accent-forest)] text-[var(--bg-page)] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <GithubIcon className="h-4 w-4" />
              <span>View Source on GitHub</span>
            </a>
          </div>
        </section>
      </article>
    </main>
  );
}
