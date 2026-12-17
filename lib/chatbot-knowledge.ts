import {
  SWAFFY_CONTACT,
  SERVICE_CATEGORIES,
  SOLAR_OS_MODULES,
  HOME_CAPABILITIES,
} from "@/lib/swaffy-data"

export interface ChatResponse {
  reply: string
  suggestions: string[]
  inScope: boolean
}

interface KnowledgeEntry {
  id: string
  title: string
  keywords: string[]
  answer: string
}

const SOLAR_PORTALS_DATA = [
  {
    id: "portal-company-team",
    name: "Company & Team",
    viewsCount: 11,
    summary:
      "Centralized company settings, branch configuration, document templates, and workspace governance.",
    subWorkspaces: [
      "Company Profile & GST",
      "Branch & Territory Setup",
      "Workspace Preferences",
      "Audit & Activity Logs",
    ],
  },
  {
    id: "portal-sales-crm",
    name: "Sales & CRM",
    viewsCount: 10,
    summary:
      "End-to-end solar lead capture, site survey tracking, solar sizing calculator, and quotation pipeline.",
    subWorkspaces: [
      "Lead Intake & Qualification",
      "Solar Sizing Calculator",
      "Proposals & Quotations",
      "Pipeline & Follow-ups",
    ],
  },
  {
    id: "portal-projects-installation",
    name: "Projects & Installation",
    viewsCount: 4,
    summary:
      "Execution milestones from order confirmation through site readiness, installation, and net-metering.",
    subWorkspaces: [
      "Active Project Board",
      "Installation Checklists",
      "DISCOM & Net-Metering",
      "Commissioning Handover",
    ],
  },
  {
    id: "portal-materials-inventory",
    name: "Materials & Inventory",
    viewsCount: 18,
    summary:
      "Product catalogue, panel/inverter stock levels, BOM allocation, purchase orders, and warehouse tracking.",
    subWorkspaces: [
      "Product & Spec Catalogue",
      "Stock & Warehouse Ledger",
      "BOM & Material Dispatch",
      "Vendor Purchase Orders",
    ],
  },
  {
    id: "portal-billing-payments",
    name: "Billing & Payments",
    viewsCount: 8,
    summary:
      "Milestone invoicing, customer payment schedules, subsidy tracking, and margin/tax controls.",
    subWorkspaces: [
      "Pricing & Margin Rules",
      "Milestone Invoicing",
      "Payment Collection Log",
      "Tax & GST Summaries",
    ],
  },
  {
    id: "portal-team-management",
    name: "Team Management",
    viewsCount: 10,
    summary:
      "Multi-tenant RBAC permissions, sales & field engineer assignments, and team workload visibility.",
    subWorkspaces: [
      "Role-Based Access (RBAC)",
      "Sales & Field Assignments",
      "Attendance & Activity",
      "Approval Workflows",
    ],
  },
  {
    id: "portal-service-amc",
    name: "Service & AMC",
    viewsCount: 5,
    summary:
      "Post-installation support tickets, preventive maintenance schedules, and annual maintenance contracts.",
    subWorkspaces: [
      "AMC Contract Registry",
      "Service Ticket Queue",
      "Preventive Visit Schedule",
      "Warranty & RMA Tracking",
    ],
  },
] as const

function buildKnowledgeBase(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [
    {
      id: "swaffy-overview",
      title: "About SWAFFY",
      keywords: [
        "what is swaffy",
        "about swaffy",
        "tell me about swaffy",
        "swaffy company",
        "where is swaffy",
        "pune",
        "intersection",
        "disciplines",
        "pillars",
      ],
      answer: [
        "SWAFFY is a technology-driven growth, systems, and software company based in Pune, Maharashtra, India.",
        "",
        "Core Pillars:",
        "• Growth: Paid advertising, SEO, conversion optimization, and lead generation.",
        "• Systems: CRM, sales automation, workflow automation, lead management, and business dashboards.",
        "• Technology: Next.js websites, custom software, AI solutions, and proprietary SaaS (Swaffy Solar OS).",
        "",
        "Five Disciplines Unified: Business Growth, Technology, Automation, Software, and Digital Infrastructure.",
      ].join("\n"),
    },
    {
      id: "how-we-work",
      title: "How SWAFFY Works",
      keywords: [
        "how we work",
        "process",
        "methodology",
        "steps",
        "approach",
        "understand",
        "strategize",
        "build",
        "optimize",
        "why swaffy",
        "differentiators",
      ],
      answer: [
        "SWAFFY follows a 4-step execution process:",
        "• 01 Understand — We understand your business, challenges, customers, and objectives.",
        "• 02 Strategize — We identify opportunities and develop a practical growth strategy.",
        "• 03 Build — We develop the campaigns, systems, software, and infrastructure required.",
        "• 04 Optimize — We monitor performance, improve processes, and build for sustainable growth.",
        "",
        "Key Differentiators: Strategy before execution, growth and operations under one roof, custom-built solutions instead of rigid templates, and measurable business outcomes.",
      ].join("\n"),
    },
    {
      id: "contact-swaffy",
      title: "Contact & Demo Booking",
      keywords: [
        "contact",
        "email",
        "phone",
        "call",
        "whatsapp",
        "book",
        "calendar",
        "cal",
        "meeting",
        "address",
        "location",
        "reach",
        "talk",
        "enquiry",
        "inquiry",
        "demo",
      ],
      answer: [
        "You can reach SWAFFY directly through:",
        `• Email: ${SWAFFY_CONTACT.email}`,
        `• Phone / WhatsApp: ${SWAFFY_CONTACT.phoneDisplay}`,
        `• Location: ${SWAFFY_CONTACT.location}`,
        `• 30-Min Call Booking: ${SWAFFY_CONTACT.calUrl}`,
      ].join("\n"),
    },
    {
      id: "solar-os-overview",
      title: "Swaffy Solar OS",
      keywords: [
        "solar os",
        "solar",
        "solar software",
        "solar crm",
        "solar business",
        "solar operating system",
        "portals",
        "modules",
        "orbital",
        "epc",
        "installation",
        "net metering",
        "discom",
      ],
      answer: [
        "Swaffy Solar OS is SWAFFY's operating system for solar businesses — from the first lead to the final installation in one connected workspace.",
        "",
        "It replaces fragmented spreadsheets, scattered customer notes, manual calculations, and inconsistent quotation workflows.",
        "",
        "• 7 Live Orbital Portals (Available): Company & Team (11 views), Sales & CRM (10 views), Projects & Installation (4 views), Materials & Inventory (18 views), Billing & Payments (8 views), Team Management (10 views), and Service & AMC (5 views).",
        "• 10 Structured Modules: 6 Available now, 3 In Development (Site Surveys, Proposals & Quotations, Sales Operations & Workspace), and 1 Planned (Project Operations & Business Workflows).",
      ].join("\n"),
    },
  ]

  // 4 Service Categories
  for (const cat of SERVICE_CATEGORIES) {
    entries.push({
      id: `cat-${cat.id}`,
      title: `${cat.code} · ${cat.title}`,
      keywords: [
        cat.title.toLowerCase(),
        cat.subtitle.toLowerCase(),
        cat.id.toLowerCase(),
        "services",
        "solutions",
      ],
      answer: [
        `${cat.code} · ${cat.title} (${cat.subtitle})`,
        cat.description,
        "",
        "Included Services:",
        ...cat.services.map((s) => `• ${s.name} — ${s.delivery}`),
      ].join("\n"),
    })

    // 23 Individual Services
    for (const svc of cat.services) {
      entries.push({
        id: `svc-${svc.id}`,
        title: svc.name,
        keywords: [
          svc.name.toLowerCase(),
          svc.id.replace(/-/g, " "),
          cat.title.toLowerCase(),
        ],
        answer: [
          `${svc.name} (${cat.title})`,
          `• Problem Solved: ${svc.problem}`,
          `• How We Deliver: ${svc.delivery}`,
          `• Outcome: ${svc.outcome}`,
        ].join("\n"),
      })
    }
  }

  // 10 Solar OS Modules
  for (const mod of SOLAR_OS_MODULES) {
    entries.push({
      id: `solar-mod-${mod.id}`,
      title: `Solar OS ${mod.code} · ${mod.name}`,
      keywords: [
        mod.name.toLowerCase(),
        mod.id.replace(/-/g, " "),
        "solar os",
        "solar",
        "module",
        mod.status.toLowerCase(),
      ],
      answer: [
        `Solar OS ${mod.code} · ${mod.name} [Status: ${mod.status}]`,
        mod.summary,
        `• Problem Solved: ${mod.problemSolved}`,
        "• Capabilities:",
        ...mod.capabilities.map((c) => `  - ${c}`),
      ].join("\n"),
    })
  }

  // 7 Solar OS Orbital Portals
  for (const portal of SOLAR_PORTALS_DATA) {
    entries.push({
      id: portal.id,
      title: `Solar OS Portal · ${portal.name}`,
      keywords: [
        portal.name.toLowerCase(),
        ...portal.subWorkspaces.map((w) => w.toLowerCase()),
        "portal",
        "orbital",
        "solar os",
        "solar",
      ],
      answer: [
        `Solar OS Portal: ${portal.name} (${portal.viewsCount} views · Available)`,
        portal.summary,
        "• Sub-workspaces:",
        ...portal.subWorkspaces.map((w) => `  - ${w}`),
      ].join("\n"),
    })
  }

  // Home Capabilities quick aliases
  for (const cap of HOME_CAPABILITIES) {
    entries.push({
      id: `cap-${cap.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: cap.name,
      keywords: [cap.name.toLowerCase(), cap.category.toLowerCase()],
      answer: `${cap.name} (${cap.category})\n${cap.desc}`,
    })
  }

  return entries
}

const KNOWLEDGE_BASE = buildKnowledgeBase()

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "do",
  "does",
  "did",
  "can",
  "could",
  "would",
  "should",
  "will",
  "what",
  "which",
  "who",
  "whom",
  "whose",
  "where",
  "when",
  "why",
  "how",
  "about",
  "tell",
  "me",
  "you",
  "your",
  "yours",
  "we",
  "our",
  "us",
  "they",
  "their",
  "it",
  "its",
  "this",
  "that",
  "these",
  "those",
  "in",
  "on",
  "at",
  "to",
  "for",
  "of",
  "with",
  "from",
  "by",
  "and",
  "or",
  "not",
  "all",
  "any",
  "some",
  "have",
  "has",
  "had",
  "i",
  "my",
  "want",
  "know",
  "explain",
  "give",
  "show",
  "list",
  "info",
  "information",
  "related",
  "website",
  "site",
  "page",
])

const GREETING_PATTERNS = [
  /^(hi|hello|hey|hii|helo|namaste|good morning|good afternoon|good evening|yo|hola)[!.,\s]*$/i,
  /^(how are you|who are you|what can you do|help|menu|options)[?!.,\s]*$/i,
]

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
}

function scoreEntry(entry: KnowledgeEntry, queryLower: string, tokens: string[]): number {
  let score = 0
  const titleLower = entry.title.toLowerCase()
  const answerLower = entry.answer.toLowerCase()

  if (queryLower.includes(titleLower)) {
    score += 14
  }
  for (const kw of entry.keywords) {
    if (kw.length > 2 && queryLower.includes(kw)) {
      score += kw.includes(" ") ? 10 : 6
    }
  }

  for (const token of tokens) {
    if (titleLower.includes(token)) score += 5
    if (entry.keywords.some((k) => k.includes(token))) score += 4
    if (answerLower.includes(token)) score += 2
  }

  return score
}

function getContextSuggestions(pathname?: string): string[] {
  if (pathname?.startsWith("/solar-os")) {
    return [
      "What are the 7 portals in Solar OS?",
      "Which Solar OS modules are available now?",
      "How does the Solar Calculator work?",
    ]
  }
  if (pathname?.startsWith("/services")) {
    return [
      "What Automation & AI services do you offer?",
      "Tell me about CRM & Business Systems",
      "How do you handle Website Development?",
    ]
  }
  if (pathname?.startsWith("/about")) {
    return [
      "What are SWAFFY's 5 core disciplines?",
      "How does SWAFFY's 4-step process work?",
      "Tell me about Swaffy Solar OS",
    ]
  }
  if (pathname?.startsWith("/contact")) {
    return [
      "How can I contact SWAFFY?",
      "List all SWAFFY services",
      "List all Solar OS modules",
    ]
  }
  return [
    "What services does SWAFFY offer?",
    "List all Solar OS modules",
    "How can I contact SWAFFY?",
  ]
}

export function answerWebsiteQuery(rawQuery: string, pathname?: string): ChatResponse {
  const query = rawQuery.trim()
  const queryLower = query.toLowerCase()

  if (!query) {
    return {
      reply:
        "Ask me anything about SWAFFY's website, our Growth, Systems & Technology services, or Swaffy Solar OS modules.",
      suggestions: getContextSuggestions(pathname),
      inScope: true,
    }
  }

  if (GREETING_PATTERNS.some((re) => re.test(queryLower))) {
    return {
      reply:
        "Hello! I'm the SWAFFY Agent. Ask me any question about SWAFFY's services (Growth & Customer Acquisition, Digital Development, Automation & AI, Business Systems), Swaffy Solar OS modules & portals, or contact details.",
      suggestions: getContextSuggestions(pathname),
      inScope: true,
    }
  }

  // Handle owner / founder / leadership questions (not published on website)
  if (
    /\b(owner|founder|co-?founder|ceo|cto|director|proprietor|started|runs|owns)\b/i.test(
      queryLower
    )
  ) {
    return {
      reply: [
        "The SWAFFY website does not publicly list individual owner or founder names.",
        "",
        "If you'd like to connect with the leadership or team directly:",
        `• Email: ${SWAFFY_CONTACT.email}`,
        `• Phone / WhatsApp: ${SWAFFY_CONTACT.phoneDisplay}`,
        `• Location: ${SWAFFY_CONTACT.location}`,
      ].join("\n"),
      suggestions: [
        "What is SWAFFY?",
        "How does SWAFFY work?",
        "How can I contact SWAFFY?",
      ],
      inScope: true,
    }
  }

  // Handle pricing / cost / plans questions (custom-scoped, not fixed on website)
  if (
    /\b(price|pricing|cost|costs|fee|fees|charges|charge|plan|plans|subscription|how much|quote|budget|rate|rates)\b/i.test(
      queryLower
    )
  ) {
    return {
      reply: [
        "Fixed pricing is not listed on the SWAFFY website because every engagement and Swaffy Solar OS rollout is scoped around your business model and requirements.",
        "",
        "To get a custom quote or discuss pricing:",
        `• Email: ${SWAFFY_CONTACT.email}`,
        `• Phone / WhatsApp: ${SWAFFY_CONTACT.phoneDisplay}`,
        `• Book a 30-min call: ${SWAFFY_CONTACT.calUrl}`,
      ].join("\n"),
      suggestions: [
        "List all SWAFFY services",
        "List all Solar OS modules",
        "How does SWAFFY work?",
      ],
      inScope: true,
    }
  }

  // Handle careers / hiring / jobs questions
  if (
    /\b(job|jobs|career|careers|hiring|hire|intern|internship|vacancy|vacancies|opening|openings|work with you)\b/i.test(
      queryLower
    )
  ) {
    return {
      reply: [
        "Open job listings are not published on the SWAFFY website.",
        "",
        "To enquire about careers or working with SWAFFY, contact the team directly:",
        `• Email: ${SWAFFY_CONTACT.email}`,
        `• Phone / WhatsApp: ${SWAFFY_CONTACT.phoneDisplay}`,
      ].join("\n"),
      suggestions: [
        "What is SWAFFY?",
        "List all SWAFFY services",
        "How can I contact SWAFFY?",
      ],
      inScope: true,
    }
  }

  // Broad Solar OS modules / portals list query
  if (
    /\b(all|list|what)\b.*\b(modules?|portals?)\b/i.test(queryLower) &&
    /\bsolar\b/i.test(queryLower)
  ) {
    const available = SOLAR_OS_MODULES.filter((m) => m.status === "Available")
      .map((m) => `${m.code} ${m.name}`)
      .join(", ")
    const inDev = SOLAR_OS_MODULES.filter((m) => m.status === "In Development")
      .map((m) => `${m.code} ${m.name}`)
      .join(", ")
    const planned = SOLAR_OS_MODULES.filter((m) => m.status === "Planned")
      .map((m) => `${m.code} ${m.name}`)
      .join(", ")

    return {
      reply: [
        "Swaffy Solar OS includes 7 live orbital portals and 10 structured modules:",
        "",
        "7 Live Portals (Available):",
        "• Company & Team (11 views)",
        "• Sales & CRM (10 views)",
        "• Projects & Installation (4 views)",
        "• Materials & Inventory (18 views)",
        "• Billing & Payments (8 views)",
        "• Team Management (10 views)",
        "• Service & AMC (5 views)",
        "",
        `• Available Modules: ${available}`,
        `• In Development: ${inDev}`,
        `• Planned: ${planned}`,
      ].join("\n"),
      suggestions: [
        "Tell me about Solar Calculator",
        "What is in the Sales & CRM portal?",
        "Tell me about Site Surveys",
      ],
      inScope: true,
    }
  }

  // Broad Services list query
  if (
    /\b(all|list|what)\b.*\b(services?|offerings?|capabilities)\b/i.test(queryLower) &&
    !/\bsolar\b/i.test(queryLower)
  ) {
    return {
      reply: [
        "SWAFFY offers 23 specialized capabilities across 4 service categories:",
        "",
        "01 Growth & Customer Acquisition:",
        "Performance Marketing, Paid Advertising, Lead Generation, Search Engine Optimization, Conversion Rate Optimization, Sales Funnels.",
        "",
        "02 Digital Development:",
        "Website Development, Landing Page Development, E-commerce Development, Web Applications, Custom Software Development.",
        "",
        "03 Automation & AI:",
        "AI Business Automation, AI Calling Agents, WhatsApp Automation, CRM Automation, Lead Qualification Systems, Workflow Automation.",
        "",
        "04 Business Systems:",
        "CRM Development, Sales Pipeline Management, Lead Management Systems, Business Dashboards, Operational Management Systems, Custom Business Solutions.",
      ].join("\n"),
      suggestions: [
        "Tell me about AI Calling Agents",
        "Tell me about WhatsApp Automation",
        "What does Custom Software Development include?",
      ],
      inScope: true,
    }
  }

  const tokens = tokenize(queryLower)

  const scored = KNOWLEDGE_BASE.map((entry) => ({
    entry,
    score: scoreEntry(entry, queryLower, tokens),
  }))
    .filter((item) => item.score >= 4)
    .sort((a, b) => b.score - a.score)

  const topMatches: KnowledgeEntry[] = []
  const seenTitles = new Set<string>()
  for (const item of scored) {
    if (!seenTitles.has(item.entry.title)) {
      seenTitles.add(item.entry.title)
      topMatches.push(item.entry)
    }
    if (topMatches.length >= 2) break
  }

  if (topMatches.length === 0) {
    return {
      reply:
        "I can only answer questions related to the SWAFFY website, our services (Growth, Digital Development, Automation & AI, Business Systems), and Swaffy Solar OS modules. Please ask about one of those topics.",
      suggestions: getContextSuggestions(pathname),
      inScope: false,
    }
  }

  const primary = topMatches[0]

  return {
    reply: primary.answer,
    suggestions: getContextSuggestions(pathname),
    inScope: true,
  }
}
