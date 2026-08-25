"use client";

import React from "react";
import { services } from "@/lib/site";

export function EditorialServices() {
  return (
    <section id="services" className="py-28 bg-[var(--bg-surface)] border-y border-[var(--border-editorial)]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--border-editorial)]">
          <div className="space-y-2">
            <span className="editorial-number block">INDEX 04</span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
              Services & Capabilities
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] font-mono max-w-md">
            Concrete engineering capabilities and advisory services for businesses needing reliable data and AI solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <div
              key={srv.number}
              className="p-8 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="editorial-number text-xs text-[var(--accent-leaf)] font-bold block">
                  {srv.number}
                </span>
                <h3 className="font-editorial text-2xl text-[var(--text-primary)]">{srv.title}</h3>

                <div className="space-y-3 text-xs text-[var(--text-secondary)]">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                      The Problem:
                    </span>
                    <p className="leading-relaxed">{srv.problem}</p>
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-leaf)] block">
                      What I Build:
                    </span>
                    <p className="leading-relaxed text-[var(--text-primary)]">{srv.solution}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
