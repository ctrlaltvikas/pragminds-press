export type ImprintName =
  | 'All'
  | 'BFSI & Institutional Leadership'
  | 'Systems & AI Engineering';

export const IMPRINTS: ImprintName[] = [
  'All',
  'BFSI & Institutional Leadership',
  'Systems & AI Engineering',
];

export interface BookItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  imprint: Exclude<ImprintName, 'All'>;
  status: 'Coming Soon';
  formats: string;
  audience: string;
  spineColor: string;
  badgeColor: string;
  summary: string;
  toc: string[];
  sampleExcerpt: string[];
}

export interface ReadingPath {
  role: string;
  tagline: string;
  bookIds: string[];
}

export interface VaultArtifact {
  title: string;
  pairedWith: string;
  description: string;
  format: string;
}

export const FLAGSHIP_BOOKS: BookItem[] = [
  // IMPRINT 01: BFSI & Institutional Leadership
  {
    id: 'it-in-cooperative-banks',
    code: 'PRG-01',
    title: 'IT in Cooperative Banks',
    subtitle: 'Modernizing PACS, DCCBs, StCBs & Urban Cooperative Systems for Scale',
    imprint: 'BFSI & Institutional Leadership',
    status: 'Coming Soon',
    formats: 'Hardcover • E-Book (KDP & Direct)',
    audience: 'Cooperative Bank CEOs, NABARD Officers & Registrars',
    spineColor: 'bg-amber-400',
    badgeColor: 'text-amber-800 bg-amber-50 border-amber-300',
    summary:
      'A ground-up architectural and governance manual for digitizing Indian cooperative banks and PACS—covering offline-resilient CORE-MIS, CBS readiness, RBI/NABARD statutory reporting, and transparent member ledgers.',
    toc: [
      '1. Anatomy of India’s Three-Tier Cooperative Banking Architecture',
      '2. Why MIS Must Precede Core Banking (CBS) Upgrades',
      '3. Designing Offline-First Branch & PACS Synchronization',
      '4. Automating NABARD, RBI & Registrar Statutory Returns',
      '5. Member Governance, Digital Passbooks & Fraud Controls',
    ],
    sampleExcerpt: [
      'Cooperative institutions do not fail because they lack software vendors; they stall when generic banking templates ignore member patronage, seasonal agri-credit cycles, and intermittent district connectivity.',
      'Before migrating a single ledger into a new Core Banking System, boards should establish a clean, read-only CORE-MIS mirror—surfacing NPA aging, liquidity ratios, and KYC gaps in real time.',
    ],
  },
  {
    id: 'board-governing-ai-enterprise',
    code: 'PRG-02',
    title: 'Board Governing AI in Enterprise',
    subtitle: 'Fiduciary Oversight, Risk Appetite & Auditability for Directors and CXOs',
    imprint: 'BFSI & Institutional Leadership',
    status: 'Coming Soon',
    formats: 'Hardcover • E-Book (KDP & Direct)',
    audience: 'Board Directors, Audit Committees & Risk Officers',
    spineColor: 'bg-blue-700',
    badgeColor: 'text-blue-800 bg-blue-50 border-blue-200',
    summary:
      'Equips non-technical board members and risk committees with sharp questions, DPDP Act & RBI governance guardrails, and capital-allocation frameworks for enterprise AI.',
    toc: [
      '1. Fiduciary Duty in the Age of Autonomous Systems',
      '2. The SEAL Standard: Source–Evidence–Audit–Linkage',
      '3. DPDP Act, Model Risk & Vendor Accountability',
      '4. Measuring AI ROI Beyond Pilot Theater',
    ],
    sampleExcerpt: [
      'A board should never approve an AI initiative on model accuracy alone. The decisive governance question is provenance: when a credit, fraud, or compliance decision is challenged by a regulator, can the system produce the exact primary evidence?',
    ],
  },
  {
    id: 'bfsi-ai-executive',
    code: 'PRG-03',
    title: 'BFSI AI Executive',
    subtitle: 'Architecting Underwriting, Forensics & Customer Intelligence in Indian Finance',
    imprint: 'BFSI & Institutional Leadership',
    status: 'Coming Soon',
    formats: 'Paperback • E-Book (KDP & Direct)',
    audience: 'Bank & NBFC Leadership, Product Heads',
    spineColor: 'bg-slate-900',
    badgeColor: 'text-slate-800 bg-slate-100 border-slate-300',
    summary:
      'From Account Aggregator cash-flow underwriting to citation-locked forensic due diligence, this playbook translates AI hype into compliant BFSI production systems.',
    toc: [
      '1. Escaping the Silo Tax Across LOS, LMS & Collections',
      '2. AI-First Credit & Corporate Due Diligence',
      '3. Account Aggregator, UPI & Real-Time Risk Telemetry',
      '4. Controlling Inference & Licensing Costs in INR',
    ],
    sampleExcerpt: [
      'In India’s real-time payments economy, overnight batch reconciliation is a credit risk. Modern BFSI leaders treat underwriting, disbursement, and collections as one continuous event stream.',
    ],
  },
  {
    id: 'bfsi-cybersecurity-executive',
    code: 'PRG-04',
    title: 'BFSI Cybersecurity Executive',
    subtitle: 'Resilience, CERT-In Readiness & Zero-Trust Operations for Financial Institutions',
    imprint: 'BFSI & Institutional Leadership',
    status: 'Coming Soon',
    formats: 'Paperback • E-Book (KDP & Direct)',
    audience: 'CISOs, IT Heads & Compliance Teams',
    spineColor: 'bg-emerald-600',
    badgeColor: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    summary:
      'Practical executive doctrine covering CERT-In incident timelines, third-party API risk, IAM hygiene, and immutable backup/DR drills for banks and NBFCs.',
    toc: [
      '1. Threat Landscape for Indian Scheduled & Cooperative Banks',
      '2. Zero-Trust Identity & API Perimeter Design',
      '3. Ransomware-Resilient Backups & Air-Gapped Recovery',
      '4. Surviving Statutory Cyber Audits Without Panic',
    ],
    sampleExcerpt: [
      'A backup strategy that has never been restored under timed drill conditions is an assumption, not a control. Financial resilience is measured in verified Recovery Time Objectives.',
    ],
  },
  {
    id: 'bfsi-executive-playbook',
    code: 'PRG-05',
    title: 'BFSI Executive Playbook',
    subtitle: 'The PACT Method for Core Modernization, Vendor Governance & IT Procurement',
    imprint: 'BFSI & Institutional Leadership',
    status: 'Coming Soon',
    formats: 'Hardcover • E-Book (KDP & Direct)',
    audience: 'CIOs, CTOs & Procurement Committees',
    spineColor: 'bg-amber-600',
    badgeColor: 'text-amber-900 bg-amber-50 border-amber-300',
    summary:
      'A field manual for running multi-vendor RFPs without "fluff", avoiding OEM software True-Up Shocks, and delivering 90-day transformation milestones.',
    toc: [
      '1. The PACT Framework: Process, Architecture, Compliance, Trust',
      '2. Writing Outcome-Driven RFPs Instead of Feature Checklists',
      '3. Multi-Vendor Licensing & Avoiding True-Up Shock',
      '4. 90-Day Delivery Waves in Regulated Environments',
    ],
    sampleExcerpt: [
      'Every 120-page RFP that copies vendor feature lists without diagnosing the branch bottleneck guarantees a stalled rollout. Start with PACT.',
    ],
  },

  // IMPRINT 02: Systems & AI Engineering
  {
    id: 'modern-ai-systems-engineering',
    code: 'PRG-06',
    title: 'Modern AI Systems Engineering',
    subtitle: 'Designing Deterministic, Observable & Cost-Predictable AI Platforms',
    imprint: 'Systems & AI Engineering',
    status: 'Coming Soon',
    formats: 'Hardcover • E-Book (KDP & Direct)',
    audience: 'Principal Engineers, AI Architects & Tech Leads',
    spineColor: 'bg-blue-700',
    badgeColor: 'text-blue-800 bg-blue-50 border-blue-200',
    summary:
      'Moves past notebook demos to production architecture: structured outputs, evaluation harnesses, latency budgets, GPU/local-LLM routing, and audit logging.',
    toc: [
      '1. Why Notebooks Are Not Systems',
      '2. Hybrid Inference: Routing Between Frontier & Local Models',
      '3. Evaluation Harnesses, Regression Suites & Guardrails',
      '4. Cost, Latency & Telemetry at Scale',
    ],
    sampleExcerpt: [
      'Treating an LLM as a probabilistic microservice—wrapped in strict schema contracts, fallback tiers, and regression evals—is what separates toy demos from production systems.',
    ],
  },
  {
    id: 'production-ai-agents',
    code: 'PRG-07',
    title: 'Production AI Agents',
    subtitle: 'Orchestration, Tool Safety, Memory & Human-in-the-Loop Workflows',
    imprint: 'Systems & AI Engineering',
    status: 'Coming Soon',
    formats: 'Paperback • E-Book (KDP & Direct)',
    audience: 'AI Engineers & Platform Builders',
    spineColor: 'bg-slate-900',
    badgeColor: 'text-slate-800 bg-slate-100 border-slate-300',
    summary:
      'A rigorous engineering guide to building bounded, auditable AI agents that execute enterprise workflows safely with deterministic state machines and approval gates.',
    toc: [
      '1. Bounded Autonomy vs. Unchecked Agent Loops',
      '2. Tool Contracts, Permissions & Idempotency',
      '3. Episodic & Institutional Memory Architectures',
      '4. Human-in-the-Loop Escalation & Audit Replay',
    ],
    sampleExcerpt: [
      'In enterprise operations, an agent’s superpower is not unconstrained freedom—it is reliable tool execution within explicit, auditable boundaries.',
    ],
  },
  {
    id: 'next-gen-retrieval',
    code: 'PRG-08',
    title: 'Next-Gen Retrieval',
    subtitle: 'Hybrid Search, Knowledge Graphs & Citation-Locked RAG for High-Stakes Domains',
    imprint: 'Systems & AI Engineering',
    status: 'Coming Soon',
    formats: 'Paperback • E-Book (KDP & Direct)',
    audience: 'Search, Data & ML Engineers',
    spineColor: 'bg-emerald-600',
    badgeColor: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    summary:
      'Covers dense + BM25 hybrid retrieval, entity-linked knowledge graphs, reranking, and SEAL-compliant page-level citations for legal, financial, and regulatory corpora.',
    toc: [
      '1. Why Naive Vector Chunking Fails on Regulatory PDFs',
      '2. Hybrid Lexical + Semantic Retrieval Pipelines',
      '3. Entity Resolution & Knowledge Graph Augmentation',
      '4. Citation-Locked Generation & Retrieval Evals',
    ],
    sampleExcerpt: [
      'When a compliance analyst asks about a charge or covenant in a 400-page filing, cosine similarity alone misses exact clause numbers. Hybrid retrieval plus graph links solves it.',
    ],
  },
  {
    id: 'staff-engineers-codex',
    code: 'PRG-09',
    title: "Staff Engineer's Codex",
    subtitle: 'Deep Modules, Architectural Seams & Technical Leadership Beyond Seniority',
    imprint: 'Systems & AI Engineering',
    status: 'Coming Soon',
    formats: 'Hardcover • E-Book (KDP & Direct)',
    audience: 'Staff Engineers, Principal Architects & Tech Leads',
    spineColor: 'bg-amber-400',
    badgeColor: 'text-amber-900 bg-amber-50 border-amber-300',
    summary:
      'Distills how staff engineers simplify sprawling codebases, write RFCs that align executives, mentor teams, and make high-leverage architectural bets.',
    toc: [
      '1. Deep Modules & Designing Clean Architectural Seams',
      '2. Writing RFCs & ADRs That Actually Change Decisions',
      '3. Eliminating Accidental Complexity in Legacy Estates',
      '4. Force-Multiplying Engineering Organizations',
    ],
    sampleExcerpt: [
      'The best staff engineers do not measure impact by how many abstractions they introduce—they measure it by how many entire classes of bugs and coordination meetings disappear.',
    ],
  },
  {
    id: 'engineering-directors-playbook',
    code: 'PRG-10',
    title: "Engineering Director's Playbook",
    subtitle: 'Scaling Stream-Aligned Teams, Platform Foundations & Predictable Delivery',
    imprint: 'Systems & AI Engineering',
    status: 'Coming Soon',
    formats: 'Hardcover • E-Book (KDP & Direct)',
    audience: 'VPs of Engineering, Directors & Delivery Heads',
    spineColor: 'bg-blue-800',
    badgeColor: 'text-blue-800 bg-blue-50 border-blue-200',
    summary:
      'Operational playbook for engineering leaders managing multi-squad delivery, platform investments, vendor accountability, and hiring high-ownership builders.',
    toc: [
      '1. Escaping Brooks’s Law in Multi-Vendor Programs',
      '2. Building Thin Golden-Path Platform Teams',
      '3. Engineering Metrics That Drive Outcomes, Not Gaming',
      '4. Budgeting Compute, Licensing & Talent Wisely',
    ],
    sampleExcerpt: [
      'Adding 20 more contractors to a late system seldom accelerates delivery. Investing in a crisp platform seam and clear domain ownership does.',
    ],
  },
];

export const READING_PATHS: ReadingPath[] = [
  {
    role: 'Bank / NBFC Executive',
    tagline: 'Govern AI risk, eliminate Silo Tax, and modernize core operations.',
    bookIds: ['bfsi-executive-playbook', 'bfsi-ai-executive', 'board-governing-ai-enterprise'],
  },
  {
    role: 'Cooperative / NABARD Leader',
    tagline: 'Unify PACS, DCCBs, and statutory reporting with CORE-MIS.',
    bookIds: ['it-in-cooperative-banks', 'bfsi-cybersecurity-executive', 'bfsi-executive-playbook'],
  },
  {
    role: 'Staff & AI Systems Architect',
    tagline: 'Build deterministic, citation-locked AI and resilient platforms.',
    bookIds: ['modern-ai-systems-engineering', 'next-gen-retrieval', 'staff-engineers-codex'],
  },
];

export const VAULT_ARTIFACTS: VaultArtifact[] = [
  {
    title: 'Board AI Governance & DPDP Checklist',
    pairedWith: 'Board Governing AI in Enterprise',
    description:
      '18-point audit committee scorecard covering provenance, vendor liability, and model risk.',
    format: 'Companion PDF • Included at Launch',
  },
  {
    title: 'Cooperative CORE-MIS & CBS Readiness Sheet',
    pairedWith: 'IT in Cooperative Banks',
    description:
      'Pre-migration data hygiene, offline sync, and NABARD statutory return readiness template.',
    format: 'Companion Template • Included at Launch',
  },
  {
    title: 'Multi-Vendor Licensing & True-Up Audit Matrix',
    pairedWith: 'BFSI Executive Playbook',
    description:
      'Track OEM core counts, virtualization exposure, and renewal windows across Oracle, Red Hat, and Microsoft.',
    format: 'Companion Sheet • Included at Launch',
  },
];
