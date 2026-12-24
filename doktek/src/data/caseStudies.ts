export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  engagementType: string;
  summary: string;
  context: string;
  problemStatement: string[];
  architectureOverview: string;
  solutionDetails: Array<{
    heading: string;
    description: string;
  }>;
  techStack: string[];
  deliverables: string[];
  engineeringQualities: string[];
  lessonsLearned: string[];
  relatedServiceSlug: string;
  relatedBlogSlugs: string[];
}

/**
 * Verified client names previously listed on DokTek's portfolio section.
 * We display these transparently without fabricating unverified metrics,
 * revenue claims, or confidential client details.
 */
export const verifiedClients = [
  "KSDA",
  "ROHTAS PATRIKA",
  "SHIBHU GIFT",
  "CODEDGE",
  "TECH VERTOS",
  "SABAL",
];

/**
 * Detailed Engineering Case Studies & Solution Blueprints representing DokTek's
 * architecture approach across core industries. No fabricated revenue numbers,
 * inflated percentages, or invented testimonials are included.
 */
export const caseStudiesData: CaseStudy[] = [
  {
    slug: "regional-digital-news-publishing-platform",
    title: "Regional Digital News & Editorial Publishing Architecture",
    category: "Media & Publishing",
    engagementType: "Solution Case Study",
    summary:
      "Designing a fast, mobile-first editorial web platform capable of organizing daily news categories, author archives, and high-readability article pages on budget mobile networks.",
    context:
      "Regional news and journalism portals serve a predominantly mobile audience, often reading over variable 4G connections. Traditional heavy template sites struggle with slow initial paint, cluttered navigation, and inconsistent article metadata.",
    problemStatement: [
      "Heavy page-builder markup and unoptimized images caused slow mobile rendering and layout shifts.",
      "Editors needed a straightforward publishing workflow with clean category and tag organization.",
      "Article pages required structured metadata (canonical URLs, Open Graph tags, Article schema) for reliable search indexing and social sharing.",
      "Advertising slots, when enabled on editorial pages, needed clear separation from navigation and non-content utility pages.",
    ],
    architectureOverview:
      "We architected a clean content-first publishing layout combining server-rendered article pages, structured category hierarchies, responsive WebP media pipelines, and lightweight caching headers.",
    solutionDetails: [
      {
        heading: "Semantic Editorial Information Architecture",
        description:
          "Organized content into dedicated category hubs, chronological archives, and individual article pages with clear H1/H2 hierarchy, reading time indicators, and related-story internal links.",
      },
      {
        heading: "Mobile-First Performance Pipeline",
        description:
          "Eliminated blocking third-party scripts, enforced explicit image dimensions to eliminate Cumulative Layout Shift (CLS), and served compressed responsive thumbnails.",
      },
      {
        heading: "Search & Social Discoverability",
        description:
          "Implemented dynamic XML sitemaps, clean slug conventions, canonical tags, and News/Article JSON-LD metadata so freshly published stories are crawled accurately.",
      },
    ],
    techStack: ["Next.js", "WordPress", "TypeScript", "PostgreSQL", "Google Cloud"],
    deliverables: [
      "Category-driven editorial homepage and archive pages",
      "SEO-structured article templates with author and update timestamps",
      "Dynamic sitemap.xml and robots.txt configuration",
      "Responsive image pipeline and mobile navigation drawer",
    ],
    engineeringQualities: [
      "Server-rendered HTML ensures full article copy is immediately visible to search crawlers",
      "Clear separation between editorial content pages and utility/contact pages",
      "Readable typography scale optimized for long-form mobile reading",
      "Maintainable component structure allowing quick layout updates without regressions",
    ],
    lessonsLearned: [
      "Editorial speed depends more on eliminating unnecessary third-party scripts and oversized hero images than on micro-optimizing backend code.",
      "Consistent internal linking between category hubs and related articles improves reader session depth naturally.",
    ],
    relatedServiceSlug: "wordpress-development",
    relatedBlogSlugs: [
      "wordpress-vs-nextjs",
      "website-performance-optimization",
    ],
  },
  {
    slug: "custom-gifting-ecommerce-storefront",
    title: "Custom Gifting & Retail E-Commerce Storefront Architecture",
    category: "E-Commerce & Retail",
    engagementType: "Solution Case Study",
    summary:
      "Engineering a reliable online gifting storefront supporting product variants, custom message notes, server-verified checkout totals, and transactional order updates.",
    context:
      "Online gifting stores differ from standard commodity catalogs because shoppers frequently customize packaging, add personalized gift notes, and ship to recipient addresses with specific delivery windows.",
    problemStatement: [
      "Standard store templates made per-item customization notes clunky on mobile viewports.",
      "Flaky mobile connections during UPI or card redirections risked orphaned or unconfirmed orders.",
      "Store operators needed an uncomplicated dashboard to view gift messages alongside packing slips.",
      "Catalog pages needed clean URLs and structured product metadata to attract organic product searches.",
    ],
    architectureOverview:
      "Built a responsive storefront paired with a server-validated cart and order service, webhook-verified payment reconciliation, and automated confirmation emails.",
    solutionDetails: [
      {
        heading: "Variant & Personalization UX",
        description:
          "Designed clear product option selectors with character-limited gift notes validated on both client and server so fulfillment staff always receive clean instructions.",
      },
      {
        heading: "Server-Verified Checkout & Payment Webhooks",
        description:
          "Recalculated item prices, discounts, and shipping fees strictly on the backend prior to payment initiation, and reconciled order statuses using signed payment gateway webhooks.",
      },
      {
        heading: "Operational Fulfillment Views",
        description:
          "Structured order records so each line item preserves selected options and gift notes cleanly inside printable invoices and confirmation emails.",
      },
    ],
    techStack: ["Next.js", "Node.js", "MongoDB", "Shopify", "AWS"],
    deliverables: [
      "Mobile-first storefront with category filters and product customization fields",
      "Server-side cart validation and payment webhook handler",
      "Automated order confirmation email workflow",
      "Admin order and catalog management interface",
    ],
    engineeringQualities: [
      "Zero trust in client-submitted pricing or totals during checkout",
      "Idempotent webhook processing prevents duplicate order records on gateway retries",
      "Fast mobile image loading across multi-product collection grids",
      "Clean separation between browsable catalog pages and authenticated checkout/account views",
    ],
    lessonsLearned: [
      "Showing shipping timelines and customization limits directly on the product page reduces pre-purchase support inquiries significantly.",
      "Testing failed, cancelled, and delayed payment callbacks on staging is essential before accepting live transactions.",
    ],
    relatedServiceSlug: "ecommerce",
    relatedBlogSlugs: [
      "shopify-vs-custom-ecommerce",
      "website-security-best-practices",
    ],
  },
  {
    slug: "developer-learning-and-tech-portal",
    title: "Developer Learning & Technical Education Web Portal",
    category: "EdTech & Engineering",
    engagementType: "Solution Case Study",
    summary:
      "Building a structured technical education platform with modular course/curriculum pages, code-snippet readability, and verified student inquiry handling.",
    context:
      "Technical training and developer education brands need websites that both explain structured curricula clearly and serve genuinely helpful reference guides for learners evaluating programs.",
    problemStatement: [
      "Single-page brochures hid curriculum depth behind modals, preventing learners and search engines from evaluating course topics.",
      "Code examples and technical tables often broke horizontally on mobile screens.",
      "Inquiry forms suffered from spam submissions and unverified email addresses.",
    ],
    architectureOverview:
      "Structured the platform around dedicated static/SSR track pages, clean documentation-style reading layouts, responsive code blocks, and an OTP-verified inquiry API.",
    solutionDetails: [
      {
        heading: "Dedicated Program & Guide Routes",
        description:
          "Created individual SEO-friendly routes for each technical track and study guide, complete with syllabus breakdowns, prerequisite notes, and FAQs.",
      },
      {
        heading: "Accessible Technical Reading Experience",
        description:
          "Built responsive code blocks, scrollable comparison tables, and sticky table-of-contents navigation so long-form technical pages stay effortless to skim.",
      },
      {
        heading: "Verified Inquiry & Rate-Limited Backend",
        description:
          "Protected admission and contact endpoints with email OTP verification, 24-hour submission limits, and persistent database storage.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB"],
    deliverables: [
      "Multi-page curriculum and technical guide architecture",
      "Responsive code and table components for technical articles",
      "OTP-verified inquiry workflow with automated confirmation emails",
      "Structured FAQ and Breadcrumb schema markup",
    ],
    engineeringQualities: [
      "Full server-rendered HTML across all curriculum and article pages",
      "Rate-limited API routes reduce spam without introducing intrusive captchas",
      "Consistent visual tokens keep educational content cohesive with brand pages",
      "Clean URL structure simplifies sharing specific lessons or guides",
    ],
    lessonsLearned: [
      "Publishing detailed curriculum outlines and practical guides builds far stronger trust with technical learners than vague promotional banners.",
      "OTP verification paired with sensible per-email rate limits keeps inquiry databases clean and actionable.",
    ],
    relatedServiceSlug: "web-development",
    relatedBlogSlugs: [
      "how-to-choose-the-right-technology-stack",
      "rest-api-development-guide",
    ],
  },
  {
    slug: "institutional-web-portal-and-service-directory",
    title: "Institutional Web Portal & Structured Service Directory",
    category: "Institutional & Services",
    engagementType: "Solution Case Study",
    summary:
      "Modernizing a multi-department organizational website with accessible navigation, structured service directories, and maintainable content updates.",
    context:
      "Organizations and public-facing institutions often accumulate fragmented pages, broken anchor links, and inconsistent navigation over time, making it hard for visitors to find core information quickly.",
    problemStatement: [
      "Visitors struggled to locate specific department services, policies, and contact channels.",
      "Broken footer anchors and inconsistent mobile menus degraded trust and usability.",
      "Important announcements and policy documents lacked clear publication dates and structured headings.",
    ],
    architectureOverview:
      "Implemented a clean hierarchical navigation model with dedicated service overview pages, breadcrumbs, accessible accordion components, and standardized legal/policy templates.",
    solutionDetails: [
      {
        heading: "Clear Wayfinding & Breadcrumbs",
        description:
          "Replaced ambiguous anchor-only links with real dedicated routes, active navigation state indicators, and breadcrumb trails across every sub-page.",
      },
      {
        heading: "Crawlable FAQ & Directory Content",
        description:
          "Ensured directory listings and frequently asked questions render directly in semantic HTML so both assistive technologies and search engines read full answers.",
      },
      {
        heading: "Branded Error Recovery",
        description:
          "Added a dedicated 404 recovery page guiding visitors back to verified sections instead of dead-ending on generic framework errors.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "CSS Modules", "Node.js", "PostgreSQL"],
    deliverables: [
      "Hierarchical navigation bar and mobile drawer with active route detection",
      "Dedicated overview and detail pages for services and policies",
      "Verified sitemap.xml, robots.txt, and canonical metadata",
      "Branded 404 page and accessible form controls",
    ],
    engineeringQualities: [
      "Zero placeholder or dead anchor links across header and footer navigation",
      "Keyboard-accessible interactive controls and readable contrast ratios",
      "Predictable URL hierarchy supporting long-term content expansion",
      "Consistent mobile responsiveness across small and large screens",
    ],
    lessonsLearned: [
      "Fixing navigation architecture and internal linking is often the highest-leverage SEO and usability upgrade an existing website can make.",
      "Replacing anchor-only footer links with dedicated routes eliminates broken navigation whenever users browse sub-pages.",
    ],
    relatedServiceSlug: "ui-ux-design",
    relatedBlogSlugs: [
      "website-maintenance-checklist",
      "website-development-cost-in-india",
    ],
  },
  {
    slug: "multi-tenant-workflow-operations-saas",
    title: "Multi-Tenant Workflow & Operations Management SaaS Blueprint",
    category: "B2B SaaS & Custom Software",
    engagementType: "Solution Case Study",
    summary:
      "Designing a scalable B2B workspace platform with organization-scoped data isolation, role-based approvals, and subscription-ready billing architecture.",
    context:
      "Small and midsize service businesses outgrow spreadsheets quickly when coordinating client tasks, approvals, and team assignments across multiple departments.",
    problemStatement: [
      "Data scattered across spreadsheets and chat apps caused missed handoffs and version conflicts.",
      "Different staff roles required distinct read/write boundaries for sensitive client and billing records.",
      "Founders wanted an architecture capable of expanding from internal use to multi-company SaaS subscriptions.",
    ],
    architectureOverview:
      "Engineered a relational PostgreSQL schema with explicit workspace isolation, typed REST API controllers, role-based middleware, and a modular Next.js dashboard.",
    solutionDetails: [
      {
        heading: "Strict Tenant Isolation & RBAC",
        description:
          "Scoped every operational table by workspace ID and enforced permission checks inside backend middleware so authorization never depends solely on frontend state.",
      },
      {
        heading: "Transactional Workflow States",
        description:
          "Modeled task transitions and approval logs as explicit database states with timestamps and actor references, creating a reliable audit trail.",
      },
      {
        heading: "Subscription-Ready Billing Hooks",
        description:
          "Isolated plan limits and billing status checks into a dedicated entitlements module wired to webhook events for smooth upgrades and renewals.",
      },
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "TypeScript", "Docker", "AWS"],
    deliverables: [
      "Relational multi-tenant schema with migration scripts",
      "Role-based authentication and workspace invitation flows",
      "Interactive workflow dashboard with filtering and audit history",
      "Containerized deployment and automated backup setup",
    ],
    engineeringQualities: [
      "Server-enforced RBAC and tenant scoping on every API route",
      "Relational integrity prevents orphaned records or conflicting status edits",
      "Containerized runtime keeps local, staging, and production behavior aligned",
      "Clean modular boundaries support incremental feature releases",
    ],
    lessonsLearned: [
      "Introducing workspace/tenant IDs from Day 1 costs very little upfront and avoids painful database rewrites when onboarding additional organizations.",
      "Keeping audit history tables immutable simplifies troubleshooting and builds enterprise customer confidence.",
    ],
    relatedServiceSlug: "saas-development",
    relatedBlogSlugs: [
      "how-to-build-your-first-saas-product",
      "mongodb-vs-postgresql",
    ],
  },
  {
    slug: "ai-support-assistant-and-lead-triage",
    title: "Grounded AI Support Assistant & Lead Triage Automation",
    category: "AI & Automation",
    engagementType: "Solution Case Study",
    summary:
      "Implementing a retrieval-grounded conversational assistant and automated inquiry triage pipeline with strict guardrails, token caps, and human escalation.",
    context:
      "Service businesses receive recurring questions about capabilities, technology choices, and project engagement steps outside working hours, delaying initial responses for prospective clients.",
    problemStatement: [
      "Manual triage of repetitive inquiries consumed engineering team time during peak sprints.",
      "Unconstrained AI chatbots risk inventing inaccurate pricing or unsupported technical claims.",
      "Businesses needed predictable API usage limits and clean handoff into verified email/CRM workflows.",
    ],
    architectureOverview:
      "Paired a retrieval-augmented generation (RAG) backend indexing verified documentation pages with deterministic validation, per-session rate limiting, and structured handoff to the human inquiry pipeline.",
    solutionDetails: [
      {
        heading: "Strict Knowledge Grounding",
        description:
          "Indexed only approved service descriptions, technical guides, and FAQ entries, instructing the model to cite relevant pages and decline questions outside scope.",
      },
      {
        heading: "Deterministic Handoff & Lead Capture",
        description:
          "When visitors ask for custom quotes or project estimates, the assistant collects high-level context and directs them to the verified contact workflow rather than guessing figures.",
      },
      {
        heading: "Cost & Abuse Protection",
        description:
          "Added token caps, prompt-length validation, and IP/session rate limiting at the API gateway layer to keep operational costs predictable.",
      },
    ],
    techStack: ["OpenAI", "Node.js", "Python", "Next.js", "PostgreSQL"],
    deliverables: [
      "Document ingestion and chunking pipeline for approved site content",
      "Guardrailed chat API endpoint with streaming responses and rate limits",
      "Human escalation handoff linked to verified contact submission",
      "Evaluation test suite covering common customer queries and out-of-scope prompts",
    ],
    engineeringQualities: [
      "Grounded retrieval prevents fabricated service commitments or pricing guesses",
      "Explicit rate limits and token budgets protect API billing",
      "Clear disclosure identifies automated assistance vs. human engineering replies",
      "Modular provider adapter allows switching LLM models without rewriting UI",
    ],
    lessonsLearned: [
      "Clean, well-structured source documentation improves AI answer quality far more than complex prompt engineering alone.",
      "Combining deterministic routing with narrow LLM summarization produces more reliable workflows than fully autonomous agents.",
    ],
    relatedServiceSlug: "ai-automation",
    relatedBlogSlugs: [
      "ai-automation-for-small-businesses",
      "rest-api-development-guide",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudiesData.find((item) => item.slug === slug);
}
