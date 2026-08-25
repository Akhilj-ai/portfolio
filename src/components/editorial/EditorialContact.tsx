"use client";

import React, { useState } from "react";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { ArrowUpRight, Send, CheckCircle2 } from "lucide-react";

export function EditorialContact() {
  const [formSent, setFormSent] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    topic: "RAG & Knowledge Retrieval",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);

    const subject = encodeURIComponent(
      `Project Inquiry: ${formState.topic} — from ${formState.name}`
    );
    const body = encodeURIComponent(
      `Hello Akhil,\n\nName: ${formState.name}\nEmail: ${formState.email}\nProject Category: ${formState.topic}\n\nProject / Problem Description:\n${formState.message}\n\n---\nSent via Akhil Dondapati Portfolio`
    );

    const mailtoUrl = `mailto:${site.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-32 px-6 sm:px-10 max-w-7xl mx-auto space-y-20">
      {/* Large Quiet Editorial Statement */}
      <div className="space-y-6 max-w-4xl">
        <span className="editorial-number block">INDEX 05 — GET IN TOUCH</span>
        <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal text-[var(--text-primary)] leading-[1.05] tracking-tight uppercase">
          HAVE A BUSINESS<br />
          PROBLEM WORTH SOLVING?<br />
          <span className="italic text-[var(--accent-leaf)]">LET’S BUILD SOMETHING USEFUL.</span>
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
          I am open for full-time engineering roles, AI product consulting, and custom RAG development.
        </p>
      </div>

      {/* Inquiry Block */}
      <div className="grid lg:grid-cols-12 gap-12 items-start pt-8 border-t border-[var(--border-editorial)]">
        {/* Left Direct Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] block">
              Direct Contact
            </span>
            <a
              href={`mailto:${site.email}`}
              className="font-editorial text-2xl text-[var(--text-primary)] hover:text-[var(--accent-forest)] transition-colors block"
            >
              {site.email}
            </a>
          </div>

          <div className="space-y-3 pt-4 border-t border-[var(--border-editorial)]">
            <span className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] block">
              Verified Profiles
            </span>
            <div className="flex flex-col gap-2 text-xs font-mono uppercase tracking-wider">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-leaf)] transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub — @Akhilj-ai</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-leaf)] transition-colors"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn — Akhil Dondapati</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-editorial)] space-y-5"
          >
            <div className="pb-2 border-b border-[var(--border-editorial)]">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-medium">
                Send Inquiry
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] block">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] block">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="email@company.com"
                  className="w-full bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] block">
                Project Category
              </label>
              <select
                value={formState.topic}
                onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                className="w-full bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]"
              >
                <option>RAG & Knowledge Retrieval</option>
                <option>Enterprise AI Chatbot</option>
                <option>Predictive Machine Learning</option>
                <option>Power BI & Analytics</option>
                <option>Full-Time Engineering Role</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] block">
                Message / Problem Description
              </label>
              <textarea
                rows={3}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Briefly describe your objective or dataset..."
                className="w-full bg-[var(--bg-surface-elevated)] border border-[var(--border-editorial)] rounded-xl px-4 py-2 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[var(--text-primary)] hover:bg-[var(--accent-forest)] text-[var(--bg-page)] text-xs font-mono uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send Inquiry</span>
            </button>

            {formSent && (
              <div className="p-4 rounded-xl bg-[var(--bg-surface-elevated)] text-[var(--accent-forest)] border border-[var(--border-editorial)] text-xs space-y-1 font-mono">
                <div className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-leaf)]" />
                  <span>Connecting to email client...</span>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  Your mail client has been opened with your inquiry details. If it did not open automatically,{" "}
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Project Inquiry: ${formState.topic} from ${formState.name}`)}&body=${encodeURIComponent(formState.message)}`}
                    className="underline font-semibold text-[var(--accent-leaf)]"
                  >
                    click here to send
                  </a>.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
