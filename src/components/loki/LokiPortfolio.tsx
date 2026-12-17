"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FormEvent, useEffect, useId, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, BookOpen, BrainCircuit, Check, ChevronRight,
  CircleDot, Github, GraduationCap, Linkedin, Mail, Menu, Orbit, Send,
  Sparkles, Trees, X,
} from "lucide-react";
import {
  certifications, education, experience, featuredWork01, featuredWork02,
  processSteps, secondaryProjects, services, site, skillGroups,
} from "@/lib/site";

type ProjectNode = {
  id: string; number: string; title: string; category: string; description: string;
  tools: string[]; href?: string; githubUrl?: string; problem?: string; approach?: string;
  result?: string; sources?: string[]; accent: string;
};

const projectNodes: ProjectNode[] = [
  {
    id: "maternal-care", number: featuredWork01.number, title: featuredWork01.title,
    category: featuredWork01.category, description: featuredWork01.shortDesc,
    tools: featuredWork01.actualStack, href: featuredWork01.caseStudyHref, githubUrl: featuredWork01.githubUrl,
    problem: featuredWork01.problem, approach: featuredWork01.approach,
    result: featuredWork01.result, sources: featuredWork01.actualSources, accent: "#a8ffb9",
  },
  {
    id: "vendor-recon", number: featuredWork02.number, title: featuredWork02.title,
    category: featuredWork02.category, description: featuredWork02.shortDesc,
    tools: featuredWork02.actualStack, href: featuredWork02.caseStudyHref, githubUrl: featuredWork02.githubUrl,
    problem: featuredWork02.problem, approach: featuredWork02.approach,
    result: featuredWork02.result, accent: "#efd48a",
  },
  ...secondaryProjects.map((project, index) => ({
    id: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), number: project.number,
    title: project.title, category: project.category, description: project.description,
    tools: project.tools, githubUrl: project.githubUrl, accent: ["#71d8bb", "#cfb0ff", "#b6dc72", "#e4b986", "#8abaff"][index],
  })),
];

const nodePositions = [[50, 70], [34, 55], [63, 53], [20, 34], [45, 27], [70, 31], [82, 12]];
const appear = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

function AvengersInitial({ className = "" }: { className?: string }) {
  return <img className={`avengers-initial ${className}`} src="/images/avengers-a-original.svg" alt="" aria-hidden="true" />;
}

function SectionLead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return <div className="section-lead"><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

function EnergyParticles() {
  return <div className="energy-particles" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <span key={index} style={{ "--particle": index } as React.CSSProperties} />)}</div>;
}

function MissMinutes({ holding = false }: { holding?: boolean }) {
  const faceClip = useId();
  return <svg className="minutes-character" viewBox="0 0 180 190" aria-hidden="true" focusable="false">
    <defs><clipPath id={faceClip}><circle cx="90" cy="78" r="57" /></clipPath></defs>
    <g fill="none" stroke="#2b190f" strokeLinecap="round" strokeLinejoin="round">
      <g className="minutes-leg minutes-leg-one" strokeWidth="5"><path d="M76 135 Q69 155 59 166"/><path d="M59 166 Q48 164 45 170 Q44 175 61 174 L67 170" fill="#ed802c"/></g>
      <g className="minutes-leg minutes-leg-two" strokeWidth="5"><path d="M105 135 Q112 155 122 166"/><path d="M122 166 Q133 164 137 170 Q138 175 121 174 L115 170" fill="#ed802c"/></g>
      {holding ? <><path d="M39 90 Q23 105 34 143 M141 90 Q157 105 146 143" strokeWidth="5"/><path d="M24 145 Q23 139 28 139 L35 141 L35 135 Q35 131 39 132 Q42 132 42 140 L46 137 Q50 136 51 140 Q52 144 46 149 L31 149 Q25 149 24 145Z M156 145 Q157 139 152 139 L145 141 L145 135 Q145 131 141 132 Q138 132 138 140 L134 137 Q130 136 129 140 Q128 144 134 149 L149 149 Q155 149 156 145Z" fill="#fff7de" strokeWidth="3"/></> : <><path d="M40 82 Q21 90 19 72" strokeWidth="5"/><path d="M140 82 Q156 70 153 52" strokeWidth="5"/><path d="M18 72 Q7 72 8 65 Q9 61 14 64 Q7 58 11 54 Q15 51 20 59 Q17 49 22 48 Q27 48 27 60 Q31 55 34 59 Q36 63 29 71 Q25 76 18 72Z" fill="#fff7de" strokeWidth="3"/><path d="M153 52 Q145 49 146 43 Q147 39 152 42 Q147 34 152 32 Q156 30 159 39 Q159 28 164 29 Q169 30 167 41 Q172 34 175 38 Q178 42 171 50 Q165 58 158 56Z" fill="#fff7de" strokeWidth="3"/></>}
    </g>
    <circle cx="90" cy="78" r="59" fill="#e97722" stroke="#713014" strokeWidth="4"/>
    <image href="/images/miss-minutes-reference.png" x="-25" y="-36" width="238" height="238" clipPath={`url(#${faceClip})`} />
  </svg>;
}

function ThroneScene() {
  return <section className="throne-section" aria-label="The story continues">
    <div className="throne-heading"><span className="eyebrow"><span className="eyebrow-dot" />THE STORY CONTINUES</span><h2><span className="quote-intro">I can</span> <span className="quote-rewrite">rewrite</span> <span className="quote-ending">the story</span> <svg className="loki-helmet" viewBox="0 0 100 90" aria-hidden="true"><path d="M34 56 C25 49 16 34 12 5 C27 15 31 35 39 48 M66 56 C75 49 84 34 88 5 C73 15 69 35 61 48 M33 55 Q50 43 67 55 L72 73 L64 78 L59 66 L50 78 L41 66 L36 78 L28 73Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/></svg></h2><p>because i&apos;m God!</p></div>
  </section>;
}

function TimeDoor() {
  const reducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const hasInteracted = useRef(false);
  useEffect(() => {
    if (hasInteracted.current) (isOpen ? closeButton : openButton).current?.focus({ preventScroll: true });
  }, [isOpen]);
  return (
    <div className="time-door" aria-label="Animated Time Variance Authority time-door">
      <div className="door-aura" />
      <motion.div className="door-rune door-rune-one" animate={reducedMotion ? undefined : { rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: "linear" }} />
      <motion.div className="door-rune door-rune-two" animate={reducedMotion ? undefined : { rotate: -360 }} transition={{ duration: 23, repeat: Infinity, ease: "linear" }} />
      <div className="door-arch">
        <motion.div aria-hidden="true" className="door-panel door-panel-left" initial={false} animate={{ x: isOpen ? "-100%" : "0%" }} transition={{ duration: reducedMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }} />
        <motion.div aria-hidden="true" className="door-panel door-panel-right" initial={false} animate={{ x: isOpen ? "100%" : "0%" }} transition={{ duration: reducedMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }} />
        <div id="tva-portrait" className="door-art" aria-hidden={!isOpen}><Image src="/images/akhil-god-of-stories-poster-v5.png" alt="Akhil Dondapati in a cinematic God of Stories poster" fill priority sizes="(max-width: 900px) 88vw, 42vw" className="object-cover object-[center_20%]" /><div className="door-art-shade" />{isOpen && <button ref={closeButton} type="button" className="door-photo-toggle" aria-label="Close the TVA door" onClick={() => setIsOpen(false)} />}</div>
        {!isOpen && <button ref={openButton} type="button" className="door-open-control" aria-expanded={false} aria-controls="tva-portrait" onClick={() => { hasInteracted.current = true; setIsOpen(true); }}>
          Open the TVA door <ChevronRight size={15} aria-hidden="true" />
        </button>}
        <div className="door-sill">TVA / TEMPORAL ACCESS / 2026</div>
      </div>
      <div className="door-caption" aria-live="polite"><span className="status-pulse" /><span>{isOpen ? "Timeline entrance open" : "Timeline entrance ready"}</span></div>
    </div>
  );
}

export function LokiPortfolio() {
  const reducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [contactError, setContactError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", topic: "RAG & Knowledge Retrieval", message: "" });
  const emailFallback = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio inquiry: ${form.topic}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nFocus: ${form.topic}\n\n${form.message}`)}`;
  const selected = projectNodes[activeProject];
  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true); setSent(false); setContactError("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not send your message.");
      setSent(true); setForm({ name: "", email: "", topic: "RAG & Knowledge Retrieval", message: "" });
    } catch (error) { setContactError(error instanceof Error ? error.message : "Could not send your message."); }
    finally { setSending(false); }
  };
  const closeMenu = () => setMobileMenuOpen(false);

  return <main className="loki-shell">
    <EnergyParticles />
    <header className="loki-nav">
      <a href="#home" className="nav-brand" aria-label="Akhil Dondapati, return home"><span className="nav-mark"><AvengersInitial /></span><span><strong>AKHIL DONDAPATI</strong><small>GOD OF STORIES / AI & DATA</small></span></a>
      <nav className="desktop-links" aria-label="Primary navigation"><a href="#timelines">Timelines</a><a href="#origin">Origin</a><a href="#craft">Craft</a><a href="#contact">Contact</a></nav>
      <div className="nav-actions">
        <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a><a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a>
        <a className="nav-contact" href="#contact">Open a timeline <ChevronRight size={15} /></a>
        <button className="mobile-menu-button" type="button" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>{mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <AnimatePresence>{mobileMenuOpen && <motion.nav className="mobile-menu" initial={reducedMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Mobile navigation"><a href="#timelines" onClick={closeMenu}>Timelines</a><a href="#origin" onClick={closeMenu}>Origin</a><a href="#craft" onClick={closeMenu}>Craft</a><a href="#contact" onClick={closeMenu}>Contact</a></motion.nav>}</AnimatePresence>
    </header>

    <section id="home" className="hero-section">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-copy">
        <motion.div className="hero-kicker" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}><span className="status-pulse" />Available for high-stakes intelligence work <span>/</span> India</motion.div>
        <motion.p className="hero-overline" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .08 }}>A story of data, decisions & deterministic systems</motion.p>
        <motion.h1 initial={reducedMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .14, ease: [0.22, 1, 0.36, 1] }}><span className="sr-only">AKHIL DONDAPATI</span><span aria-hidden="true" className="hero-name"><span className="hero-title-word"><AvengersInitial />{[..."KHIL"].map((letter, i) => <span className={`loki-letter letter-${i % 4}`} key={i}>{letter}</span>)}</span><br /><span className="hero-title-word hero-title-word-secondary">{[..."DONDAPATI"].map((letter, i) => <span className={`loki-letter letter-${i % 4}`} key={i}>{letter}</span>)}</span></span></motion.h1>
        <motion.div className="hero-statement" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .26 }}><span className="statement-line" /><p>{site.primaryStatement}</p></motion.div>
        <motion.p className="hero-description" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .34 }}>{site.heroSubtext}</motion.p>
        <motion.div className="hero-actions" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .42 }}><a href="#timelines" className="button button-primary">Enter the timelines <ArrowDown size={16} /></a><a href="#contact" className="button button-ghost">Begin a conversation</a></motion.div>
      </div>
      <motion.div className="hero-door-wrap" initial={reducedMotion ? false : { opacity: 0, scale: .96, x: 25 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.1, delay: .22, ease: [0.22, 1, 0.36, 1] }}><TimeDoor /></motion.div>
      <a className="hero-scroll" href="#timelines"><span>Scroll to unfold</span><ArrowDown size={16} /></a>
    </section>

    <motion.section id="timelines" className="content-section timelines-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .16 }} variants={{ visible: { transition: { staggerChildren: .12 } } }}>
      <motion.div variants={appear}><SectionLead eyebrow="01 / THE WORLD TREE" title="Choose a branch. See what it became.">Each luminous branch is a working project—rooted in a real operational problem, engineered into a practical AI or data system.</SectionLead></motion.div>
      <motion.div className="tree-console" variants={appear}>
        <div className="minutes-project"><p className="minutes-bubble"><span>Hey!</span><span>Welcome!</span><span>I&apos;m Akhil Dondapati&apos;s Miss Minutes.</span></p><MissMinutes holding /></div>
        <div className="tree-heading"><Trees size={18} /><span>Yggdrasil project index</span><small>SELECT A NODE</small></div>
        <div className="tree-canvas" role="tablist" aria-label="Project timelines">
          <svg className="tree-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="treeGlow" x1="0" x2="1"><stop offset="0" stopColor="#2ee58e" stopOpacity=".2" /><stop offset=".5" stopColor="#a8ffb9" /><stop offset="1" stopColor="#d7b75b" stopOpacity=".5" /></linearGradient></defs><path d="M500 580 C500 500, 500 490, 500 410 C500 355, 340 350, 340 300 M500 410 C500 355, 630 350, 630 290 M500 410 C500 350, 500 290, 500 240 M340 300 C320 250, 200 245, 200 180 M500 240 C475 190, 450 170, 450 135 M630 290 C680 230, 700 220, 700 165 M700 165 C760 125, 820 100, 820 70" /></svg>
          {projectNodes.map((project, index) => { const [left, top] = nodePositions[index]; return <button key={project.id} role="tab" type="button" aria-selected={activeProject === index} className={`tree-node ${activeProject === index ? "is-active" : ""}`} style={{ left: `${left}%`, top: `${top}%`, "--node-color": project.accent } as React.CSSProperties} onClick={() => setActiveProject(index)}><span className="node-core" /><span className="node-number">{project.number}</span><span className="node-title">{project.title}</span></button>; })}
        </div>
        <div className="tree-mobile-list" role="group" aria-label="Project timelines">
          <svg className="tree-mobile-lines" viewBox="0 0 360 560" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="treeMobileGlow" x1="0" x2="1"><stop offset="0" stopColor="#2ee58e" stopOpacity=".35" /><stop offset=".5" stopColor="#a8ffb9" /><stop offset="1" stopColor="#d7b75b" stopOpacity=".65" /></linearGradient></defs>
            <path d="M180 560 C180 460 180 350 180 265 C180 180 180 100 180 25 M180 485 C180 460 140 520 75 520 M180 415 C180 390 220 440 285 440 M180 340 C180 315 140 360 75 360 M180 260 C180 235 220 280 285 280 M180 180 C180 155 140 200 75 200 M180 100 C180 75 220 120 285 120 M180 42 C180 18 140 40 75 40" />
          </svg>
          {projectNodes.map((project, index) => <button type="button" key={project.id} aria-pressed={activeProject === index} onClick={() => setActiveProject(index)} className={activeProject === index ? "is-active" : ""} style={{ "--node-color": project.accent } as React.CSSProperties}><span className="mobile-node-core" aria-hidden="true" /><span className="mobile-node-label"><span className="mobile-node-number">{project.number}</span><span className="mobile-node-title">{project.title}</span></span></button>)}
        </div>
      </motion.div>
      <AnimatePresence mode="wait"><motion.article key={selected.id} className="selected-project" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -12 }} transition={{ duration: .35 }}>
        <div className="project-rune"><Orbit size={31} /></div><div className="project-summary"><span className="eyebrow"><span className="eyebrow-dot" />{selected.number} / {selected.category}</span><h3>{selected.title}</h3><p>{selected.description}</p><div className="project-tags">{selected.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>{selected.href && <Link href={selected.href} className="inline-link">Open full case study <ArrowUpRight size={15} /></Link>}{selected.githubUrl && <a href={selected.githubUrl} className="inline-link project-source" target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={15} /></a>}</div>
        <div className="project-evidence">{selected.problem && <div><span>THE CONFLICT</span><p>{selected.problem}</p></div>}{selected.approach && <div><span>THE RESOLUTION</span><p>{selected.approach}</p></div>}{selected.result && <div><span>THE OUTCOME</span><p>{selected.result}</p></div>}{selected.sources && <div><span>GROUNDED IN</span><ul>{selected.sources.slice(0, 3).map((source) => <li key={source}><Check size={13} />{source}</li>)}</ul></div>}</div>
      </motion.article></AnimatePresence>
      <div className="github-projects"><div className="subsection-title"><Github size={19} /><span>More from GitHub</span></div><div className="github-project-grid"><article><span>SUPPORT OPERATIONS / API</span><h3>Enterprise AI</h3><p>Support record ingestion, analysis, SQLite persistence and a FastAPI service, using sample Salesforce, ServiceNow and Jira records.</p><a href="https://github.com/Akhilj-ai/enterprise_ai" target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={14} /></a></article><article><span>CONVERSATIONAL INTERFACE</span><h3>AJ-BOT</h3><p>A React chat interface that submits messages to a local conversation API.</p><a href="https://github.com/Akhilj-ai/AJ-BOT" target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={14} /></a></article></div></div>
    </motion.section>

    <motion.section id="origin" className="content-section origin-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }} variants={{ visible: { transition: { staggerChildren: .12 } } }}>
      <motion.div variants={appear}><SectionLead eyebrow="02 / THE CHRONICLE" title="Practical intelligence, told with clarity.">{site.aboutText}</SectionLead></motion.div>
      <motion.div className="origin-quote" variants={appear}><span>“</span>I build at the intersection of grounded information, deterministic checks, and thoughtful interfaces—so the next decision is a little less uncertain.</motion.div>
      <div className="history-grid">
        <motion.div className="history-column" variants={appear}><div className="subsection-title"><BrainCircuit size={19} /><span>Experience / active timelines</span></div>{experience.map((item) => <article className="chronicle-card" key={`${item.company}-${item.period}`}><div><span>{item.period}</span><CircleDot size={15} /></div><h3>{item.company}</h3><h4>{item.role}</h4><p>{item.details}</p><div className="project-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</motion.div>
        <motion.div className="history-column" variants={appear}><div className="subsection-title"><GraduationCap size={19} /><span>Education / foundations</span></div>{education.map((item) => <article className="chronicle-card" key={`${item.institution}-${item.period}`}><div><span>{item.period}</span><CircleDot size={15} /></div><h3>{item.degree}</h3><h4>{item.institution}</h4><p>{item.details}</p><em>{item.grade}</em></article>)}<div className="certifications"><span>Verified credentials</span>{certifications.map((cert) => <div key={cert.name}><Check size={14} /><p><strong>{cert.name}</strong><small>{cert.issuer} / {cert.score}</small></p></div>)}</div></motion.div>
      </div>
    </motion.section>

    <motion.section id="craft" className="content-section craft-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }} variants={{ visible: { transition: { staggerChildren: .09 } } }}>
      <motion.div variants={appear}><SectionLead eyebrow="03 / THE MAKING" title="A method designed to hold under pressure.">Six disciplined movements, from a business problem to an outcome worth trusting.</SectionLead></motion.div>
      <motion.div className="process-grid" variants={appear}>{processSteps.map((step) => <article key={step.step} className="process-card"><span>{step.step}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</motion.div>
      <motion.div className="skills-services" variants={appear}><div className="skills-panel"><div className="subsection-title"><Sparkles size={19} /><span>Power set / skills</span></div><div className="skills-grid">{skillGroups.map((group) => <div key={group.category}><h3>{group.category}</h3>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>)}</div></div><div className="services-panel"><div className="subsection-title"><BookOpen size={19} /><span>Capabilities / services</span></div><div className="service-list">{services.map((service) => <article key={service.number}><span>{service.number}</span><div><h3>{service.title}</h3><p>{service.solution}</p></div></article>)}</div></div></motion.div>
    </motion.section>

    <section id="contact" className="contact-section"><div className="contact-glow" aria-hidden="true" /><div className="contact-copy"><span className="eyebrow"><span className="eyebrow-dot" />04 / WRITE THE NEXT CHAPTER</span><h2>Have a problem worth solving?</h2><p>I&apos;m open to full-time engineering roles, AI product consulting, and custom RAG development.</p><a href={`mailto:${site.email}`} className="contact-email"><Mail size={17} />{site.email}</a><div className="contact-socials"><a href={site.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub</a><a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn</a></div></div>
      <form className="contact-form" onSubmit={submitContact}><div className="form-heading"><span>TRANSMISSION FORM</span><small>HUMAN TO HUMAN</small></div><label>Your name<input value={form.name} required maxLength={100} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Who is writing?" /></label><label>Email address<input type="email" value={form.email} required maxLength={254} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@company.com" /></label><label>Timeline<select value={form.topic} onChange={(event) => setForm({ ...form, topic: event.target.value })}><option>RAG & Knowledge Retrieval</option><option>Enterprise AI Chatbot</option><option>Predictive Machine Learning</option><option>Power BI & Analytics</option><option>Full-Time Engineering Role</option></select></label><label>What should we solve?<textarea value={form.message} required maxLength={5000} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Describe the future you want to build..." rows={4} /></label><button type="submit" disabled={sending} className="button button-primary">{sending ? "Sending…" : "Send transmission"} <Send size={15} /></button>{sent && <p className="form-sent" role="status"><Check size={14} />Message sent. Thank you!</p>}{contactError && <p className="form-sent" role="alert">{contactError} <a href={emailFallback}>Open your email app</a></p>}</form>
    </section>

    <ThroneScene />
    <div className="minutes-walkway" aria-hidden="true"><div className="minutes-walker"><MissMinutes /></div></div>
    <footer className="loki-footer"><div><span className="footer-mark"><AvengersInitial /></span><p><strong>AKHIL DONDAPATI</strong><small>{site.role} / {site.location}</small></p></div><p>© {new Date().getFullYear()} Akhil Dondapati. Every project begins with a question.</p></footer>
  </main>;
}
