export const site = {
  brand: "Akhil Dondapati",
  monogram: "AD",
  name: "Akhil Dondapati",
  role: "AI/ML Engineer & Data Analyst",
  location: "India",
  primaryStatement: "“I build AI that solves real business problems.”",
  editorialIntro:
    "Akhil Dondapati is an AI/ML engineer and data analyst focused on building practical AI systems, RAG applications, predictive models, and business-oriented data products.",
  heroSubtext:
    "Akhil Dondapati is an AI/ML engineer and data analyst focused on building practical AI systems, RAG applications, predictive models, and business-oriented data products.",
  aboutText:
    "Akhil Dondapati is an AI/ML engineer and data analyst focused on building practical AI systems, RAG applications, predictive models, and business-oriented data products.",
  email: "dondapatisri5@gmail.com",
  github: "https://github.com/Akhilj-ai",
  linkedin: "https://www.linkedin.com/in/venkata-sai-akhil-dondapati-55a318284/",
};

// 1. PRIMARY FEATURED WORK #01: MATERNAL CARE CHATBOT (RAG)
export const featuredWork01 = {
  number: "01",
  title: "Maternal Care Chatbot",
  subtitle: "RAG Architecture",
  category: "Healthcare AI & RAG",
  year: "2024",
  shortDesc:
    "A full-stack RAG application that retrieves relevant maternal-care information from a curated knowledge base and generates context-aware responses using a local LLM.",
  problem:
    "Expectant and new mothers frequently encounter fragmented or unverified online advice. Standard general-purpose LLMs can hallucinate medical recommendations without clinical grounding.",
  approach:
    "Engineered a domain-constrained Retrieval-Augmented Generation pipeline combining dense vector retrieval with a locally hosted language model. The system strictly grounds every answer in curated clinical literature with verifiable citations.",
  actualStack: [
    "React + Vite",
    "Python + Flask",
    "MongoDB",
    "Pinecone",
    "E5 embeddings",
    "Ollama",
    "Phi-3 Mini",
    "LangChain",
  ],
  actualSources: [
    "WHO maternal-health guidelines",
    "MedQuAD clinical datasets",
    "Curated maternal-care documentation",
    "Pregnancy FAQs",
    "Evidence-based obstetrical literature",
  ],
  ragFlow: [
    "Documents",
    "Preprocessing",
    "Chunking",
    "E5 Embeddings",
    "Pinecone",
    "Query Embedding",
    "Similarity Search",
    "Retrieved Context",
    "Ollama (Phi-3 Mini)",
    "Response + Sources",
  ],
  result:
    "Verifiable context retrieval with explicit source citation footnotes, reducing ungrounded answers while running entirely on open local weights.",
  disclaimer:
    "Educational RAG prototype. Not a replacement for professional medical advice.",
  githubUrl: "https://github.com/Akhilj-ai",
  caseStudyHref: "/products/maternal-care",
};

// 2. PRIMARY FEATURED WORK #02: VENDOR RECONCILIATION COPILOT
export const featuredWork02 = {
  number: "02",
  title: "Vendor Reconciliation Copilot",
  subtitle: "Deterministic Matching & AI Summaries",
  category: "Financial Operations & Automation",
  year: "2024",
  shortDesc:
    "A deterministic reconciliation system that normalizes vendor and ledger data, matches transactions, detects discrepancies, and explains results using AI.",
  problem:
    "Accounts payable teams manually cross-examine vendor statements against internal ERP ledgers. Manual auditing is time-consuming, prone to calculation errors, and delays financial close cycles.",
  approach:
    "Designed a hybrid reconciliation pipeline where financial calculations, parity rules, and variance detections remain 100% deterministic, while AI is used exclusively for natural-language variance summarization and audit explanation.",
  actualStack: [
    "Python",
    "FastAPI",
    "React + Vite",
    "Pandas & NumPy",
    "PDF Extraction Engine",
    "Structured AI Summarization",
  ],
  reconFlow: [
    "Vendor Statement + Internal Ledger",
    "Normalization",
    "Deterministic Matching",
    "Discrepancy Detection",
    "Prioritization",
    "Reconciliation",
    "AI Summary",
  ],
  result:
    "Automates line-item matching across purchase orders and invoices, flags price/quantity drifts, and produces structured general-ledger posting summaries.",
  deterministicNote:
    "Financial calculations remain 100% deterministic; AI is used exclusively for natural-language explanation and audit summarization.",
  githubUrl: "https://github.com/Akhilj-ai",
  caseStudyHref: "/products/vendor-reconciliation",
};

// 3. SECONDARY WORK
export const secondaryProjects = [
  {
    number: "03",
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    description:
      "Supervised classification pipeline identifying at-risk customer accounts through behavioral telemetry, contract duration, and feature importance analysis.",
    tools: ["Python", "Scikit-Learn", "Pandas", "XGBoost", "SHAP"],
    githubUrl: "https://github.com/Akhilj-ai",
  },
  {
    number: "04",
    title: "Sales Demand Forecasting",
    category: "Predictive Analytics",
    description:
      "Multi-period time-series model incorporating seasonal trend decomposition and lag features for inventory demand planning.",
    tools: ["Python", "Time Series", "Pandas", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/Akhilj-ai",
  },
  {
    number: "05",
    title: "Loan Approval Prediction",
    category: "Classification",
    description:
      "Risk assessment classifier utilizing SMOTE class balancing and decision threshold tuning to evaluate applicant creditworthiness.",
    tools: ["Python", "Scikit-Learn", "SMOTE", "Random Forest"],
    githubUrl: "https://github.com/Akhilj-ai",
  },
  {
    number: "06",
    title: "Wine Quality Prediction",
    category: "Statistical Modeling",
    description:
      "Multivariate regression benchmark linking physicochemical attributes (pH, citric acid, sulphates, alcohol) to certified quality ratings.",
    tools: ["Python", "Scikit-Learn", "EDA", "Statistical Benchmarks"],
    githubUrl: "https://github.com/Akhilj-ai",
  },
  {
    number: "07",
    title: "Power BI Capstone & Dashboards",
    category: "Data Analytics",
    description:
      "Executive BI reporting suite featuring star schema relational modeling, custom DAX measures, and time-intelligence KPI tracking.",
    tools: ["Power BI", "DAX Formulas", "Power Query", "Data Modeling"],
    githubUrl: "https://github.com/Akhilj-ai",
  },
];

// 4. PROCESS (6 Editorial Steps)
export const processSteps = [
  {
    step: "01",
    title: "Understand",
    description:
      "Frame the underlying business objective and domain constraints before writing a single line of code.",
  },
  {
    step: "02",
    title: "Explore",
    description:
      "Audit, clean, and profile raw data schemas to uncover structural patterns, anomalies, and edge cases.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Architect robust pipelines, vector indexes, or predictive models with clean separation of concerns.",
  },
  {
    step: "04",
    title: "Test",
    description:
      "Validate deterministic calculations and benchmark models against holdout sets for zero hallucinations.",
  },
  {
    step: "05",
    title: "Deploy",
    description:
      "Package applications into fast, containerized endpoints with clean APIs and intuitive interfaces.",
  },
  {
    step: "06",
    title: "Improve",
    description:
      "Monitor telemetry, gather operator feedback, and continuously refine retrieval precision.",
  },
];

// 5. SERVICES (Practical Offerings for Clients)
export const services = [
  {
    number: "01",
    title: "AI Chatbots",
    problem:
      "Businesses lose time answering repetitive customer or internal inquiries without structured escalation paths.",
    solution:
      "Custom conversational agents with domain guardrails, context persistence, and structured tool integrations.",
    description:
      "Custom conversational agents with domain guardrails, context persistence, and structured tool integrations.",
  },
  {
    number: "02",
    title: "RAG Applications",
    problem:
      "Standard LLMs lack access to proprietary company documentation and frequently hallucinate answers.",
    solution:
      "Grounded knowledge retrieval systems with semantic chunking, dense vector search, and verifiable source citations.",
    description:
      "Grounded knowledge retrieval systems with semantic chunking, dense vector search, and verifiable source citations.",
  },
  {
    number: "03",
    title: "Machine Learning",
    problem:
      "Organizations sit on historical operational records without the ability to forecast outcomes or score risk.",
    solution:
      "Supervised classification, regression, and forecasting pipelines tailored to your actual operational metrics.",
    description:
      "Supervised classification, regression, and forecasting pipelines tailored to your actual operational metrics.",
  },
  {
    number: "04",
    title: "Data Analytics",
    problem:
      "Disorganized spreadsheets and unstructured data obscure actionable insights for non-technical leadership.",
    solution:
      "End-to-end Python data cleaning, exploratory analysis (EDA), and clear visual reports that answer strategic questions.",
    description:
      "End-to-end Python data cleaning, exploratory analysis (EDA), and clear visual reports that answer strategic questions.",
  },
  {
    number: "05",
    title: "Power BI",
    problem:
      "Executives lack automated, interactive visibility into real-time KPI health and revenue trends.",
    solution:
      "Production-grade Power BI dashboards built on optimized star schemas, custom DAX metrics, and drill-down views.",
    description:
      "Production-grade Power BI dashboards built on optimized star schemas, custom DAX metrics, and drill-down views.",
  },
  {
    number: "06",
    title: "Automation",
    problem:
      "Manual data entry, invoice cross-checking, and report generation drain team capacity.",
    solution:
      "Deterministic Python scripts and API pipelines that reconcile files and automate repetitive document workflows.",
    description:
      "Deterministic Python scripts and API pipelines that reconcile files and automate repetitive document workflows.",
  },
];

// 6. SKILLS (Concise Groups Without Progress Bars)
export const skillGroups = [
  {
    category: "AI / ML",
    skills: ["Python", "Machine Learning", "NLP", "RAG"],
  },
  {
    category: "Data",
    skills: ["SQL", "Pandas", "NumPy", "EDA"],
  },
  {
    category: "BI",
    skills: ["Power BI", "Excel", "Tableau"],
  },
  {
    category: "Creative",
    skills: ["Figma", "UI/UX", "Video Editing"],
  },
];

// 7. EXPERIENCE (Clean Timeline)
export const experience = [
  {
    company: "AvaIntern",
    role: "Data Analytics Intern",
    period: "2026 — Present",
    details:
      "Developing Python data processing scripts and Power BI executive reporting dashboards for operational KPI tracking.",
    tags: ["Python", "Power BI", "Data Analytics"],
  },
  {
    company: "Data Valley",
    role: "Data Visualization Intern",
    period: "2026",
    details:
      "Engineered relational data models and custom DAX measures in Power BI for stakeholder reporting.",
    tags: ["Power BI", "DAX", "Data Modeling"],
  },
  {
    company: "SkillDzire",
    role: "Machine Learning Intern",
    period: "2025",
    details:
      "Trained supervised classification models, conducted feature selection, and evaluated performance metrics.",
    tags: ["Scikit-Learn", "Feature Engineering", "Supervised ML"],
  },
];

// 8. EDUCATION
export const education = [
  {
    degree: "B.Tech — Computer Science Engineering (AI & ML)",
    title: "B.Tech — Computer Science Engineering (AI & ML)",
    institution: "Narasaraopeta Engineering College",
    place: "Narasaraopeta Engineering College",
    period: "2022 — 2026",
    grade: "Specialization in AI & ML",
    details:
      "Specialized in Artificial Intelligence, Machine Learning, Data Structures, and Software Engineering.",
  },
  {
    degree: "Data Science Master’s Program",
    title: "Data Science Master’s Program",
    institution: "Intellipaat",
    place: "Intellipaat",
    period: "2023 — 2024",
    grade: "Executive Credential",
    details:
      "Intensive practical training in Machine Learning algorithms, Python data stack, Power BI, and SQL warehousing.",
  },
];

// Aliases for backward compatibility
export const primaryFlagship = {
  ...featuredWork01,
  id: "maternal-care",
  badge: "Primary Flagship",
  tagline: featuredWork01.shortDesc,
  technology: featuredWork01.actualStack,
  solution: featuredWork01.approach,
  href: featuredWork01.caseStudyHref,
  liveDemoUrl: featuredWork01.caseStudyHref,
  architectureSteps: featuredWork01.ragFlow,
};

export const secondaryFlagship = {
  ...featuredWork02,
  id: "vendor-recon",
  badge: "Secondary Flagship",
  tagline: featuredWork02.shortDesc,
  technology: featuredWork02.actualStack,
  solution: featuredWork02.approach,
  href: featuredWork02.caseStudyHref,
  liveDemoUrl: featuredWork02.caseStudyHref,
  architectureSteps: featuredWork02.reconFlow,
};

export const predictiveMLProjects = secondaryProjects.slice(0, 4).map((p) => ({
  ...p,
  id: p.title.toLowerCase().replace(/\s+/g, "-"),
  badge: p.category,
  problem: p.description,
  solution: p.description,
  technology: p.tools,
  result: "Evaluated with holdout cross-validation.",
}));

export const dataAnalyticsProjects = [secondaryProjects[4]].map((p) => ({
  ...p,
  id: "power-bi-capstone",
  badge: p.category,
  problem: p.description,
  solution: p.description,
  technology: p.tools,
  result: "Automated executive KPI tracking.",
}));

export const skillCategories = skillGroups.map((g) => ({
  category: g.category,
  skills: g.skills,
}));

export const certifications = [
  { name: "Joy of Computing using Python", issuer: "IIT Madras", score: "Certified (67%)" },
  { name: "Power BI Master Certification", issuer: "Intellipaat", score: "Master Credential" },
  { name: "Fundamentals of Python", issuer: "Infosys Springboard", score: "Certified" },
];
