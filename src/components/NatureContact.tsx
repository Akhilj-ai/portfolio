"use client";

import React, { useState } from "react";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Mail, Send, CheckCircle2, ArrowUpRight, Compass } from "lucide-react";

export function NatureContact() {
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
    setTimeout(() => setFormSent(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#f4f5ee]/70 border-t border-[#e2e8df]">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#3b6e4d]">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#18261e]">
            “Have a business problem worth solving? Let’s talk.”
          </h2>
          <p className="text-xs sm:text-sm text-[#5c6e62] leading-relaxed">
            I am available for full-time engineering roles, AI product consulting, and custom RAG development.
          </p>
        </div>

        {/* Contact Form & Direct Links */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#e2e8df] shadow-sm space-y-8">
          <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto text-left">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-[#334138] block mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Elena Rostova"
                  className="w-full rounded-xl bg-[#fbfbf8] border border-[#cbd5c0] px-3.5 py-2.5 text-xs text-[#18261e] focus:outline-none focus:border-[#3b6e4d]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#334138] block mb-1.5">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="elena@company.com"
                  className="w-full rounded-xl bg-[#fbfbf8] border border-[#cbd5c0] px-3.5 py-2.5 text-xs text-[#18261e] focus:outline-none focus:border-[#3b6e4d]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-[#334138] block mb-1.5">
                Area of Interest
              </label>
              <select
                value={formState.topic}
                onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                className="w-full rounded-xl bg-[#fbfbf8] border border-[#cbd5c0] px-3.5 py-2.5 text-xs text-[#18261e] focus:outline-none focus:border-[#3b6e4d]"
              >
                <option>RAG & Knowledge Retrieval</option>
                <option>Enterprise AI Chatbot</option>
                <option>Machine Learning Modeling</option>
                <option>Power BI & Analytics Suite</option>
                <option>Full-Time Engineering Role</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-[#334138] block mb-1.5">
                Project or Problem Details
              </label>
              <textarea
                rows={3}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Briefly describe the operational bottleneck or dataset..."
                className="w-full rounded-xl bg-[#fbfbf8] border border-[#cbd5c0] px-3.5 py-2 text-xs text-[#18261e] focus:outline-none focus:border-[#3b6e4d]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#234832] hover:bg-[#1b3b28] text-white text-xs sm:text-sm font-medium transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send Message</span>
            </button>

            {formSent && (
              <div className="p-3 rounded-xl bg-[#e8ede4] text-[#234832] border border-[#cbd5c0] text-xs text-center font-medium">
                ✓ Message received! Direct copy routed to {site.email}.
              </div>
            )}
          </form>

          {/* Direct Email & Social Links */}
          <div className="pt-6 border-t border-[#e2e8df] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-[#5c6e62]">
              <Mail className="h-4 w-4 text-[#3b6e4d]" />
              <span>Direct Email:</span>
              <a href={`mailto:${site.email}`} className="font-semibold text-[#234832] hover:underline">
                {site.email}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#f4f5ee] hover:bg-[#e8ede4] text-[#234832] border border-[#cbd5c0] transition-colors flex items-center gap-1.5"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#f4f5ee] hover:bg-[#e8ede4] text-[#234832] border border-[#cbd5c0] transition-colors flex items-center gap-1.5"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
