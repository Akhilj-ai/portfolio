"use client";

import React, { useState } from "react";
import Link from "next/link";
import { secondaryFlagship, site } from "@/lib/site";
import { GithubIcon } from "@/components/icons";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  FileText,
  Layers,
  Leaf,
  Scale,
  Sparkles,
  Zap,
} from "lucide-react";

export function VendorReconPreview() {
  const [reconciling, setReconciling] = useState(false);
  const [matched, setMatched] = useState(true);

  const handleSimulate = () => {
    setReconciling(true);
    setTimeout(() => {
      setReconciling(false);
      setMatched(true);
    }, 500);
  };

  const invoiceItems = [
    {
      sku: "SKU-9920",
      desc: "Cloud Compute Node Instance (Tier-2)",
      invQty: 10,
      invRate: "$420.00",
      poQty: 10,
      poRate: "$420.00",
      status: "Matched (100%)",
    },
    {
      sku: "SKU-4412",
      desc: "High-Throughput Vector DB Shards",
      invQty: 4,
      invRate: "$850.00",
      poQty: 4,
      poRate: "$850.00",
      status: "Matched (100%)",
    },
    {
      sku: "SKU-1088",
      desc: "Network Egress Over-Quota Billing",
      invQty: 1,
      invRate: "$280.00",
      poQty: 1,
      poRate: "$250.00",
      status: "Rate Variance (+$30.00)",
    },
  ];

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-[#e2e8df] pb-4">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-[#3a6888] animate-pulse" />
          <span className="text-xs font-semibold text-[#18261e]">
            Deterministic 3-Way Reconciliation Table
          </span>
        </div>
        <button
          onClick={handleSimulate}
          disabled={reconciling}
          className="px-4 py-1.5 rounded-full bg-[#234832] hover:bg-[#1b3b28] text-white text-xs font-medium transition-colors"
        >
          {reconciling ? "Scanning Ledger..." : "Re-Run 3-Way Match"}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#e2e8df] text-[#728478] font-semibold">
              <th className="py-2.5 px-3">Item / SKU</th>
              <th className="py-2.5 px-3">Description</th>
              <th className="py-2.5 px-3">Invoice Rate</th>
              <th className="py-2.5 px-3">PO Base Rate</th>
              <th className="py-2.5 px-3">Parity Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f4f5ee]">
            {invoiceItems.map((item, idx) => (
              <tr key={idx} className="hover:bg-[#fbfbf8]">
                <td className="py-3 px-3 font-mono font-medium text-[#18261e]">{item.sku}</td>
                <td className="py-3 px-3 text-[#4a5c50]">{item.desc}</td>
                <td className="py-3 px-3 font-mono text-[#18261e]">{item.invRate}</td>
                <td className="py-3 px-3 font-mono text-[#728478]">{item.poRate}</td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                      item.status.includes("Matched")
                        ? "bg-[#e8ede4] text-[#234832] border border-[#cbd5c0]"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {item.status.includes("Matched") ? (
                      <CheckCircle2 className="h-3 w-3 text-[#3b6e4d]" />
                    ) : (
                      <AlertTriangle className="h-3 w-3 text-amber-600" />
                    )}
                    <span>{item.status}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 rounded-2xl bg-[#e2edf8]/40 border border-[#c5dcfa] flex items-center justify-between text-xs text-[#1e382b]">
        <span>Automated Voucher Generated: <strong>VCH-2026-0881</strong></span>
        <span className="font-mono font-medium text-[#234832]">Net Payable: $7,870.00</span>
      </div>
    </div>
  );
}

export default function VendorReconPage() {
  return (
    <main className="min-h-screen bg-[#fbfbf8] text-[#18261e] py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#5c6e62] hover:text-[#234832] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e2edf8] border border-[#c5dcfa] text-[#3a6888] text-xs font-medium">
            <Leaf className="h-3 w-3 text-[#3b6e4d]" />
            <span>Financial Operations Copilot</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#18261e] tracking-tight">
            {secondaryFlagship.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4a5c50] max-w-3xl leading-relaxed">
            {secondaryFlagship.problem}
          </p>
        </div>

        <VendorReconPreview />

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-4">
            <h3 className="font-serif text-lg text-[#18261e]">Reconciliation Pipeline</h3>
            <ul className="space-y-2 text-xs text-[#4a5c50]">
              {secondaryFlagship.architectureSteps.map((st, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#3b6e4d] shrink-0" />
                  <span>{st}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-4">
            <h3 className="font-serif text-lg text-[#18261e]">Operational Impact</h3>
            <p className="text-xs text-[#5c6e62] leading-relaxed">
              Eliminates line-by-line manual audit fatigue, preventing duplicate payments and ensuring exact ledger compliance across supplier billing.
            </p>
            <div className="pt-2">
              <a
                href={secondaryFlagship.githubUrl}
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

export const LedgerlinePreview = VendorReconPreview;
