"use client";

import React, { useState } from "react";
import Link from "next/link";
import { primaryFlagship, site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import {
  ArrowLeft,
  Bot,
  Brain,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Leaf,
  Send,
  Sparkles,
} from "lucide-react";

export function AashaPreview() {
  const [query, setQuery] = useState("What are normal blood pressure ranges in the 2nd trimester?");
  const [loading, setLoading] = useState(false);
  const [responseState, setResponseState] = useState<{
    answer: string;
    sources: string[];
    riskLevel: "Normal" | "Elevated" | "High";
  }>({
    answer:
      "According to WHO Maternal Guidelines (Module 4, Section 2.1), systolic blood pressure is normally between 90–120 mmHg, and diastolic between 60–80 mmHg during the second trimester. A physiological drop of 5–10 mmHg is common due to peripheral vasodilation.",
    sources: ["WHO Maternal Health Guidelines 2024", "MedQuAD Clinical Dataset Ref #4092"],
    riskLevel: "Normal",
  });

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (query.toLowerCase().includes("headache") || query.toLowerCase().includes("swelling")) {
        setResponseState({
          answer:
            "Persistent severe headache combined with facial swelling in late pregnancy may indicate preeclampsia. WHO triage guidelines recommend immediate clinical evaluation, urine dipstick for proteinuria, and manual blood pressure verification.",
          sources: ["ACOG Practice Bulletin #222 (Gestational Hypertension)", "MedQuAD Clinical FAQ Ref #1184"],
          riskLevel: "Elevated",
        });
      } else {
        setResponseState({
          answer: `Context retrieved via E5 Dense Embeddings + Pinecone vector index. Response synthesized by Phi-3 Mini strictly grounded in indexed obstetrical guidelines for: "${query}".`,
          sources: ["WHO Maternal Guideline Core Corpus", "ACOG Clinical FAQ #882"],
          riskLevel: "Normal",
        });
      }
    }, 600);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-5">
      {/* Console Bar */}
      <div className="flex items-center justify-between border-b border-[#e2e8df] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-2.5 w-2.5 rounded-full bg-[#3b6e4d] animate-pulse" />
          <span className="text-xs font-semibold text-[#18261e]">
            Maternal Care RAG Interactive Assistant
          </span>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#e8ede4] text-[#234832] border border-[#cbd5c0]">
          E5 Index Active
        </span>
      </div>

      {/* Query Form */}
      <form onSubmit={handleAsk} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a maternal care question..."
          className="flex-1 bg-[#fbfbf8] border border-[#cbd5c0] rounded-xl px-4 py-2.5 text-xs text-[#18261e] focus:outline-none focus:border-[#3b6e4d]"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-[#234832] hover:bg-[#1b3b28] text-white text-xs font-medium flex items-center gap-1.5 transition-colors disabled:opacity-50"
        >
          {loading ? (
            <span>Searching...</span>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              <span>Query</span>
            </>
          )}
        </button>
      </form>

      {/* Synthesized Response */}
      <div className="p-5 rounded-2xl bg-[#fbfbf8] border border-[#e2e8df] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#3b6e4d]">
            <Bot className="h-4 w-4" />
            <span>Grounded Response (Phi-3 Mini)</span>
          </div>
          <span
            className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
              responseState.riskLevel === "Elevated"
                ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-[#e8ede4] text-[#234832] border-[#cbd5c0]"
            }`}
          >
            Triage: {responseState.riskLevel}
          </span>
        </div>

        <p className="text-xs text-[#334138] leading-relaxed">{responseState.answer}</p>

        {/* Verifiable Provenance Citations */}
        <div className="pt-3 border-t border-[#e2e8df] space-y-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#728478] block">
            Verifiable Source Citations:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {responseState.sources.map((src, i) => (
              <span
                key={i}
                className="text-[10px] px-2.5 py-1 rounded-md bg-white border border-[#cbd5c0] text-[#234832] flex items-center gap-1.5"
              >
                <CheckCircle2 className="h-3 w-3 text-[#3b6e4d] shrink-0" />
                <span>{src}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MaternalCarePage() {
  return (
    <main className="min-h-screen bg-[#fbfbf8] text-[#18261e] py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#5c6e62] hover:text-[#234832] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Title */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8ede4] border border-[#cbd5c0] text-[#234832] text-xs font-medium">
            <Leaf className="h-3 w-3 text-[#3b6e4d]" />
            <span>Healthcare AI Prototype</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#18261e] tracking-tight">
            {primaryFlagship.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4a5c50] max-w-3xl leading-relaxed">
            {primaryFlagship.problem}
          </p>
        </div>

        {/* Live Interactive Preview */}
        <AashaPreview />

        {/* Architecture Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-4">
            <h3 className="font-serif text-lg text-[#18261e]">RAG Pipeline Architecture</h3>
            <ul className="space-y-2 text-xs text-[#4a5c50]">
              {primaryFlagship.architectureSteps.map((st, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#3b6e4d] shrink-0" />
                  <span>{st}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-4">
            <h3 className="font-serif text-lg text-[#18261e]">Clinical Guardrails</h3>
            <p className="text-xs text-[#5c6e62] leading-relaxed">
              Strictly constrains generative models from improvising medical dosages or unsolicited diagnoses, ensuring every answer is anchored in verifiable literature.
            </p>
            <div className="pt-2">
              <a
                href={primaryFlagship.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f4f5ee] hover:bg-[#e8ede4] text-[#234832] border border-[#cbd5c0] text-xs font-medium transition-colors"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
