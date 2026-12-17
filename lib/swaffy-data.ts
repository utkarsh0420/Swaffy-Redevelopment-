export const SWAFFY_CONTACT = {
  email: "dnyan@swaffy.com",
  phoneDisplay: "+91 9421809738",
  phoneHref: "tel:+919421809738",
  whatsappHref:
    "https://wa.me/919421809738?text=Hi%20SWAFFY%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  whatsappSolarHref:
    "https://wa.me/919421809738?text=Hi%20SWAFFY%20Team%2C%20I%20would%20like%20to%20request%20a%20Swaffy%20Solar%20OS%20demo.",
  calUrl: "https://cal.com/swaffyteam/30min?overlayCalendar=true",
  location: "Pune, Maharashtra, India",
  web3formsUrl: "https://api.web3forms.com/submit",
  web3formsAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
    "53629de3-2da0-4a04-b4fa-bea10777e428",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://swaffy.com",
} as const

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/solar-os", label: "Solar OS" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const

export interface ServiceItem {
  id: string
  name: string
  problem: string
  delivery: string
  outcome: string
}

export interface ServiceCategory {
  id: string
  code: string
  title: string
  subtitle: string
  description: string
  services: ServiceItem[]
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "growth",
    code: "01",
    title: "Growth & Customer Acquisition",
    subtitle: "Demand Capture & Conversion",
    description:
      "Structured acquisition engines that bring qualified buyers into clear, measurable conversion paths rather than sending paid clicks to static pages.",
    services: [
      {
        id: "performance-marketing",
        name: "Performance Marketing",
        problem: "Ad budgets are spent on broad audiences and unaligned landing experiences with unclear return.",
        delivery:
          "Structured campaign architecture across Meta and Google paired with conversion tracking and offer testing.",
        outcome: "Predictable cost per qualified enquiry and transparent channel-level attribution.",
      },
      {
        id: "paid-advertising",
        name: "Paid Advertising",
        problem: "Generic creatives and manual campaign management fail to capture high-intent commercial buyers.",
        delivery:
          "Segmented ad sets, buyer-specific messaging matrices, retargeting sequences, and disciplined bid optimization.",
        outcome: "Higher enquiry intent from media spend and reduced wasted impressions.",
      },
      {
        id: "lead-generation",
        name: "Lead Generation",
        problem: "Low-friction lead forms bring high volume but poor sales readiness, overwhelming sales teams.",
        delivery:
          "Multi-step qualification flows, intent-based capture forms, and automated lead routing directly into your CRM.",
        outcome: "Sales teams spend time on vetted prospects who match your commercial criteria.",
      },
      {
        id: "seo",
        name: "Search Engine Optimization",
        problem: "Businesses rely entirely on paid ads because their site lacks technical structure and search authority.",
        delivery:
          "Technical SEO architecture, semantic HTML, schema markup, fast Core Web Vitals, and high-intent commercial landing pages.",
        outcome: "Compounding organic search visibility for the exact solutions buyers actively look for.",
      },
      {
        id: "cro",
        name: "Conversion Rate Optimization",
        problem: "Traffic arrives on the website, but unclear value propositions and friction cause visitors to leave.",
        delivery:
          "Funnel drop-off analysis, messaging hierarchy restructuring, interactive calculators, and A/B-tested page flows.",
        outcome: "More qualified enquiries generated from existing traffic without increasing ad spend.",
      },
      {
        id: "sales-funnels",
        name: "Sales Funnels",
        problem: "Disconnected ads, generic contact forms, and slow manual follow-ups leak pipeline at every step.",
        delivery:
          "End-to-end acquisition journeys linking ad creative, dedicated landing pages, qualification steps, and calendar booking.",
        outcome: "A unified path from first click to booked commercial conversation.",
      },
    ],
  },
  {
    id: "development",
    code: "02",
    title: "Digital Development",
    subtitle: "Websites, Applications & Software",
    description:
      "Modern engineering built around how your business operates, sells, and serves customers—without template bloat.",
    services: [
      {
        id: "website-development",
        name: "Website Development",
        problem: "Template websites load slowly, look indistinguishable from competitors, and fail to convert serious buyers.",
        delivery:
          "Custom React and Next.js websites with clean semantic markup, fast edge delivery, and conversion-focused architecture.",
        outcome: "A credible digital presence that communicates authority and converts visitors cleanly across devices.",
      },
      {
        id: "landing-page-development",
        name: "Landing Page Development",
        problem: "Sending paid campaigns to a crowded homepage dilutes attention and depresses conversion rates.",
        delivery:
          "Dedicated, fast-loading campaign pages tailored to specific offers, audiences, and interactive lead qualification.",
        outcome: "Stronger message-to-market match and higher landing page conversion efficiency.",
      },
      {
        id: "ecommerce-development",
        name: "E-commerce Development",
        problem: "Clunky storefronts, slow mobile checkouts, and unreliable tracking limit online retail scale.",
        delivery:
          "Streamlined digital storefronts, optimized product discovery and checkout flows, and server-side event tracking.",
        outcome: "Lower checkout abandonment and cleaner revenue attribution across marketing channels.",
      },
      {
        id: "web-applications",
        name: "Web Applications",
        problem: "Off-the-shelf tools cannot handle proprietary customer workflows, calculators, or portal requirements.",
        delivery:
          "Full-stack TypeScript web applications featuring interactive customer portals, estimators, and role-based interfaces.",
        outcome: "Software experiences tailored to your exact customer journey and operational logic.",
      },
      {
        id: "custom-software",
        name: "Custom Software Development",
        problem: "Growing teams outgrow spreadsheets and patched-together SaaS subscriptions that never sync properly.",
        delivery:
          "Bespoke internal platforms, API middleware, database schemas, and domain-specific business applications.",
        outcome: "Reliable software ownership built around your business processes rather than rigid third-party limits.",
      },
    ],
  },
  {
    id: "automation-ai",
    code: "03",
    title: "Automation & AI",
    subtitle: "Intelligent Operations & Response",
    description:
      "Practical automation and AI workflows that eliminate repetitive manual tasks and accelerate speed-to-lead.",
    services: [
      {
        id: "ai-business-automation",
        name: "AI Business Automation",
        problem: "Teams spend hours sorting enquiries, summarizing notes, and updating records across disconnected apps.",
        delivery:
          "AI-assisted triage, structured data extraction, document processing, and automated internal task routing.",
        outcome: "Faster operational turnaround and fewer manual bottlenecks across daily workflows.",
      },
      {
        id: "ai-calling-agents",
        name: "AI Calling Agents",
        problem: "Inbound leads go cold when teams cannot answer or follow up immediately outside business hours.",
        delivery:
          "Voice-enabled qualification and appointment-routing workflows integrated with your lead capture and calendar systems.",
        outcome: "Consistent first-response coverage and automated scheduling for qualified prospects.",
      },
      {
        id: "whatsapp-automation",
        name: "WhatsApp Automation",
        problem: "Important enquiries sit unread in email inboxes while customers expect fast, familiar messaging.",
        delivery:
          "WhatsApp Business API workflows for instant enquiry acknowledgements, qualification prompts, and status updates.",
        outcome: "Immediate prospect engagement on a channel customers actively read and respond to.",
      },
      {
        id: "crm-automation",
        name: "CRM Automation",
        problem: "Sales reps forget follow-ups and CRM records fall out of date when entry relies on manual typing.",
        delivery:
          "Bi-directional API sync connecting web forms, ads, WhatsApp, and email directly to pipeline stages and reminders.",
        outcome: "Clean, real-time CRM records and consistent follow-up cadence across the sales team.",
      },
      {
        id: "lead-qualification",
        name: "Lead Qualification Systems",
        problem: "Every enquiry looks identical in an inbox, making it hard to prioritize high-value opportunities.",
        delivery:
          "Automated scoring, routing rules, and dynamic intake workflows that segment prospects before sales outreach.",
        outcome: "Higher sales focus on qualified opportunities with relevant context attached.",
      },
      {
        id: "workflow-automation",
        name: "Workflow Automation",
        problem: "Manual handoffs between marketing, sales, and delivery create delays and dropped tasks.",
        delivery:
          "Custom webhook and API orchestration connecting forms, databases, notifications, and project trackers.",
        outcome: "Repeatable, auditable operations that scale without proportional headcount.",
      },
    ],
  },
  {
    id: "business-systems",
    code: "04",
    title: "Business Systems",
    subtitle: "Core Operational Infrastructure",
    description:
      "Connected internal systems that give leadership clear visibility from first enquiry through final execution.",
    services: [
      {
        id: "crm-development",
        name: "CRM Development",
        problem: "Generic CRMs are either bloated with unused modules or too rigid for specialized industry workflows.",
        delivery:
          "Tailored CRM implementations or custom-built customer management workspaces structured around your sales cycle.",
        outcome: "High team adoption and a single source of truth for every prospect and customer.",
      },
      {
        id: "sales-pipeline",
        name: "Sales Pipeline Management",
        problem: "Founders and sales leaders lack clarity on deal stages, stalled follow-ups, and conversion bottlenecks.",
        delivery:
          "Structured stage definitions, ownership rules, activity logging, and automated stage-progression triggers.",
        outcome: "Clear pipeline accountability and fewer deals slipping through the cracks.",
      },
      {
        id: "lead-management",
        name: "Lead Management Systems",
        problem: "Enquiries arrive from ads, websites, referrals, and WhatsApp with no unified tracking or assignment.",
        delivery:
          "Centralized lead capture architecture with deduplication, source attribution, and instant rep assignment.",
        outcome: "Every incoming opportunity is captured, attributed, and acted on promptly.",
      },
      {
        id: "business-dashboards",
        name: "Business Dashboards",
        problem: "Reporting lives across spreadsheets and ad managers, making decision-making slow and fragmented.",
        delivery:
          "Custom executive and operational dashboards aggregating acquisition, pipeline, and delivery metrics in one view.",
        outcome: "Clear, real-time visibility into the numbers that govern business performance.",
      },
      {
        id: "operational-systems",
        name: "Operational Management Systems",
        problem: "Post-sale execution breaks down when project details remain trapped in chat threads and scattered files.",
        delivery:
          "Structured workspaces uniting customer records, tasks, approvals, documentation, and team responsibilities.",
        outcome: "Organized execution from customer onboarding to project completion.",
      },
      {
        id: "custom-business-solutions",
        name: "Custom Business Solutions",
        problem: "Unique business models cannot scale cleanly on generic software combinations.",
        delivery:
          "Dedicated discovery, systems architecture, and full-stack software built specifically for your operational model.",
        outcome: "Durable digital infrastructure that becomes a strategic asset for the business.",
      },
    ],
  },
]

export const HOME_CAPABILITIES = [
  {
    name: "Performance Marketing",
    category: "Growth",
    href: "/services#growth",
    desc: "Structured paid acquisition on Meta and Google aligned with unit economics and server-side conversion tracking.",
  },
  {
    name: "Website Development",
    category: "Technology",
    href: "/services#development",
    desc: "Fast, semantic Next.js websites engineered for brand credibility, search performance, and buyer conversion.",
  },
  {
    name: "SEO & Organic Growth",
    category: "Growth",
    href: "/services#growth",
    desc: "Technical site architecture, structured metadata, and search-aligned landing pages built for lasting organic demand.",
  },
  {
    name: "Sales Funnels",
    category: "Growth",
    href: "/services#growth",
    desc: "Connected landing pages, qualification logic, and booking journeys built to turn ad clicks into pipeline.",
  },
  {
    name: "CRM & Lead Management",
    category: "Systems",
    href: "/services#business-systems",
    desc: "Centralized enquiry capture, lead source attribution, stage tracking, and zero-drop sales handoffs.",
  },
  {
    name: "AI Automation",
    category: "Automation",
    href: "/services#automation-ai",
    desc: "Practical AI workflows for enquiry triage, data structuring, follow-up drafting, and internal operations.",
  },
  {
    name: "AI Calling Solutions",
    category: "Automation",
    href: "/services#automation-ai",
    desc: "Automated voice qualification and call-routing workflows that engage incoming leads without delay.",
  },
  {
    name: "WhatsApp Automation",
    category: "Automation",
    href: "/services#automation-ai",
    desc: "WhatsApp Business API flows for instant enquiry responses, qualification prompts, and appointment alerts.",
  },
  {
    name: "Custom Software Development",
    category: "Technology",
    href: "/services#development",
    desc: "Bespoke web applications, portals, calculators, and internal platforms tailored to your exact workflows.",
  },
  {
    name: "Business Dashboards",
    category: "Systems",
    href: "/services#business-systems",
    desc: "Unified reporting interfaces connecting acquisition channels, CRM stages, and operational milestones.",
  },
] as const

export type ModuleStatus = "Available" | "In Development" | "Planned"

export interface SolarModule {
  id: string
  code: string
  name: string
  status: ModuleStatus
  summary: string
  problemSolved: string
  capabilities: string[]
}

export const SOLAR_OS_MODULES: SolarModule[] = [
  {
    id: "lead-management",
    code: "01",
    name: "Lead Management",
    status: "Available",
    summary: "Centralized intake and tracking for residential, commercial, and industrial solar enquiries.",
    problemSolved: "Replaces scattered WhatsApp messages, spreadsheets, and missed phone-call notes.",
    capabilities: [
      "Structured enquiry capture with source tracking",
      "Status stages from new enquiry to site-survey scheduling",
      "Lead assignment and activity history in one record",
    ],
  },
  {
    id: "customer-management",
    code: "02",
    name: "Customer Management",
    status: "Available",
    summary: "Unified customer profiles holding property details, electricity bill context, and communication logs.",
    problemSolved: "Eliminates hunting across folders and chat threads for client specs and documents.",
    capabilities: [
      "Persistent customer & site profile records",
      "Monthly electricity consumption & tariff context",
      "Linked surveys, quotations, and project milestones",
    ],
  },
  {
    id: "solar-calculator",
    code: "03",
    name: "Solar Calculator",
    status: "Available",
    summary: "Standardized system sizing logic based on consumption, roof constraints, and hardware specifications.",
    problemSolved: "Stops teams from redoing manual spreadsheet calculations for every prospect.",
    capabilities: [
      "kW capacity estimation from bill and load inputs",
      "Panel and inverter configuration pairing",
      "Consistent engineering assumptions across the sales team",
    ],
  },
  {
    id: "product-catalogue",
    code: "04",
    name: "Product Catalogue",
    status: "Available",
    summary: "Organized inventory of solar panels, inverters, mounting structures, and balance-of-system components.",
    problemSolved: "Prevents outdated datasheets and mismatched hardware specs in client quotes.",
    capabilities: [
      "Structured module, inverter, and BOS specifications",
      "Brand, wattage, and warranty metadata",
      "Reusable component bundles for faster quoting",
    ],
  },
  {
    id: "pricing-management",
    code: "05",
    name: "Pricing Management",
    status: "Available",
    summary: "Controlled pricing rules, component margins, and standardized cost structures across offerings.",
    problemSolved: "Removes inconsistent manual pricing errors across different sales representatives.",
    capabilities: [
      "Centralized component & tier pricing tables",
      "Standardized tax, installation, and margin rules",
      "Consistent cost baselines for quotation drafting",
    ],
  },
  {
    id: "team-management",
    code: "06",
    name: "Team & Role Management",
    status: "Available",
    summary: "Role-based workspace access separating sales, site survey engineers, and management oversight.",
    problemSolved: "Maintains clear ownership and data hygiene as solar teams grow.",
    capabilities: [
      "Role definitions for admins, sales, and field teams",
      "Scoped record visibility and assignment controls",
      "Clear accountability at every stage",
    ],
  },
  {
    id: "site-surveys",
    code: "07",
    name: "Site Surveys",
    status: "In Development",
    summary: "Structured field survey checklists capturing roof dimensions, shading observations, and electrical points.",
    problemSolved: "Fixes incomplete paper notes and back-and-forth calls between field engineers and office estimators.",
    capabilities: [
      "Standardized site assessment templates",
      "Roof area, orientation, and shading notes",
      "Direct handoff from field capture to system sizing",
    ],
  },
  {
    id: "proposals-quotations",
    code: "08",
    name: "Proposals & Quotations",
    status: "In Development",
    summary: "Consistent, client-ready solar proposals generated directly from calculated system specs and pricing.",
    problemSolved: "Eliminates hours of copying numbers into Word or PDF templates for every quotation.",
    capabilities: [
      "Quote generation tied directly to calculator outputs",
      "Itemized system scope and pricing breakdown",
      "Version tracking across revised client offers",
    ],
  },
  {
    id: "sales-operations",
    code: "09",
    name: "Sales Operations & Workspace",
    status: "In Development",
    summary: "Connected pipeline visibility showing active quotes, follow-up stages, and conversion bottlenecks.",
    problemSolved: "Gives founders clear operational visibility without chasing manual status updates.",
    capabilities: [
      "Stage-by-stage commercial pipeline view",
      "Follow-up tracking from survey to quote approval",
      "Unified operational workspace for management",
    ],
  },
  {
    id: "project-workflows",
    code: "10",
    name: "Project Operations & Business Workflows",
    status: "Planned",
    summary: "Post-sale execution tracking covering procurement, installation milestones, approvals, and automation triggers.",
    problemSolved: "Bridges the gap between closed sales deals and on-site installation completion.",
    capabilities: [
      "Installation stage checklists and task handoffs",
      "Net-metering and documentation milestone tracking",
      "Automated internal notifications and workflow rules",
    ],
  },
]

export const ALL_ENQUIRY_SERVICES = [
  "Growth & Customer Acquisition",
  "Performance Marketing & Paid Ads",
  "Website / Web Application Development",
  "SEO & Conversion Optimization",
  "AI Automation & WhatsApp Workflows",
  "CRM & Business Systems",
  "Custom Software Development",
  "Swaffy Solar OS — Demo Request",
] as const
