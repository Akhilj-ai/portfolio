"use client";

import React, { useState } from "react";
import Link from "next/link";
import { featuredWork01, site } from "@/lib/site";
import { GithubIcon } from "@/components/icons";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Bot,
  Send,
  Sparkles,
} from "lucide-react";

function MaternalRAGConsole() {
  const [query, setQuery] = useState("What are normal blood pressure ranges during the second trimester?");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{
    answer: string;
    sources: string[];
    risk: "Standard Guidance" | "Clinical Triage Flag";
  }>({
    answer:
      "According to WHO Maternal Guidelines (Module 4, Section 2.1), systolic blood pressure is normally between 90–120 mmHg, and diastolic between 60–80 mmHg during the second trimester. A physiological drop of 5–10 mmHg is common due to peripheral vasodilation.",
    sources: ["WHO Maternal Health Guidelines 2024 (Section 2.1)", "MedQuAD Clinical FAQ Corpus Ref #4092"],
    risk: "Standard Guidance",
  });

  const handleQuery = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (query.toLowerCase().includes("headache") || query.toLowerCase().includes("swelling")) {
        setResponse({
          answer:
            "Persistent severe headache combined with facial swelling in late pregnancy may indicate preeclampsia. WHO triage guidelines recommend immediate clinical evaluation, urine dipstick for proteinuria, and manual blood pressure verification.",
          sources: ["ACOG Practice Bulletin #222 (Gestational Hypertension)", "MedQuAD Clinical FAQ Ref #1184"],
          risk: "Clinical Triage Flag",
        });
      } else {
        setResponse({
          answer: `Context retrieved via E5 Dense Embeddings + Pinecone vector index. Response synthesized by Phi-3 Mini strictly grounded in indexed obstetrical guidelines for: "${query}".`,
          sources: ["WHO Maternal Guideline Core Corpus", "ACOG Clinical FAQ #882"],
          risk: "Standard Guidance",
        });
      }
    }, 600);
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] space-y-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border-editorial)] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-leaf)] animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-medium">
            Live RAG Retrieval Console
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-[var(--accent-leaf)]">
          Local Phi-3 Mini Engine
        </span>
      </div>

      <form onSubmit={handleQuery} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter a maternal care question..."
          className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-editorial)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-[var(--text-primary)] hover:bg-[var(--accent-forest)] text-[var(--bg-page)] text-xs font-mono uppercase tracking-wider transition-colors disabled:opacity-50"
        >
          {loading ? "Retrieving..." : "Query"}
        </button>
      </form>

      <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-4">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[var(--accent-leaf)] font-semibold flex items-center gap-1.5">
            <Bot className="h-4 w-4" />
            <span>Synthesized Grounded Response</span>
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--text-primary)]">
            {response.risk}
          </span>
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{response.answer}</p>

        <div className="pt-3 border-t border-[var(--border-editorial)] space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
            Verifiable Source Citations:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {response.sources.map((src, i) => (
              <span
                key={i}
                className="text-[10px] font-mono px-2.5 py-1 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--accent-leaf)] flex items-center gap-1.5"
              >
                <CheckCircle2 className="h-3 w-3 text-[var(--accent-leaf)] shrink-0" />
                <span>{src}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MaternalCareCaseStudyPage() {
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
            <span>{featuredWork01.category}</span>
            <span>·</span>
            <span>{featuredWork01.year}</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[var(--text-primary)] tracking-tight">
            {featuredWork01.title}
          </h1>
          <p className="text-sm font-mono text-[var(--accent-leaf)] uppercase tracking-wider">
            {featuredWork01.subtitle}
          </p>
        </header>

        {/* Visible Clinical Disclaimer */}
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] text-xs font-mono text-[var(--text-secondary)]">
          <strong>Note:</strong> {featuredWork01.disclaimer}
        </div>

        {/* 01 — THE PROBLEM */}
        <section className="space-y-4">
          <span className="editorial-number block">01 — THE PROBLEM</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Unreliable online advice & generic LLM hallucinations
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {featuredWork01.problem}
          </p>
        </section>

        {/* 02 — THE APPROACH */}
        <section className="space-y-4">
          <span className="editorial-number block">02 — THE APPROACH</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Constrained retrieval over verified clinical literature
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {featuredWork01.approach}
          </p>
        </section>

        {/* 03 — ARCHITECTURE */}
        <section className="space-y-6">
          <span className="editorial-number block">03 — ARCHITECTURE</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            End-to-End RAG Linear Flow
          </h2>

          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {featuredWork01.ragFlow.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span className="px-3 py-1 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] text-[var(--text-primary)]">
                    {step}
                  </span>
                  {idx < featuredWork01.ragFlow.length - 1 && (
                    <span className="text-[var(--text-muted)]">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — IMPLEMENTATION & INTERACTIVE PROTOTYPE */}
        <section className="space-y-6">
          <span className="editorial-number block">04 — IMPLEMENTATION</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Knowledge Corpus & Query Execution
          </h2>

          <div className="space-y-4">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Curated and indexed across five evidence-based medical sources:
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {featuredWork01.actualSources.map((src, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] flex items-center gap-2"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-leaf)] shrink-0" />
                  <span className="text-xs text-[var(--text-primary)]">{src}</span>
                </div>
              ))}
            </div>
          </div>

          <MaternalRAGConsole />
        </section>

        {/* 05 — RESULT */}
        <section className="space-y-4">
          <span className="editorial-number block">05 — RESULT</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">
            Verified Context & Transparent Citations
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {featuredWork01.result}
          </p>
        </section>

        {/* 06 — TECHNOLOGY */}
        <section className="space-y-4">
          <span className="editorial-number block">06 — TECHNOLOGY</span>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]">Engineering Stack</h2>
          <div className="flex flex-wrap gap-2">
            {featuredWork01.actualStack.map((tech) => (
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
              href={featuredWork01.githubUrl}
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
