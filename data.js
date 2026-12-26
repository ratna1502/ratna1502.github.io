/* Verified portfolio data for Ratna Singh (https://ratna1502.github.io)
 * Only public repositories link to GitHub; private repos and confidential
 * research are labeled transparently with no broken or invented URLs.
 */

window.PORTFOLIO_DATA = {
  skills: [
    {
      title: "Programming & Data",
      items: ["Python", "SQL", "Pandas", "Matplotlib", "Scikit-learn", "FastAPI", "JavaScript", "TypeScript"],
    },
    {
      title: "Analytics & BI",
      items: ["Microsoft Excel", "Tableau", "KPI Reporting", "Dashboard Design", "Data Analysis", "Statistical Modeling"],
    },
    {
      title: "AI & Platforms",
      items: ["LLM APIs (Gemini, OpenAI, Anthropic)", "RAG & TF-IDF", "Streamlit", "PostgreSQL / SQLite", "Google Apps Script", "AWS Cloud", "Git"],
    },
    {
      title: "Management & Ops",
      items: ["Stakeholder Coordination", "Process Improvement", "Vendor & BOM Coordination", "Documentation", "Project Coordination", "Problem Structuring"],
    },
  ],

  experience: [
    {
      period: "Oct 2025 — May 2026",
      company: "Taruva Global Facility Solution LLP",
      type: "Full-time",
      role: "Software Developer",
      bullets: [
        "Maintained web portal functionality and supported ongoing database operations.",
        "Resolved software issues and delivered feature enhancements, debugging, and operational integrations.",
      ],
    },
    {
      period: "Dec 2025 — May 2026",
      company: "Gripz AI",
      type: "Independent Project Collaboration",
      role: "Embedded Analytics & Product Engineer",
      bullets: [
        "Built Python data pipelines for IMU and gyroscope sensor streams collected from ESP microcontrollers.",
        "Evaluated threshold-based and Scikit-learn ML detection approaches, reducing speed-bump false positives by 25%.",
        "Developed Streamlit monitoring dashboards and supported BLE field testing.",
      ],
    },
    {
      period: "Jan 2022 — Sep 2025",
      company: "BlueVelocity Technologies Pvt. Ltd.",
      type: "Full-time",
      role: "Data & Product Engineer — Energy Materials",
      bullets: [
        "Analyzed sensor and operational datasets using Python, Pandas, and Matplotlib.",
        "Automated recurring KPI reporting, reducing preparation time from 3 hours to 45 minutes.",
        "Built a Google Apps Script lead scoring workflow that improved B2B outreach conversion by 18%.",
        "Coordinated bill-of-materials (BOM) and vendors, contributing to a 20% reduction in installation timelines.",
      ],
    },
  ],

  projects: [
    {
      id: "lunaline",
      title: "LunaLine — Voice AI Firewall & Call Screener",
      category: "ai",
      categoryLabel: "AI & LLMs",
      visibility: "Public Repo",
      isPublic: true,
      summary:
        "Personal Voice AI firewall built with Twilio ConversationRelay that screens unknown callers in real time for vishing, OTP harvesting, and prompt injection.",
      tags: ["Node.js", "Twilio", "WebSockets", "SQLite", "Multi-LLM"],
      github: "https://github.com/ratna1502/lunaline",
      demo: null,
      highlights: [
        "Sub-2ms utterance screening alongside the LLM to catch bank impersonation, urgency pressure, and prompt-injection patterns.",
        "Mid-call multilingual switching (Hindi, Spanish, French, German, Japanese) without dropping the call.",
        "Secret isolation ensuring forwarding numbers, passphrases, and DTMF PINs never enter LLM prompts.",
        "Cross-call caller memory in SQLite and browser microphone/DTMF simulator for local testing.",
      ],
      note: "Supports Google Gemini, OpenAI, and Anthropic with automatic failover.",
    },
    {
      id: "luna-codegeist",
      title: "Luna — Regulatory Traceability & Blast-Radius Engine",
      category: "systems",
      categoryLabel: "Systems & Engineering",
      visibility: "Public Repo",
      isPublic: true,
      summary:
        "Codegeist 2026 Atlassian Forge app connecting Confluence ADRs/SOPs, Jira issues, and external regulatory controls into an automated pre-flight contradiction gate.",
      tags: ["Atlassian Forge", "React", "Rovo Agent", "MCP", "GraphQL"],
      github: "https://github.com/ratna1502/luna-codegeist-2026",
      demo: null,
      highlights: [
        "Custom UI panels for Jira issue ship-confidence scoring, interactive SVG blast-radius graphs, and Confluence content byline checks.",
        "Rovo Agent (Luna Auditor) and MCP tool layer exposing context auditing, contradiction detection, and mitigation sub-task creation.",
        "Teamwork Graph connector modeling engineering and regulatory control schemas (IEC 62304, PCI-DSS, ISO 26262, SOC2) with zero PII/PHI.",
        "One-click Confluence Audit Dossier export with SHA-256 hash stamping.",
      ],
      note: "Built as a Codegeist 2026 submission with Marketplace documentation pack.",
    },
    {
      id: "citeslay-ai",
      title: "CiteSlay AI — Citation & RAG Auditing Copilot",
      category: "ai",
      categoryLabel: "AI & LLMs",
      visibility: "Public Repo",
      isPublic: true,
      summary:
        "Evidence-grounded citation verification, numeric contradiction detection, overclaim auditing, and Gemini-powered RAG rewriting built for SLAY HACKS 2026.",
      tags: ["JavaScript", "TF-IDF NLP", "PDF.js", "Gemini API", "Vercel Serverless"],
      github: "https://github.com/ratna1502/citeslay-ai",
      demo: "https://citeslay-ai.vercel.app",
      highlights: [
        "100% client-side TF-IDF cosine similarity heatmap, citation integrity checker, numeric contradiction detector, and overclaim auditor.",
        "Direct browser ingestion for .pdf (pdf.js), .docx (mammoth.js), .txt, and .md source documents.",
        "Server-side /api/gemini proxy hiding API keys with input guards, retry handling, and grounded RAG Q&A.",
        "Persistent localStorage audit snapshots with one-click Markdown and JSON report exports.",
      ],
      note: "Zero-build static frontend paired with a single serverless proxy for Gemini calls.",
    },
    {
      id: "luna-planner",
      title: "LUNA — Multi-Student AI Academic Planner",
      category: "ai",
      categoryLabel: "AI & LLMs",
      visibility: "Private Repo",
      isPublic: false,
      summary:
        "Autonomous Gemini-powered academic planning assistant that extracts deadlines from announcements and Classroom updates, prioritizes tasks, and adapts study schedules locally.",
      tags: ["Python", "Streamlit", "SQLite", "Gemini API", "Automation"],
      github: null,
      demo: null,
      highlights: [
        "Privacy-first local architecture keeping credentials and API keys inside a local .env boundary.",
        "Extracts deadlines and tasks from unstructured announcements and PDF attachments with priority tiers (High / Medium / Low).",
        "Detects cancelled class windows and converts them into self-study slots automatically.",
        "Includes a natural-language LUNA Copilot chat backed by a local SQLite database.",
      ],
      note: "Private repository (`luna-planner-`). Institutional credentials and personal data are never exposed publicly.",
    },
    {
      id: "aegis-aml",
      title: "AegisAML — AML & Transaction Monitoring Engine",
      category: "finance",
      categoryLabel: "Data & Finance",
      visibility: "Public Repo",
      isPublic: true,
      summary:
        "Real-time anti-money laundering and graph intelligence engine delegating multi-hop mule ring detection, balance integrity, and risk rules directly to the SQL database engine.",
      tags: ["Python", "FastAPI", "SQL", "PostgreSQL", "Recursive CTEs"],
      github: "https://github.com/ratna1502/aegis-aml-fraud-engine",
      demo: "https://aegis-aml-fraud-engine.onrender.com",
      highlights: [
        "Recursive SQL CTE traversal (WITH RECURSIVE) to detect circular mule rings and multi-hop layering without loading graphs into app memory.",
        "ACID database triggers enforcing frozen-account blocks, non-negative balances, and atomic double-entry transfers.",
        "Sliding-window rules for structuring/smurfing thresholds, high-frequency velocity bursts, and watchlist screening.",
        "Concurrency stress lab testing synchronized race conditions against naive TOCTOU checks, plus automated FinCEN SAR legal dossier export.",
      ],
      note: "Uses seeded synthetic attack data for demonstration and DBMS verification.",
    },
    {
      id: "corporatelens-ai",
      title: "CorporateLens AI — Corporate Governance Terminal",
      category: "finance",
      categoryLabel: "Data & Finance",
      visibility: "Public Repo",
      isPublic: true,
      summary:
        "Explainable corporate governance, related-party transaction (RPT) network analytics, and financial risk screening platform built as an institutional research terminal.",
      tags: ["Python", "Streamlit", "NetworkX", "Statsmodels", "SciPy", "SQLite"],
      github: "https://github.com/ratna1502/corporatelens-ai",
      demo: null,
      highlights: [
        "Computes 11 liquidity, leverage, profitability, cash-conversion, and YoY growth ratios with transparent missing-data handling.",
        "Interactive NetworkX + Plotly directed RPT graph with centrality and net-flow views.",
        "7 explainable rule-based red flags, standalone Beneish M-Score (1999) table, pooled OLS (HC1 robust SEs), and 2D PCA projections.",
        "Downloads structured 9-section company research reports in both PDF and Markdown.",
      ],
      note: "Demonstration dataset is 100% synthetic. Screening indicators are for research triage, not legal or fraud determinations.",
    },
    {
      id: "nextdue",
      title: "NextDue — Deadline & Capacity Planning Proposal",
      category: "strategy",
      categoryLabel: "Product & Strategy",
      visibility: "Case Study",
      isPublic: false,
      summary:
        "Independent product innovation proposal for Unstop helping students manage overlapping hackathons, case competitions, and internships via effort-aware prioritization.",
      tags: ["React", "TypeScript", "Node.js", "SQLite", "Recharts", "Product Strategy"],
      github: null,
      demo: null,
      highlights: [
        "Server-side multi-factor priority scoring (Urgency, Relevance, Feasibility, Value, Preference) with customizable normalized weights.",
        "Interactive What-if Simulator modeling weekday/weekend hours and effort multipliers with recovery suggestions.",
        "Smart IST calendar with separate REG/SUB markers and RFC-5545 .ics export.",
        "Companion product case study covering persona, journey mapping, A/B test strategy, and primary metric hypothesis.",
      ],
      note: "Independent proposal using fictional demo records; no fabricated survey or Unstop integration claims. Repository kept private.",
    },
    {
      id: "quantmarket-ai",
      title: "QuantMarket AI — Quantitative Research Workbench",
      category: "finance",
      categoryLabel: "Data & Finance",
      visibility: "Private Prototype",
      isPublic: false,
      summary:
        "Modular 15-page empirical finance workbench combining live market/macro ingestion, econometrics, chronological ML/LSTM validation, and multi-LLM RAG analysis.",
      tags: ["Python", "PyTorch", "Econometrics", "SHAP", "Streamlit", "Multi-LLM"],
      github: null,
      demo: null,
      highlights: [
        "Data engine integrating Yahoo Finance, FRED macro series, SEC EDGAR XBRL filings, and regulatory RSS feeds.",
        "Econometric & ML layers covering ADF/KPSS, OLS (HC3/HAC), ARIMA, GARCH(1,1), CAPM, XGBoost, and PyTorch LSTM on chronological splits.",
        "Walk-forward cross-validation and leakage/look-ahead bias auditor with SHAP explainability.",
      ],
      note: "Academic research and educational prototype only—not investment advice or live trading software. Kept private.",
    },
    {
      id: "plugin-modernizer-stats",
      title: "Plugin Modernizer Stats (GSoC 2026)",
      category: "systems",
      categoryLabel: "Systems & Engineering",
      visibility: "Public Repo",
      isPublic: true,
      summary:
        "TypeScript visualization work exploring plugin modernization statistics for Jenkins infrastructure (referencing jenkins-infra/helpdesk#5103).",
      tags: ["TypeScript", "Data Visualization", "Open Source"],
      github: "https://github.com/ratna1502/plugin-modernizer-stats",
      demo: null,
      highlights: [
        "Focused open-source contribution exploring transparent metric presentation for ecosystem modernization workflows.",
      ],
      note: null,
    },
    {
      id: "talentbridge-ai",
      title: "TalentBridge AI — Multi-Agent Recruitment Platform",
      category: "strategy",
      categoryLabel: "Product & Strategy",
      visibility: "Private Repo",
      isPublic: false,
      summary:
        "Structured recruitment workflow exploring rubric-based resume matching, human-in-the-loop shortlisting, and explicit bias-audit documentation.",
      tags: ["Python", "JavaScript", "LLM APIs", "Bias Auditing"],
      github: null,
      demo: null,
      highlights: [
        "Separates structured skill-rubric matching from final hiring decisions with human oversight checkpoints.",
        "Documents fairness considerations and transparent candidate scorecards for HR workflow evaluation.",
      ],
      note: "Private repository. Architecture overview available on request.",
    },
    {
      id: "dsa-cp-archive",
      title: "DSA & Competitive Programming Archive",
      category: "systems",
      categoryLabel: "Systems & Engineering",
      visibility: "Public Repo",
      isPublic: true,
      summary:
        "Automated solution archive syncing algorithmic problem-solving practice across LeetCode, Codeforces, AtCoder, CodeChef, GeeksforGeeks, and NeetCode.",
      tags: ["Python", "Algorithms", "Data Structures", "Automation"],
      github: "https://github.com/ratna1502/dsa-cp-solutions",
      demo: null,
      secondaryLink: {
        label: "NeetCode Repo",
        url: "https://github.com/ratna1502/neetcode-submissions",
      },
      highlights: [
        "Maintains consistent problem-solving practice with automated GitHub sync workflows.",
      ],
      note: null,
    },
  ],

  researchInterests: [
    {
      index: "R1",
      title: "Corporate Governance & Financial Risk Analytics",
      description:
        "Applying directed network analysis, financial ratios, and explainable screening rules to study related-party transactions, disclosure quality, and tunneling/propping indicators.",
    },
    {
      index: "R2",
      title: "Trustworthy & Evidence-Grounded LLM Systems",
      description:
        "Reducing hallucination and overclaiming in analytical writing through citation verification, numeric contradiction detection, retrieval grounding, and structured audit trails.",
    },
    {
      index: "R3",
      title: "Decision Intelligence & Time-Series Modeling",
      description:
        "Comparing statistical, econometric, and machine learning baselines under strict chronological validation, walk-forward evaluation, and leakage-aware benchmarking.",
    },
    {
      index: "R4",
      title: "Applied Operations & Sensor Analytics",
      description:
        "Signal processing, anomaly detection, and lightweight ML pipelines for energy systems, industrial facilities, and embedded microcontroller data streams.",
    },
  ],

  consulting: [
    {
      tag: "Product Strategy",
      title: "NextDue — Prioritization & Experimentation Case",
      description:
        "End-to-end independent product proposal framing user pain points around overlapping deadlines, designing a weighted prioritization engine, and defining A/B testing hypotheses.",
      deliverables: [
        "Problem statement, persona & current-vs-proposed journey",
        "Explainable multi-factor scoring framework",
        "Working full-stack What-if Simulator prototype",
      ],
    },
    {
      tag: "Governance & Risk Advisory",
      title: "CorporateLens AI — Screening Methodology",
      description:
        "Structured analytical framework translating academic literature on business-group tunneling and earnings quality into an auditable research terminal with explicit caveats.",
      deliverables: [
        "11-ratio diagnostic & Beneish M-Score pipeline",
        "Directed RPT network & net-flow reporting",
        "9-section PDF/Markdown executive dossier generator",
      ],
    },
    {
      tag: "Operations & Energy",
      title: "KPI Reporting & B2B Workflow Automation",
      description:
        "Applied industry delivery at BlueVelocity Technologies connecting raw operational and sensor data to faster executive reporting and tighter vendor execution.",
      deliverables: [
        "KPI reporting automation (3 hrs → 45 mins)",
        "Google Apps Script lead scoring (+18% B2B conversion)",
        "BOM & vendor coordination (-20% installation timeline)",
      ],
    },
    {
      tag: "Analytics Framing",
      title: "Academic Strategy & Quantitative Casework",
      description:
        "Interdisciplinary coursework through the IIT Ropar & IIM Amritsar MSDSM program integrating database schema design, statistical analysis, marketing, and operations.",
      deliverables: [
        "Normalized relational database design & SQL analytics",
        "Structured case decks & quantitative evaluation rubrics",
        "Clear separation of assumptions, data limits & recommendations",
      ],
    },
  ],

  services: [
    {
      title: "Data Analytics & Executive Dashboards",
      priceINR: "From ₹10,000",
      priceUSD: "From $250",
      timeline: "5–10 days",
      description:
        "Turn scattered Excel, CSV, or database exports into automated KPI reports and clean decision dashboards.",
      bullets: [
        "KPI automation pipelines in Python, SQL, or Excel",
        "Interactive Streamlit or web-based executive views",
        "Data cleaning, schema validation & documentation",
      ],
      subject: "Inquiry: Data Analytics & Dashboard Scope",
    },
    {
      title: "AI Workflow & LLM Prototyping",
      priceINR: "From ₹15,000",
      priceUSD: "From $350",
      timeline: "7–14 days",
      description:
        "Evidence-grounded prototypes for document review, RAG Q&A, structured extraction, or human-in-the-loop screening.",
      bullets: [
        "Source-cited RAG & contradiction checking workflows",
        "API key-safe backend proxies & prompt guards",
        "Transparent rubrics with human approval steps",
      ],
      subject: "Inquiry: AI Workflow / LLM Prototype",
    },
    {
      title: "Business & Process Automation",
      priceINR: "From ₹8,000",
      priceUSD: "From $200",
      timeline: "5–10 days",
      description:
        "Remove repetitive copy-pasting across leads, enquiries, reporting sheets, and recurring operational updates.",
      bullets: [
        "Google Apps Script lead capture & scoring workflows",
        "Automated weekly/monthly PDF or spreadsheet digests",
        "Lightweight internal web portals & tracking boards",
      ],
      subject: "Inquiry: Business & Process Automation",
    },
    {
      title: "Energy & Sensor Intelligence",
      priceINR: "From ₹20,000",
      priceUSD: "From $400",
      timeline: "10–14 days",
      description:
        "Built on mechanical engineering and energy-materials experience for anomaly detection, telemetry, and ROI models.",
      bullets: [
        "Sensor/utility time-series ingestion & cleaning",
        "Threshold & ML-based anomaly evaluation",
        "Solar payback, load benchmarking & audit summaries",
      ],
      subject: "Inquiry: Energy / Sensor Analytics Scope",
    },
  ],
};
