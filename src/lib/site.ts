export const company = {
  name: "OPR ASHNAAI LLP",
  shortName: "OPR ASHNAAI",
  mark: "OPR",
  domain: "oprashnaai.com",
  email: "hello@oprashnaai.com",
  researchEmail: "research@oprashnaai.com",
  tagline: "Research capital for applied artificial intelligence.",
  description:
    "OPR ASHNAAI LLP is a research and investment partnership working on applied artificial intelligence: we study how intelligent systems are built, benchmarked and deployed, and we back the teams putting that work into production.",
  founded: "2026",
  location: "India",
  legalForm: "Limited Liability Partnership",
  llpin: "ADE-1689",
  pan: "AAKFO5937E",
  tan: "MRTO03703A",
  incorporatedOn: "2026-11-16",
  incorporatedOnLabel: "16 November 2026",
  registrar: "Registrar of Companies, Central Registration Centre, Manesar",
  registeredOffice: {
    line1: "A-132, Delta-1, Greater Noida, Bisrakh",
    city: "Gautam Buddha Nagar",
    state: "Uttar Pradesh",
    postalCode: "201306",
    country: "India",
  },
} as const;

export const registeredOfficeLine =
  `${company.registeredOffice.line1}, ${company.registeredOffice.city}, ${company.registeredOffice.state} ${company.registeredOffice.postalCode}, ${company.registeredOffice.country}`;

export type RegistrationRow = { label: string; value: string };

export const registration: RegistrationRow[] = [
  { label: "Registered name", value: company.name },
  { label: "Legal form", value: company.legalForm },
  { label: "LLP Identification Number (LLPIN)", value: company.llpin },
  { label: "PAN", value: company.pan },
  { label: "TAN", value: company.tan },
  { label: "Date of incorporation", value: company.incorporatedOnLabel },
  { label: "Registrar", value: company.registrar },
  { label: "Registered office", value: registeredOfficeLine },
];

export const incorporationNote =
  `Incorporated pursuant to section 12(1) of the Limited Liability Partnership Act, 2008. Certificate of Incorporation issued in Form 16 under rule 11(3) of the Limited Liability Partnership Rules, 2009.`;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Research", href: "/research" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type FocusArea = {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  signals: string[];
};

export const focusAreas: FocusArea[] = [
  {
    id: "foundation-models",
    index: "01",
    title: "Foundation Models & Inference Economics",
    summary:
      "Smaller models, cheaper tokens, and the engineering that turns a frontier result into a viable unit cost.",
    detail:
      "We track the full stack of model efficiency — distillation, quantisation, speculative decoding, routing and serving. Our interest is in teams whose technical claim is measurable on a cost-per-useful-token basis rather than a leaderboard.",
    signals: [
      "Inference cost curve",
      "Distillation quality",
      "Serving throughput",
    ],
  },
  {
    id: "agents",
    index: "02",
    title: "Agentic Systems & Tool Use",
    summary:
      "Systems that plan, call tools, verify their own work and fail safely inside real operational boundaries.",
    detail:
      "Agents are an evaluation problem before they are a product problem. We study reliability under long horizons: recovery from tool errors, permissioned execution, audit trails and the discipline of measuring task completion rather than demo quality.",
    signals: ["Task completion rate", "Recovery behaviour", "Execution authority"],
  },
  {
    id: "evaluation",
    index: "03",
    title: "Evaluation, Measurement & Safety",
    summary:
      "The infrastructure that tells you whether a model is actually good — reproducibly and with evidence.",
    detail:
      "Evaluation is the least glamorous and most compounding layer of the field. We support work on benchmark design, contamination-resistant testing, red-teaming methodology and the statistical hygiene required to make a claim about model behaviour.",
    signals: ["Benchmark validity", "Regression coverage", "Incident reporting"],
  },
  {
    id: "verticals",
    index: "04",
    title: "Vertical Intelligence",
    summary:
      "Applied AI in regulated, document-heavy and operationally messy industries where accuracy has a consequence.",
    detail:
      "Health, financial services, legal, manufacturing and public infrastructure each carry their own data topology and compliance surface. We look for domain knowledge encoded in the product, not bolted on as a prompt.",
    signals: ["Domain accuracy", "Compliance surface", "Human-in-the-loop design"],
  },
  {
    id: "infrastructure",
    index: "05",
    title: "Compute & Data Infrastructure",
    summary:
      "The substrate: orchestration, retrieval, observability, hardware-aware scheduling and data pipelines.",
    detail:
      "Every durable AI product sits on unglamorous plumbing. We investigate retrieval quality, pipeline reproducibility, cluster utilisation and the observability primitives that let an operator diagnose a failure after the fact.",
    signals: ["Utilisation efficiency", "Pipeline reproducibility", "Observability depth"],
  },
  {
    id: "india",
    index: "06",
    title: "India-Scale Deployment",
    summary:
      "Multilingual systems built for a market of a billion users and two dozen languages.",
    detail:
      "Language coverage, low-bandwidth interaction, vernacular speech and public-interest use cases are genuinely unsolved. We believe the next decade of applied AI will be shaped as much by deployment conditions in India as by frontier research.",
    signals: ["Language coverage", "Latency under constraint", "Public interest"],
  },
];

export type ThesisPillar = {
  title: string;
  body: string;
  metricLabel: string;
  metricValue: string;
};

export const thesisPillars: ThesisPillar[] = [
  {
    title: "Evidence before enthusiasm",
    body: "We write down a falsifiable claim for every study and every investment: what we expect to be true, what would prove us wrong, and by when. If the evidence does not arrive, the position is closed rather than narrated.",
    metricLabel: "Per position",
    metricValue: "Written thesis + kill criteria",
  },
  {
    title: "Research as due diligence",
    body: "Our research desk publishes and our investment desk deploys. When a team claims a capability, we reproduce the result on our own harness before a cheque is discussed.",
    metricLabel: "Before capital",
    metricValue: "Independent reproduction",
  },
  {
    title: "Long-horizon, patient capital",
    body: "Applied AI companies need time to find a defensible data or workflow position. We build for multi-year theses and partner with operators who would rather compound than sprint.",
    metricLabel: "Horizon",
    metricValue: "Multi-year, thesis-led",
  },
  {
    title: "Technical partnership, not just a cheque",
    body: "We engage on the caller side of the problem — evaluation design, rollout plans, hiring calibration for research roles — when a partner asks for it.",
    metricLabel: "Post-investment",
    metricValue: "Optional research support",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Open research",
    body: "We publish what we learn: working notes, benchmark results and teardown studies on applied AI systems. The research record is public and it is where most relationships begin.",
  },
  {
    step: "02",
    title: "Independent evaluation",
    body: "When a technical claim is made to us, we reproduce it. Our harness measures capability, cost and reliability under conditions we set ourselves.",
  },
  {
    step: "03",
    title: "Thesis and structure",
    body: "A written thesis, explicit risks and a structure that fits the stage — sometimes equity, sometimes a research grant, sometimes a commercial engagement.",
  },
  {
    step: "04",
    title: "Active positioning",
    body: "We stay close to the work after the commitment: metric reviews, evaluation design, introductions to operators and researchers who can accelerate the next mile.",
  },
];

export type ResearchStudy = {
  code: string;
  title: string;
  status: "Published" | "In progress" | "Scheduled";
  abstract: string;
  tags: string[];
};

export const researchStudies: ResearchStudy[] = [
  {
    code: "OPR-R-001",
    title: "Cost per useful token: a practical accounting model for inference",
    status: "Published",
    abstract:
      "A reproducible framework that compares served model configurations on the only number that matters at scale: the cost of an answer a user actually accepts. Includes routing, caching and retry overhead.",
    tags: ["Inference", "Economics", "Reproducibility"],
  },
  {
    code: "OPR-R-002",
    title: "Long-horizon agent reliability: measuring recovery, not accuracy",
    status: "In progress",
    abstract:
      "Agent evaluations overweight first-attempt accuracy. We instrument tool-use trajectories and score recovery after an induced failure — a far better predictor of production behaviour.",
    tags: ["Agents", "Evaluation", "Instrumentation"],
  },
  {
    code: "OPR-R-003",
    title: "Benchmark contamination in Indic language tasks",
    status: "In progress",
    abstract:
      "A contamination audit of widely cited multilingual benchmarks, with an analysis of which claimed language gains survive once leaked items are removed.",
    tags: ["Multilingual", "Benchmarking", "India"],
  },
  {
    code: "OPR-R-004",
    title: "Human-in-the-loop economics in regulated document workflows",
    status: "Scheduled",
    abstract:
      "Where does automation stop paying for itself in a regulated review process? An empirical model of escalation rate, reviewer load and error cost in document-heavy operations.",
    tags: ["Verticals", "Operations", "Risk"],
  },
];

export type GovernanceItem = { title: string; body: string };

export const governance: GovernanceItem[] = [
  {
    title: "No claim without a method",
    body: "Every figure we publish carries its measurement method. We do not report a benchmark result we cannot reproduce.",
  },
  {
    title: "Conflicts are disclosed internally and in writing",
    body: "Research staff record external interests. An investment view is never shaped by a party that the research desk has not disclosed.",
  },
  {
    title: "Portfolio data stays private",
    body: "The research desk publishes methods and public-interest findings. Commercial diligence, portfolio metrics and partner information stay confidential.",
  },
  {
    title: "Written policies on dual use",
    body: "We decline work in surveillance, autonomous weaponry and systems whose primary purpose is deception. A written policy governs which research we fund.",
  },
];

export type FAQItem = { question: string; answer: string };

export const faqs: FAQItem[] = [
  {
    question: "What is OPR ASHNAAI LLP?",
    answer:
      "OPR ASHNAAI LLP is a research and investment partnership focused on applied artificial intelligence. We run an independent research desk that studies AI systems, and we deploy capital into teams building durable, technically distinct AI products.",
  },
  {
    question: "What stages do you work with?",
    answer:
      "We engage at the pre-seed and seed stage most often, and at earlier stages through research grants. We also take selected commercial research engagements when a problem is interesting enough to be worth studying.",
  },
  {
    question: "Do you only invest in India?",
    answer:
      "No. We are based in India and we have a strong interest in India-scale deployment problems, but our research and investment remit is global.",
  },
  {
    question: "How does the research desk relate to the investment desk?",
    answer:
      "They share conclusions, not shortcuts. Research findings inform where the investment team looks; investment diligence informs what the research desk tests. Every investment position still requires independent reproduction of the technical claim.",
  },
  {
    question: "Do you co-invest?",
    answer:
      "Frequently. We are comfortable as a lead or as a co-investor alongside angels, venture funds and strategic partners, provided the thesis and the governance expectations are shared.",
  },
  {
    question: "How should a founder reach out?",
    answer:
      "Send a short note through the contact form with what you are building, the claim that makes it technically distinct, and the evidence you have for it. We read everything and reply when there is a reason to talk.",
  },
];
