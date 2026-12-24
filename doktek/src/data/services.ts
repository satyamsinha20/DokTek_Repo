export type ServiceIconKey =
  | "globe"
  | "smartphone"
  | "code"
  | "cart"
  | "filecode"
  | "bag"
  | "palette"
  | "bot"
  | "webhook"
  | "cpu"
  | "layers"
  | "wrench";

export interface ServiceProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceUseCase {
  title: string;
  desc: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  num: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  iconKey: ServiceIconKey;
  colorType: "blue" | "orange";
  featured: boolean;
  heroTagline: string;
  overview: string[];
  deliverables: string[];
  process: ServiceProcessStep[];
  useCases: ServiceUseCase[];
  practicalExample: {
    title: string;
    scenario: string;
    architecture: string;
    keyConsiderations: string[];
  };
  technologies: string[];
  faqs: ServiceFaq[];
  relatedBlogSlugs: string[];
  relatedServiceSlugs: string[];
}

export const servicesData: ServiceItem[] = [
  {
    num: "01",
    slug: "web-development",
    title: "Web Development",
    category: "Web Engineering",
    shortDesc:
      "Custom, responsive, and high-performance websites and web applications built with modern frontend & backend architectures.",
    iconKey: "globe",
    colorType: "blue",
    featured: true,
    heroTagline:
      "Server-rendered web applications and business websites engineered for speed, crawlability, and long-term maintainability.",
    overview: [
      "Modern websites have to do far more than display static brochures. They need fast first-paint rendering on mobile networks, structured semantic HTML for search engines, clean API integrations, and security defaults that hold up in production.",
      "DokTek designs and builds full-stack web applications using React, Next.js, TypeScript, Node.js, and relational or document databases. Whether you are launching a corporate portal, a content-rich editorial platform, or a custom client dashboard, we focus on clear information architecture, Core Web Vitals, and maintainable codebases your internal team can extend.",
      "Every project starts with a technical discovery phase where we align routing strategy (SSG, SSR, or hybrid), authentication model, database schema, and hosting pipeline before writing application code.",
    ],
    deliverables: [
      "Responsive, mobile-first frontend built with semantic HTML and accessible UI components",
      "Server-side rendering (SSR) and static generation (SSG) configured for SEO and fast TTFB",
      "Custom backend APIs, validation layers, and database schema design",
      "Technical SEO foundation including dynamic sitemaps, canonical tags, Open Graph metadata, and JSON-LD",
      "Automated build checks, TypeScript strict-mode safety, and deployment pipeline setup",
      "Documentation covering environment variables, deployment steps, and maintenance runbooks",
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Architecture",
        desc: "Define business goals, user journeys, sitemap hierarchy, data models, and rendering strategy.",
      },
      {
        step: "02",
        title: "UI Design & Prototyping",
        desc: "Establish component tokens, responsive layouts, and accessible interaction patterns before build.",
      },
      {
        step: "03",
        title: "Full-Stack Implementation",
        desc: "Build frontend pages, backend APIs, authentication, and third-party integrations in iterative sprints.",
      },
      {
        step: "04",
        title: "QA, Performance & Launch",
        desc: "Audit Core Web Vitals, cross-device usability, security headers, and search indexing prior to go-live.",
      },
    ],
    useCases: [
      {
        title: "Corporate & Service Platforms",
        desc: "Multi-page business websites with service directories, technical blogs, and verified lead capture.",
      },
      {
        title: "Content & Editorial Portals",
        desc: "High-readability publishing sites with category filtering, structured metadata, and fast page loads.",
      },
      {
        title: "Customer & Partner Dashboards",
        desc: "Authenticated web portals where clients track orders, download reports, or manage workflows.",
      },
      {
        title: "Legacy Site Modernization",
        desc: "Migrating slow monolithic sites to Next.js App Router while preserving existing URL equity and redirects.",
      },
    ],
    practicalExample: {
      title: "Hybrid B2B Service Portal & Knowledge Hub",
      scenario:
        "A growing B2B company needs marketing pages, a searchable technical guide library for organic traffic, and an authenticated inquiry workflow without managing two separate systems.",
      architecture:
        "Next.js App Router serves static marketing and editorial pages from CDN edge caching while dedicated Route Handlers process OTP-verified inquiries backed by MongoDB or PostgreSQL and transactional email.",
      keyConsiderations: [
        "Pre-rendered HTML ensures search engines index every guide and service page immediately.",
        "Form submission endpoints use rate limiting, email verification, and strict input validation.",
        "Shared design tokens keep editorial pages visually consistent with product pages.",
      ],
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Docker",
    ],
    faqs: [
      {
        question: "Should my business website use Next.js or WordPress?",
        answer:
          "Choose Next.js when you need custom application logic, top-tier performance, strict security control, or deep API integrations. Choose WordPress when non-technical editors need a mature plugin-driven CMS out of the box.",
      },
      {
        question: "Will my website be optimized for mobile devices and SEO?",
        answer:
          "Yes. We build responsive layouts tested across mobile and desktop viewports, and configure canonical URLs, sitemaps, structured data, clean heading hierarchy, and optimized assets from day one.",
      },
      {
        question: "Who owns the source code after delivery?",
        answer:
          "Once final project payment is complete, all custom source code and project deliverables belong to your organization, hosted in your own Git repository and cloud accounts.",
      },
      {
        question: "Can you integrate our existing CRM, payment gateway, or ERP?",
        answer:
          "Yes. We routinely connect web applications with payment gateways, email providers, CRMs, analytics platforms, and custom internal REST APIs.",
      },
    ],
    relatedBlogSlugs: [
      "website-development-cost-in-india",
      "wordpress-vs-nextjs",
      "website-performance-optimization",
    ],
    relatedServiceSlugs: [
      "ui-ux-design",
      "custom-software",
      "maintenance-support",
    ],
  },
  {
    num: "02",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "iOS & Android",
    shortDesc:
      "Native and cross-platform mobile apps for iOS and Android, engineered for seamless performance and engaging UX.",
    iconKey: "smartphone",
    colorType: "orange",
    featured: true,
    heroTagline:
      "Reliable iOS and Android applications built with Flutter, React Native, and scalable cloud backends.",
    overview: [
      "Mobile applications succeed when they feel fast, handle flaky mobile connectivity gracefully, and integrate cleanly with your backend systems. A poorly architected app quickly accumulates crash reports, battery drain complaints, and stalled store reviews.",
      "DokTek builds cross-platform mobile applications using Flutter and React Native so startups and established businesses can ship to both iOS and Android from a unified codebase without sacrificing smooth animations or native device capabilities.",
      "We pair every mobile client with well-documented REST APIs, secure token-based authentication, push notification infrastructure, and store submission checklists for Google Play and the Apple App Store.",
    ],
    deliverables: [
      "Cross-platform iOS and Android application codebase (Flutter or React Native)",
      "Secure authentication flows (OTP, OAuth, JWT refresh token handling)",
      "Offline-aware state management, local caching, and graceful retry logic",
      "Push notifications, deep linking, and crash/error monitoring integration",
      "Backend API endpoints and admin dashboard for managing app content and users",
      "App Store and Google Play build packaging, privacy disclosures, and release support",
    ],
    process: [
      {
        step: "01",
        title: "Product Scope & Platform Choice",
        desc: "Evaluate whether Flutter, React Native, or native modules best fit your feature set, budget, and team.",
      },
      {
        step: "02",
        title: "Interactive Wireframes & Flows",
        desc: "Map onboarding, core screens, empty states, and edge cases tailored to thumb-friendly mobile navigation.",
      },
      {
        step: "03",
        title: "App & API Engineering",
        desc: "Implement mobile screens, local persistence, backend endpoints, and automated API contract checks.",
      },
      {
        step: "04",
        title: "Device Testing & Store Release",
        desc: "Test across screen sizes and OS versions, complete store policy checklists, and deploy to TestFlight/Play Console.",
      },
    ],
    useCases: [
      {
        title: "On-Demand & Booking Apps",
        desc: "Customer and provider apps for scheduling appointments, service requests, and live status updates.",
      },
      {
        title: "Mobile Commerce Companions",
        desc: "Dedicated shopping apps synced with your existing web storefront, inventory, and order system.",
      },
      {
        title: "Field Operations & Delivery Tools",
        desc: "Internal apps for staff to log visits, scan codes, capture proofs, and sync data when back online.",
      },
      {
        title: "Community & Learning Platforms",
        desc: "Content consumption apps with saved bookmarks, progress tracking, and targeted notifications.",
      },
    ],
    practicalExample: {
      title: "Field Service & Customer Booking Mobile Suite",
      scenario:
        "A regional service business needs customers to book time slots on mobile while technicians view assigned visits and update job status even in low-connectivity areas.",
      architecture:
        "A Flutter app connects to a Node.js + PostgreSQL backend with Firebase Cloud Messaging for status notifications and a local SQLite queue that syncs completed job updates once connectivity returns.",
      keyConsiderations: [
        "Idempotent API endpoints prevent duplicate bookings during network retries.",
        "Role-based access separates customer actions from technician workflows.",
        "Clear permission prompts and data deletion controls align with App Store and Play Store policies.",
      ],
    },
    technologies: [
      "Flutter",
      "React Native",
      "Node.js",
      "Firebase",
      "PostgreSQL",
      "MongoDB",
      "AWS",
    ],
    faqs: [
      {
        question: "Should I build with Flutter or React Native?",
        answer:
          "React Native is often ideal if your team already writes TypeScript/React and wants to share business logic with a Next.js web app. Flutter shines when you want highly consistent custom UI rendering across Android and iOS devices.",
      },
      {
        question: "Can one backend power both our website and mobile app?",
        answer:
          "Yes. Designing a shared REST API layer allows your website, iOS app, and Android app to read and write from the same source of truth with unified authentication and validation.",
      },
      {
        question: "Do you handle Google Play and Apple App Store submission?",
        answer:
          "We prepare production builds, configure signing keys, review store guideline checklists (including account deletion and data safety forms), and guide your team through publishing under your own developer accounts.",
      },
      {
        question: "How long does an MVP mobile app typically take?",
        answer:
          "A focused MVP with authentication, core workflows, and a clean backend typically takes 6 to 12 weeks depending on third-party integrations, offline requirements, and design complexity.",
      },
    ],
    relatedBlogSlugs: [
      "mobile-app-development-cost",
      "how-to-choose-the-right-technology-stack",
      "rest-api-development-guide",
    ],
    relatedServiceSlugs: [
      "api-integrations",
      "ui-ux-design",
      "saas-development",
    ],
  },
  {
    num: "03",
    slug: "custom-software",
    title: "Custom Software Development",
    category: "Bespoke Engineering",
    shortDesc:
      "Tailored software systems built to solve specific business challenges, streamline workflows, and scale effortlessly.",
    iconKey: "code",
    colorType: "blue",
    featured: true,
    heroTagline:
      "Purpose-built internal tools, operational platforms, and business software designed around your exact workflows.",
    overview: [
      "Off-the-shelf software works well until your operations outgrow rigid templates, per-seat licensing spikes, or critical workflows end up scattered across spreadsheets and chat threads.",
      "DokTek engineers custom software platforms tailored to how your business actually operates — from inventory and order management systems to client portals, reporting dashboards, and role-based approval workflows.",
      "We emphasize clean domain modeling, relational data integrity, audit trails, and modular APIs so the system remains easy to reason about as new departments and requirements come online.",
    ],
    deliverables: [
      "Domain-driven database schema with audit logs and role-based access control (RBAC)",
      "Custom web administration dashboards, search, filtering, and CSV/PDF reporting",
      "Automated background jobs for invoicing, notifications, and scheduled data syncs",
      "Integration adapters for accounting, ERP, messaging, or payment systems",
      "Containerized deployment configuration (Docker) and automated database backup routines",
      "Technical architecture documentation and onboarding handover for your team",
    ],
    process: [
      {
        step: "01",
        title: "Workflow Audit & Specification",
        desc: "Interview stakeholders to document bottlenecks, manual spreadsheet steps, compliance rules, and edge cases.",
      },
      {
        step: "02",
        title: "Data & Security Modeling",
        desc: "Design normalized schemas, permission matrices, and audit logging before writing application code.",
      },
      {
        step: "03",
        title: "Incremental Milestone Delivery",
        desc: "Ship working modules on a staging environment so operational staff can validate real scenarios early.",
      },
      {
        step: "04",
        title: "Data Migration & Rollout",
        desc: "Clean and import legacy records, train key users, and monitor production stability post-launch.",
      },
    ],
    useCases: [
      {
        title: "Operations & Inventory Management",
        desc: "Track stock levels, purchase orders, vendor dispatches, and multi-warehouse reconciliation.",
      },
      {
        title: "Custom CRM & Lead Pipelines",
        desc: "Manage industry-specific sales stages, quotations, follow-up reminders, and team attribution.",
      },
      {
        title: "Approval & Compliance Portals",
        desc: "Multi-step document reviews, timestamped approvals, and exportable audit histories.",
      },
      {
        title: "Reporting & Analytics Consoles",
        desc: "Consolidate data from multiple tools into a single executive dashboard with scheduled exports.",
      },
    ],
    practicalExample: {
      title: "Multi-Branch Order & Dispatch Management System",
      scenario:
        "A distribution company coordinates orders across four regional warehouses using manual spreadsheets, causing stock mismatches and delayed invoicing.",
      architecture:
        "A TypeScript + Next.js web interface backed by Node.js/PostgreSQL enforces transactional stock reservations, generates dispatch manifests, and exposes role-scoped views for branch managers and accounts.",
      keyConsiderations: [
        "Database transactions prevent two staff members from allocating the same inventory unit.",
        "Immutable activity logs record who modified pricing, quantities, or approval statuses.",
        "Automated daily backups protect business-critical operational records.",
      ],
    },
    technologies: [
      "Node.js",
      "Python",
      "Laravel",
      "Java",
      "Next.js",
      "PostgreSQL",
      "MySQL",
      "Docker",
    ],
    faqs: [
      {
        question: "When does custom software make more sense than buying SaaS tools?",
        answer:
          "Custom software becomes cost-effective when off-the-shelf tools force expensive manual workarounds, cannot integrate cleanly with each other, or charge steep per-user fees for features your workflow depends on.",
      },
      {
        question: "Can you migrate our existing data from spreadsheets or legacy databases?",
        answer:
          "Yes. We write repeatable migration scripts that validate, deduplicate, and transform existing CSV or database records, and verify row counts on staging before production cutover.",
      },
      {
        question: "How do you keep sensitive business data secure?",
        answer:
          "We implement least-privilege RBAC, parameterized database queries, encrypted connections (TLS), hashed credentials, environment-isolated secrets, and server-side validation on every endpoint.",
      },
      {
        question: "Can the software start small and expand in phases?",
        answer:
          "Yes. Most successful custom systems launch with one high-impact workflow first, prove adoption with staff, and then expand into adjacent modules based on real usage.",
      },
    ],
    relatedBlogSlugs: [
      "mongodb-vs-postgresql",
      "website-security-best-practices",
      "how-to-choose-the-right-technology-stack",
    ],
    relatedServiceSlugs: [
      "saas-development",
      "api-integrations",
      "business-automation",
    ],
  },
  {
    num: "04",
    slug: "ecommerce",
    title: "E-Commerce Development",
    category: "Online Retail",
    shortDesc:
      "Scalable and secure online stores designed to boost conversions, handle heavy traffic, and provide frictionless checkout.",
    iconKey: "cart",
    colorType: "orange",
    featured: true,
    heroTagline:
      "Fast, secure online storefronts with reliable checkout flows, payment gateway integrations, and clean catalog architecture.",
    overview: [
      "In e-commerce, friction costs sales directly. Slow product pages, confusing variant selectors, unreliable payment callbacks, or broken mobile layouts cause shoppers to abandon carts before paying.",
      "DokTek builds both platform-powered stores (Shopify, WooCommerce) and fully custom headless e-commerce platforms (Next.js + Node.js) depending on your catalog structure, custom pricing rules, and order volume.",
      "We focus heavily on checkout reliability, webhook idempotency for payment gateways, structured product schema for search visibility, and practical admin tools so your team can update products and fulfill orders without developer intervention.",
    ],
    deliverables: [
      "Mobile-optimized storefront with fast category filtering, search, and product detail views",
      "Cart, coupon, shipping calculation, and tax/GST-ready checkout implementation",
      "Payment gateway integration (Razorpay, Stripe, UPI, cards) with verified webhook handling",
      "Order management, invoice generation, and transactional email/SMS status notifications",
      "Product structured data (Schema.org), clean URLs, and image optimization for organic discovery",
      "Admin catalog management, inventory alerts, and shipping provider integration",
    ],
    process: [
      {
        step: "01",
        title: "Catalog & Platform Strategy",
        desc: "Map SKU variants, shipping rules, payment methods, and decide between Shopify, WooCommerce, or custom build.",
      },
      {
        step: "02",
        title: "Storefront UX & Checkout Flow",
        desc: "Design clean product discovery, clear pricing/delivery expectations, and low-friction mobile checkout.",
      },
      {
        step: "03",
        title: "Payments, Webhooks & Admin Build",
        desc: "Integrate payment gateways with server-side signature verification and automated order state transitions.",
      },
      {
        step: "04",
        title: "End-to-End Transaction QA",
        desc: "Test successful payments, failed/cancelled attempts, refund workflows, and peak-load page performance.",
      },
    ],
    useCases: [
      {
        title: "D2C & Gifting Storefronts",
        desc: "Brand-focused online shops with custom product options, gift notes, and regional delivery rules.",
      },
      {
        title: "B2B Wholesale Portals",
        desc: "Tiered bulk pricing, minimum order quantities, GST invoicing, and repeat-order dashboards.",
      },
      {
        title: "Multi-Category Retail Catalogs",
        desc: "Faceted search, attribute filters, and high-speed pagination across thousands of SKUs.",
      },
      {
        title: "Subscription & Repeat-Order Commerce",
        desc: "Recurring deliveries, customer self-service portals, and automated billing retries.",
      },
    ],
    practicalExample: {
      title: "Custom Gifting & Personalized Products Storefront",
      scenario:
        "A gifting retailer needs shoppers to select packaging styles, upload custom text notes per item, check delivery pincode availability, and pay via UPI or cards.",
      architecture:
        "A Next.js storefront renders fast category and product pages with structured metadata, while a Node.js order service validates cart totals server-side, verifies Razorpay/Stripe webhooks, and sends automated order confirmations.",
      keyConsiderations: [
        "Prices and totals are always recalculated server-side before creating payment intents.",
        "Webhook signature verification guarantees orders only mark as paid after confirmed gateway events.",
        "Responsive image sizing keeps product galleries fast on 4G mobile connections.",
      ],
    },
    technologies: [
      "Next.js",
      "Shopify",
      "WooCommerce",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
    ],
    faqs: [
      {
        question: "Should I use Shopify or build a custom e-commerce website?",
        answer:
          "Shopify is usually faster to launch for standard D2C retail catalogs with standard checkout flows. A custom build becomes valuable when you need complex custom pricing, personalized configurators, multi-vendor logic, or zero platform transaction markups.",
      },
      {
        question: "Which payment gateways can you integrate?",
        answer:
          "We integrate Indian and global gateways including Razorpay, Stripe, Cashfree, and PayPal, always implementing server-side verification and webhook reconciliation.",
      },
      {
        question: "Can we manage products and orders ourselves after launch?",
        answer:
          "Yes. Whether we build on Shopify, WooCommerce, or a custom admin dashboard, your team gets straightforward tools to add products, adjust inventory, and update order statuses.",
      },
      {
        question: "How do you prevent double-charging or missed orders on flaky networks?",
        answer:
          "We use idempotency keys, server-side webhook reconciliation, and pending-payment recovery states so orders stay accurate even if a user closes their browser immediately after paying.",
      },
    ],
    relatedBlogSlugs: [
      "shopify-vs-custom-ecommerce",
      "website-security-best-practices",
      "website-performance-optimization",
    ],
    relatedServiceSlugs: [
      "shopify-development",
      "web-development",
      "api-integrations",
    ],
  },
  {
    num: "05",
    slug: "wordpress-development",
    title: "WordPress Development",
    category: "CMS & Publishing",
    shortDesc:
      "Custom WordPress themes, plugins, and headless CMS implementations optimized for speed, SEO, and easy content management.",
    iconKey: "filecode",
    colorType: "blue",
    featured: true,
    heroTagline:
      "Clean, lightweight WordPress builds and headless CMS setups engineered without bloated page builders.",
    overview: [
      "WordPress remains one of the most practical content management systems when editorial teams need to publish articles, manage landing pages, and update media every day. However, typical template-heavy builds often suffer from plugin bloat, slow load times, and security vulnerabilities.",
      "DokTek builds custom WordPress themes, lightweight Gutenberg block systems, WooCommerce stores, and headless WordPress + Next.js architectures that preserve editorial simplicity while maintaining strict performance and security hygiene.",
      "We minimize third-party plugin dependencies, configure caching and image optimization properly, and harden admin access so your site stays fast and reliable over years of publishing.",
    ],
    deliverables: [
      "Custom lightweight WordPress theme or Gutenberg block library matching your brand",
      "Clean custom post types and taxonomies tailored to your editorial or business structure",
      "Performance optimization (asset minimization, page caching, WebP images, database cleanup)",
      "Security hardening (least-privilege roles, login protection, disabled file editing, backup schedules)",
      "SEO setup with clean permalinks, XML sitemaps, and Schema markup",
      "Optional Headless WordPress REST/GraphQL setup paired with a Next.js frontend",
    ],
    process: [
      {
        step: "01",
        title: "Content & Taxonomy Modeling",
        desc: "Define post types, categories, author profiles, and custom fields so editors work efficiently.",
      },
      {
        step: "02",
        title: "Lean Theme & Block Build",
        desc: "Develop reusable blocks and templates without heavy multipurpose themes or redundant plugins.",
      },
      {
        step: "03",
        title: "Speed & Security Hardening",
        desc: "Configure caching, CDN headers, automated backups, and strict permission boundaries.",
      },
      {
        step: "04",
        title: "Editor Training & Handover",
        desc: "Walk your content team through publishing workflows, SEO checklists, and safe plugin updates.",
      },
    ],
    useCases: [
      {
        title: "News, Media & Editorial Sites",
        desc: "Multi-author publishing portals with structured categories, editorial review states, and fast mobile pages.",
      },
      {
        title: "Content-Driven Marketing Sites",
        desc: "Service websites where marketing teams frequently launch campaign pages and articles.",
      },
      {
        title: "WooCommerce Catalog Stores",
        desc: "Small-to-midsize stores combining strong blogging/SEO with integrated checkout.",
      },
      {
        title: "Headless CMS for Next.js",
        desc: "Familiar WordPress editorial backend feeding a high-speed statically generated Next.js frontend.",
      },
    ],
    practicalExample: {
      title: "High-Speed Regional Publishing & Editorial Portal",
      scenario:
        "A digital news team publishes daily articles with photos and categories, but their existing template theme loads slowly on budget Android smartphones.",
      architecture:
        "A custom block-based WordPress theme eliminates heavy page-builder scripts, pairs with server-level page caching and responsive WebP thumbnails, and structures author and article metadata cleanly.",
      keyConsiderations: [
        "Keeping active plugins lean prevents PHP memory bottlenecks and security regressions.",
        "Clear category hierarchies and author pages improve both reader navigation and crawlability.",
        "Automated off-site backups ensure editorial archives can be restored quickly.",
      ],
    },
    technologies: [
      "WordPress",
      "PHP",
      "MySQL",
      "WooCommerce",
      "Next.js",
      "Google Cloud",
    ],
    faqs: [
      {
        question: "Why is my current WordPress website slow?",
        answer:
          "Most slow WordPress sites suffer from heavy multipurpose themes, dozens of overlapping plugins, unoptimized images, and missing server-level caching. Rebuilding with a lean theme and clean asset pipeline resolves most bottlenecks.",
      },
      {
        question: "Is WordPress secure for a business website?",
        answer:
          "Yes, when properly maintained. Security issues almost always come from outdated plugins, weak admin passwords, or nulled themes. We enforce minimal vetted plugins, regular updates, and automated backups.",
      },
      {
        question: "Can we use WordPress as a headless CMS with Next.js?",
        answer:
          "Yes. Your writers keep using the familiar WordPress editor while Next.js fetches content via REST or GraphQL to serve fast static/ISR pages to visitors.",
      },
      {
        question: "Do you offer ongoing WordPress maintenance?",
        answer:
          "Yes. Our Maintenance & Support service handles core/plugin updates on staging first, uptime monitoring, security scans, and verified backups.",
      },
    ],
    relatedBlogSlugs: [
      "wordpress-vs-nextjs",
      "website-maintenance-checklist",
      "website-performance-optimization",
    ],
    relatedServiceSlugs: [
      "web-development",
      "ecommerce",
      "maintenance-support",
    ],
  },
  {
    num: "06",
    slug: "shopify-development",
    title: "Shopify Development",
    category: "Shopify Commerce",
    shortDesc:
      "Bespoke Shopify store design, custom app integrations, theme customization, and optimization for maximum store revenue.",
    iconKey: "bag",
    colorType: "orange",
    featured: true,
    heroTagline:
      "Custom Shopify Online Store 2.0 themes, clean app integrations, and speed-tuned retail storefronts.",
    overview: [
      "Shopify removes infrastructure headaches for growing e-commerce brands, but default themes and stacks of third-party apps quickly make storefronts look generic and feel sluggish on mobile.",
      "DokTek builds custom Shopify Online Store 2.0 sections, tailors Liquid themes to your brand identity, integrates regional shipping and payment apps, and develops custom middleware when your inventory or ERP needs direct syncing.",
      "Our goal is a store your merchandising team can edit effortlessly using native theme sections while keeping JavaScript weight low and product discovery clear.",
    ],
    deliverables: [
      "Custom Shopify Online Store 2.0 theme architecture with modular drag-and-drop sections",
      "Product page enhancements (variant swatches, size guides, metafield-driven specs, bundles)",
      "App audit and cleanup to eliminate script bloat hurting mobile conversion",
      "Shipping, fulfillment, GST invoice, and payment app configuration",
      "Custom private/middleware integrations with external ERPs, warehouses, or CRMs",
      "Technical SEO optimization for collections, canonical product URLs, and structured data",
    ],
    process: [
      {
        step: "01",
        title: "Store & Merchandising Audit",
        desc: "Review catalog hierarchy, collection filters, metafields, and third-party app requirements.",
      },
      {
        step: "02",
        title: "Theme & Section Engineering",
        desc: "Develop clean Liquid, CSS, and lightweight JS sections aligned with your brand design system.",
      },
      {
        step: "03",
        title: "Integrations & Checkout Setup",
        desc: "Configure payments, shipping zones, notifications, analytics events, and external syncs.",
      },
      {
        step: "04",
        title: "Speed Audit & Launch",
        desc: "Validate mobile checkout, theme editor usability, and Core Web Vitals before switching live.",
      },
    ],
    useCases: [
      {
        title: "Brand Launch & Store Setup",
        desc: "Going from product catalog to a polished, launch-ready Shopify storefront.",
      },
      {
        title: "Theme Redesign & Speed Rescue",
        desc: "Replacing cluttered themes and redundant apps with clean native Shopify 2.0 sections.",
      },
      {
        title: "Custom Metafield Product Pages",
        desc: "Structured technical specs, care instructions, and dynamic delivery notices per SKU.",
      },
      {
        title: "Platform Migration to Shopify",
        desc: "Migrating products, customers, and URL redirects safely from WooCommerce or legacy carts.",
      },
    ],
    practicalExample: {
      title: "App-Light D2C Shopify 2.0 Storefront Rebuild",
      scenario:
        "An apparel and lifestyle store relies on eight overlapping storefront apps for tabs, size charts, and sticky bars, slowing down mobile product pages.",
      architecture:
        "Replacing third-party script widgets with native Shopify metafields and modular Liquid theme sections cuts external script overhead while keeping every block editable in Shopify Admin.",
      keyConsiderations: [
        "Native Shopify metafields reduce recurring app subscription costs and script latency.",
        "301 URL redirects preserve search rankings during catalog restructuring or migrations.",
        "Collection filtering relies on Shopify Search & Discovery for fast server-backed queries.",
      ],
    },
    technologies: ["Shopify", "React", "Node.js", "Next.js", "AWS"],
    faqs: [
      {
        question: "Can you customize an existing Shopify theme instead of starting from scratch?",
        answer:
          "Yes. If your current theme is built on Online Store 2.0 and has a clean base, we can extend it with custom sections, metafields, and speed optimizations rather than rebuilding unnecessarily.",
      },
      {
        question: "Will our non-technical team still be able to edit banners and pages?",
        answer:
          "Yes. Everything we build uses Shopify's native Theme Customizer schema settings and metafields so your team can update text, images, and collections without touching code.",
      },
      {
        question: "Can you connect Shopify to our warehouse or ERP?",
        answer:
          "Yes. We build custom Node.js middleware using Shopify Admin APIs and webhooks to synchronize stock levels, orders, and fulfillment tracking.",
      },
      {
        question: "How do you protect SEO when migrating to Shopify?",
        answer:
          "We audit every existing indexed URL, map 301 redirects for any path changes (such as Shopify's /products/ and /collections/ conventions), and preserve metadata and structured data.",
      },
    ],
    relatedBlogSlugs: [
      "shopify-vs-custom-ecommerce",
      "website-performance-optimization",
      "website-development-cost-in-india",
    ],
    relatedServiceSlugs: [
      "ecommerce",
      "ui-ux-design",
      "api-integrations",
    ],
  },
  {
    num: "07",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "Product Design",
    shortDesc:
      "User-centric interface design, interactive prototypes, and complete design systems that turn visitors into loyal customers.",
    iconKey: "palette",
    colorType: "blue",
    featured: false,
    heroTagline:
      "Research-backed wireframes, accessible interface design, and reusable component systems ready for engineering handover.",
    overview: [
      "Good interface design is not decoration — it is clarity. When users immediately understand where they are, what a product does, and what action to take next, both conversion rates and support efficiency improve.",
      "DokTek designs responsive web and mobile interfaces grounded in real user workflows. We start from information architecture and low-fidelity user flows before investing in high-fidelity visual polish and interactive prototypes.",
      "Because our designers work directly alongside frontend engineers, every design system ships with practical spacing scales, typography tokens, responsive breakpoints, and accessible color contrast.",
    ],
    deliverables: [
      "User journey mapping, sitemap architecture, and low-fidelity wireframes",
      "High-fidelity responsive UI screens for desktop, tablet, and mobile viewports",
      "Clickable interactive prototypes for stakeholder validation before engineering",
      "Reusable design system tokens (color roles, typography, buttons, forms, states)",
      "Accessibility review covering contrast ratios, focus states, and readable hierarchy",
      "Developer-ready specs covering empty states, loading skeletons, and error feedback",
    ],
    process: [
      {
        step: "01",
        title: "UX Audit & User Flows",
        desc: "Clarify target personas, core tasks, navigation structure, and friction points in existing flows.",
      },
      {
        step: "02",
        title: "Wireframing & Hierarchy",
        desc: "Validate layout structure and content priority quickly before visual styling begins.",
      },
      {
        step: "03",
        title: "Visual Design & Prototyping",
        desc: "Apply brand identity, responsive grids, micro-states, and interactive prototypes.",
      },
      {
        step: "04",
        title: "Design System Handover",
        desc: "Document component states and collaborate with frontend engineers through implementation QA.",
      },
    ],
    useCases: [
      {
        title: "New SaaS & App Interfaces",
        desc: "Designing clear onboarding, navigation, dashboards, and complex forms for new products.",
      },
      {
        title: "Website UX Refresh",
        desc: "Improving readability, mobile usability, and conversion paths on existing websites.",
      },
      {
        title: "Design System Standardization",
        desc: "Unifying inconsistent screens across web apps and marketing pages into one token system.",
      },
      {
        title: "Checkout & Form Optimization",
        desc: "Reducing form abandonment through progressive disclosure, clear validation, and mobile ergonomics.",
      },
    ],
    practicalExample: {
      title: "Multi-Step SaaS Onboarding & Dashboard Redesign",
      scenario:
        "New users sign up for a B2B web platform but struggle to configure their initial workspace because settings are spread across ungrouped menus.",
      architecture:
        "Restructuring navigation into task-oriented sections, adding a clear setup checklist with helpful empty states, and standardizing form validation patterns makes first-time setup self-explanatory.",
      keyConsiderations: [
        "Designing empty, loading, and error states upfront prevents ad-hoc UI inconsistencies during coding.",
        "Sufficient contrast and clear focus rings improve usability for every visitor, not only screen-reader users.",
        "Mobile-first spacing ensures touch targets remain comfortable on smaller screens.",
      ],
    },
    technologies: ["React", "Next.js", "Flutter", "React Native", "Webflow"],
    faqs: [
      {
        question: "Can we hire DokTek for UI/UX design before committing to full development?",
        answer:
          "Yes. Starting with a standalone discovery and interactive prototype phase lets you validate product flows with stakeholders or early customers before funding engineering.",
      },
      {
        question: "Do you redesign existing websites without changing our brand identity?",
        answer:
          "Yes. We regularly preserve established brand colors, logos, and tone while upgrading layout clarity, responsiveness, navigation structure, and accessibility.",
      },
      {
        question: "How do you ensure designs translate accurately into code?",
        answer:
          "We design with real CSS layout constraints (Flexbox/Grid, fluid type scales, design tokens) and review built components side-by-side with our frontend engineers.",
      },
      {
        question: "Do your designs cover mobile and tablet screens?",
        answer:
          "Yes. Every page and interactive component is designed for responsive behavior across desktop, tablet, and smartphone viewports.",
      },
    ],
    relatedBlogSlugs: [
      "website-performance-optimization",
      "how-to-build-your-first-saas-product",
      "website-development-cost-in-india",
    ],
    relatedServiceSlugs: [
      "web-development",
      "mobile-app-development",
      "saas-development",
    ],
  },
  {
    num: "08",
    slug: "ai-automation",
    title: "AI & Chatbot Development",
    category: "AI & Intelligent Systems",
    shortDesc:
      "Intelligent conversational agents, LLM integrations, predictive models, and smart automated customer support tools.",
    iconKey: "bot",
    colorType: "orange",
    featured: false,
    heroTagline:
      "Grounded AI assistants, document retrieval (RAG), and workflow automation built with practical guardrails and cost controls.",
    overview: [
      "AI features create real business value when they solve specific, repeatable bottlenecks — answering routine support queries from verified documentation, summarizing long customer tickets, extracting structured fields from documents, or routing leads accurately.",
      "DokTek builds production AI integrations using OpenAI and modern LLM APIs with retrieval-augmented generation (RAG), strict prompt guardrails, human-handoff paths, and usage/token rate limits so costs remain predictable.",
      "We avoid fragile demo-only prototypes. Every AI feature is designed with evaluation test cases, fallback responses when confidence is low, and clear privacy boundaries around customer data.",
    ],
    deliverables: [
      "Knowledge-grounded AI chat assistants (RAG over your verified docs, FAQs, or catalogs)",
      "Structured data extraction and classification pipelines for forms, emails, and PDFs",
      "Human escalation handoff workflows so edge cases always reach your support team",
      "Prompt versioning, latency optimization, streaming UI responses, and token budget limits",
      "Audit logging and safety guardrails to reduce hallucinations and block prompt injection",
      "API integration into your existing Next.js, Node.js, WordPress, or CRM stack",
    ],
    process: [
      {
        step: "01",
        title: "Use-Case & ROI Qualification",
        desc: "Identify workflows where AI genuinely reduces manual effort versus where deterministic code is simpler and cheaper.",
      },
      {
        step: "02",
        title: "Knowledge Grounding & Evaluation",
        desc: "Prepare clean source documents, chunking strategy, and a test set of real user questions before UI build.",
      },
      {
        step: "03",
        title: "Guardrailed Integration",
        desc: "Implement backend API orchestration, streaming responses, rate limits, and clean fallback behavior.",
      },
      {
        step: "04",
        title: "Monitoring & Iteration",
        desc: "Review anonymized unanswered queries, refine knowledge sources, and track per-request API cost.",
      },
    ],
    useCases: [
      {
        title: "Documentation & Support Assistants",
        desc: "Answer customer questions using only your approved help docs with source links and human escalation.",
      },
      {
        title: "Lead Qualification & Intake",
        desc: "Collect structured project requirements conversationally and route qualified summaries to your CRM.",
      },
      {
        title: "Internal Knowledge Search",
        desc: "Help employees query SOPs, onboarding policies, or technical manuals in natural language.",
      },
      {
        title: "Document & Ticket Triage",
        desc: "Automatically tag incoming inquiries, extract invoice metadata, and draft first-pass responses for review.",
      },
    ],
    practicalExample: {
      title: "Grounded Support & Inquiry Triage Assistant",
      scenario:
        "A software and services business receives repetitive pre-sales questions about pricing scope, timelines, and technical capabilities outside office hours.",
      architecture:
        "A Node.js orchestration endpoint embeds approved service and FAQ pages in a vector index, retrieves only relevant chunks per question, streams grounded answers via OpenAI APIs, and hands off complex requests directly to the verified inquiry form.",
      keyConsiderations: [
        "Grounding responses strictly on approved content prevents fabricated commitments or wrong pricing.",
        "Rate limiting and input length caps protect against API bill spikes.",
        "Clear labeling informs visitors when they are interacting with an automated assistant.",
      ],
    },
    technologies: ["OpenAI", "Python", "Node.js", "Next.js", "PostgreSQL", "AWS"],
    faqs: [
      {
        question: "How do you prevent AI chatbots from making up incorrect answers?",
        answer:
          "We use Retrieval-Augmented Generation (RAG) scoped strictly to your verified knowledge base, instruct the model to cite sources or decline when information is missing, and provide one-click handoff to human support.",
      },
      {
        question: "Can AI be added to our existing website without rebuilding it?",
        answer:
          "Yes. AI assistants and backend automation pipelines can be embedded via lightweight widgets or backend webhooks connected to your current website or CRM.",
      },
      {
        question: "How are ongoing AI API costs managed?",
        answer:
          "We choose right-sized models per task, cache frequent queries where appropriate, enforce per-user rate limits, and configure billing alerts on your API account.",
      },
      {
        question: "Does our private company data get used to train public models?",
        answer:
          "When using commercial API tiers (such as OpenAI API or cloud-hosted models), API request data is excluded from model training by default under provider API terms. We also sanitize sensitive PII before external calls whenever possible.",
      },
    ],
    relatedBlogSlugs: [
      "ai-automation-for-small-businesses",
      "rest-api-development-guide",
      "website-security-best-practices",
    ],
    relatedServiceSlugs: [
      "business-automation",
      "api-integrations",
      "custom-software",
    ],
  },
  {
    num: "09",
    slug: "api-integrations",
    title: "API & Third-Party Integrations",
    category: "Backend & Integrations",
    shortDesc:
      "Secure REST/GraphQL API development and seamless integration with payment gateways, CRMs, ERPs, and cloud tools.",
    iconKey: "webhook",
    colorType: "blue",
    featured: false,
    heroTagline:
      "Reliable APIs, webhook receivers, and cross-platform data bridges built for resilience, security, and observability.",
    overview: [
      "Modern businesses rarely run on a single tool. Payments live in Stripe or Razorpay, leads live in a CRM, transactional emails run through SMTP or cloud mail APIs, and fulfillment lives in an inventory platform. When these systems don't talk reliably, teams waste hours re-keying data.",
      "DokTek designs clean REST and GraphQL APIs along with resilient middleware integrations that handle retries, signature verification, schema validation, and rate limits gracefully.",
      "Every API we build is documented clearly with predictable status codes, versioned routes, and structured error payloads so frontend apps, mobile clients, and external partners integrate smoothly.",
    ],
    deliverables: [
      "Well-structured REST/GraphQL API endpoints with input schema validation",
      "Payment, email, SMS, CRM, ERP, and shipping provider integrations",
      "Verified webhook consumers with idempotency keys and dead-letter retry queues",
      "Authentication and authorization (JWT, OAuth 2.0, API keys, scoped permissions)",
      "Rate limiting, request logging, and health-check monitoring endpoints",
      "OpenAPI / Postman documentation for internal and partner engineering teams",
    ],
    process: [
      {
        step: "01",
        title: "Contract & Data Mapping",
        desc: "Document source/target schemas, authentication methods, rate limits, and error handling expectations.",
      },
      {
        step: "02",
        title: "Core API & Middleware Build",
        desc: "Implement typed request validation, secure credential handling, and clean service adapters.",
      },
      {
        step: "03",
        title: "Resilience & Failure Testing",
        desc: "Simulate timeouts, duplicate webhooks, and malformed payloads to confirm graceful recovery.",
      },
      {
        step: "04",
        title: "Documentation & Monitoring",
        desc: "Deliver API docs, alert hooks for failed syncs, and deployment instructions.",
      },
    ],
    useCases: [
      {
        title: "Payment & Billing Reconciliation",
        desc: "Sync checkout payments, subscription renewals, and refunds cleanly with your database.",
      },
      {
        title: "CRM & Marketing Lead Sync",
        desc: "Route verified website inquiries directly into CRM pipelines with automated notifications.",
      },
      {
        title: "Unified Backend for Web & Mobile",
        desc: "Expose one clean API layer serving Next.js web portals, iOS apps, and Android apps.",
      },
      {
        title: "Legacy System Modernization",
        desc: "Wrap older databases or ERP tools behind a clean, authenticated modern REST interface.",
      },
    ],
    practicalExample: {
      title: "Verified Inquiry & Transactional Notification Pipeline",
      scenario:
        "A business website receives spam inquiries and needs OTP email verification, persistent MongoDB logging, rate limiting, and instant team notifications.",
      architecture:
        "Dedicated REST endpoints enforce 24-hour per-email rate limits, issue time-bound 6-digit OTPs stored with expiry timestamps, verify signed tokens prior to persistence, and trigger dual client/admin emails.",
      keyConsiderations: [
        "Separating validation, persistence, and mail delivery makes failures easy to diagnose.",
        "Strict CORS rules and rate limits protect public API endpoints from abuse.",
        "Health-check endpoints simplify uptime monitoring across deployments.",
      ],
    },
    technologies: [
      "Node.js",
      "Python",
      "Laravel",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Docker",
    ],
    faqs: [
      {
        question: "Should we build a REST API or GraphQL?",
        answer:
          "REST is simpler to cache, debug, and integrate for most web, mobile, and third-party webhook workloads. GraphQL shines when multiple clients need flexible nested queries across a deeply interconnected data graph.",
      },
      {
        question: "How do you handle third-party API downtime or rate limits?",
        answer:
          "We design background retry queues with exponential backoff, circuit-breaking timeouts, and failure alerts so temporary third-party outages do not lose customer transactions.",
      },
      {
        question: "Can you integrate with APIs that have limited documentation?",
        answer:
          "Yes. We inspect sandbox responses, build typed adapter layers that isolate quirks from the rest of your codebase, and document the integration cleanly for future maintenance.",
      },
      {
        question: "How are API keys and secrets stored?",
        answer:
          "Secrets are never committed to source control. They are injected via environment variables or cloud secret managers with separate credentials for staging and production.",
      },
    ],
    relatedBlogSlugs: [
      "rest-api-development-guide",
      "website-security-best-practices",
      "mongodb-vs-postgresql",
    ],
    relatedServiceSlugs: [
      "custom-software",
      "business-automation",
      "web-development",
    ],
  },
  {
    num: "10",
    slug: "business-automation",
    title: "Automation & Business Solutions",
    category: "Operations & Workflows",
    shortDesc:
      "Workflow automation, data pipelines, and internal tools that eliminate repetitive tasks and increase operational efficiency.",
    iconKey: "cpu",
    colorType: "orange",
    featured: false,
    heroTagline:
      "Practical workflow automation that connects your existing tools, eliminates copy-paste bottlenecks, and reduces manual errors.",
    overview: [
      "Growing teams often lose hours every week to repetitive operational chores: copying leads from emails into spreadsheets, manually generating invoices, chasing status updates, or reconciling daily reports across platforms.",
      "DokTek designs reliable business automation workflows using custom Node.js and Python services, scheduled jobs, webhook triggers, and internal web utilities tailored to your processes.",
      "Rather than adding fragile patchwork scripts, we build observable automations with clear error alerts, dry-run testing, and audit logs so your team trusts the output every day.",
    ],
    deliverables: [
      "Process bottleneck audit identifying high-value automation candidates",
      "Event-driven webhook workflows and scheduled cron pipelines",
      "Automated PDF invoice, report, and email/WhatsApp/Slack notification triggers",
      "Data sync scripts between forms, databases, spreadsheets, and accounting/CRM tools",
      "Error alerting and retry handling when external services fail",
      "Simple admin controls to pause, re-run, or inspect automation logs",
    ],
    process: [
      {
        step: "01",
        title: "Process Mapping",
        desc: "Measure how repetitive tasks happen today, what triggers them, and which exceptions require human review.",
      },
      {
        step: "02",
        title: "Workflow Architecture",
        desc: "Design deterministic rules first and layer AI classification only where unstructured text requires it.",
      },
      {
        step: "03",
        title: "Pipeline Build & Dry Runs",
        desc: "Run automations in shadow/staging mode against real historical samples to verify accuracy.",
      },
      {
        step: "04",
        title: "Deployment & Alerting",
        desc: "Launch with logging, failure notifications, and documentation for your operations team.",
      },
    ],
    useCases: [
      {
        title: "Lead Intake & Follow-Up Routing",
        desc: "Validate new website inquiries, assign them by service category, and log them automatically.",
      },
      {
        title: "Scheduled Financial & Ops Reporting",
        desc: "Compile daily or weekly summaries from databases and deliver clean reports to leadership.",
      },
      {
        title: "Client Onboarding Checklists",
        desc: "Trigger welcome packets, portal accounts, and folder creation when a new client signs.",
      },
      {
        title: "Document Parsing & Data Entry",
        desc: "Extract fields from incoming forms or PDFs and push verified records into internal systems.",
      },
    ],
    practicalExample: {
      title: "Automated Client Onboarding & Milestone Tracker",
      scenario:
        "Every new client engagement requires manual creation of project records, welcome emails, document collection reminders, and weekly status digests.",
      architecture:
        "A lightweight Node.js service triggered on contract confirmation creates project records in PostgreSQL, dispatches structured onboarding emails via Nodemailer, and runs a weekly digest job summarizing open milestones.",
      keyConsiderations: [
        "Keeping a human approval step on sensitive external communications prevents accidental sends.",
        "Idempotent job design ensures a retried task never sends duplicate emails or invoices.",
        "Clear execution logs let managers verify every automated action in seconds.",
      ],
    },
    technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "OpenAI", "Docker"],
    faqs: [
      {
        question: "Do we need custom code for automation, or can we use no-code tools?",
        answer:
          "Simple two-step workflows can work fine in no-code tools, but custom Node.js or Python pipelines offer better reliability, version control, complex branching, and dramatically lower cost at higher task volumes.",
      },
      {
        question: "What happens if an automated workflow encounters bad data?",
        answer:
          "We validate payloads upfront, isolate failing records without halting the rest of the batch, and send an immediate alert with the exact error reason so your team can resolve it cleanly.",
      },
      {
        question: "Can automation work with our existing Google Workspace or Microsoft 365 tools?",
        answer:
          "Yes. We connect securely via official OAuth APIs to email, spreadsheets, calendars, and document storage.",
      },
      {
        question: "How do we choose which workflow to automate first?",
        answer:
          "Start with tasks that happen frequently, follow clear rules, involve multiple copy-paste steps, and cause costly mistakes when skipped.",
      },
    ],
    relatedBlogSlugs: [
      "ai-automation-for-small-businesses",
      "rest-api-development-guide",
      "website-maintenance-checklist",
    ],
    relatedServiceSlugs: [
      "ai-automation",
      "api-integrations",
      "custom-software",
    ],
  },
  {
    num: "11",
    slug: "saas-development",
    title: "SaaS Product Development",
    category: "SaaS Engineering",
    shortDesc:
      "End-to-end multi-tenant SaaS engineering from MVP discovery and subscription billing to scalable cloud deployment.",
    iconKey: "layers",
    colorType: "blue",
    featured: false,
    heroTagline:
      "Multi-tenant SaaS architecture built from MVP through subscription billing, tenant isolation, and cloud scale.",
    overview: [
      "Building a SaaS product requires balancing two competing pressures: shipping a focused MVP quickly enough to validate demand with paying customers, while establishing sound multi-tenant architecture so early shortcuts don't force a complete rewrite six months later.",
      "DokTek partners with founders and product teams from initial scope definition through production launch — building tenant-aware data layers, role-based team permissions, subscription billing integrations, and fast web dashboards.",
      "We help you trim non-essential scope from Version 1 while getting the non-negotiables right: authentication, tenant data isolation, billing webhook sync, observability, and deployment automation.",
    ],
    deliverables: [
      "Multi-tenant data architecture with strict tenant isolation and RBAC team roles",
      "Authentication, workspace invitations, password resets, and session security",
      "Subscription billing, plan limits, trials, and webhook-driven entitlement sync (Stripe/Razorpay)",
      "Responsive SaaS web dashboard, onboarding checklist, and account settings",
      "Production cloud infrastructure setup (Docker, managed PostgreSQL/MongoDB, CI/CD)",
      "Technical documentation, environment separation (staging/prod), and post-launch support",
    ],
    process: [
      {
        step: "01",
        title: "MVP Scope & Monetization Model",
        desc: "Prioritize core features that solve the primary user pain point and map pricing tiers/entitlements.",
      },
      {
        step: "02",
        title: "Multi-Tenant Architecture",
        desc: "Define workspace/organization models, permission boundaries, and billing state machines.",
      },
      {
        step: "03",
        title: "Iterative Product Sprints",
        desc: "Build core workflows, billing integration, and onboarding with regular demos on staging.",
      },
      {
        step: "04",
        title: "Beta Launch & Scaling Readiness",
        desc: "Onboard early customers, configure monitoring and backups, and refine based on real feedback.",
      },
    ],
    useCases: [
      {
        title: "B2B Workflow & Operations SaaS",
        desc: "Team workspaces with shared projects, permissions, client portals, and usage-based tiers.",
      },
      {
        title: "Vertical Industry Platforms",
        desc: "Specialized SaaS products tailored to healthcare clinics, institutes, agencies, or retail chains.",
      },
      {
        title: "Analytics & Reporting Products",
        desc: "Multi-tenant dashboards ingesting third-party API data with scheduled digests.",
      },
      {
        title: "Internal Tool Commercialization",
        desc: "Transforming a proven single-company tool into a subscription product for external customers.",
      },
    ],
    practicalExample: {
      title: "Multi-Tenant Team Workspace & Subscription Platform",
      scenario:
        "A founder wants to launch a B2B SaaS platform where companies sign up, invite staff with admin/member roles, upgrade subscription tiers, and isolate workspace data completely.",
      architecture:
        "Next.js App Router + Node.js APIs + PostgreSQL enforce workspace-scoped queries at the data layer, synchronize plan entitlements via Stripe/Razorpay webhooks, and run inside containerized environments with automated migrations.",
      keyConsiderations: [
        "Every database query is explicitly scoped by tenant/workspace ID to prevent cross-tenant leaks.",
        "Feature entitlements are checked server-side on API routes, never only in frontend UI.",
        "Keeping Version 1 focused on one core job-to-be-done accelerates real customer validation.",
      ],
    },
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Docker",
    ],
    faqs: [
      {
        question: "How do we avoid overbuilding our SaaS MVP?",
        answer:
          "We separate essential launch capabilities (core workflow, auth, basic billing, tenant isolation) from Phase 2 enhancements (advanced analytics, custom SSO, complex white-labeling) so you reach real users faster.",
      },
      {
        question: "Should a SaaS product use PostgreSQL or MongoDB?",
        answer:
          "PostgreSQL is often the strongest default for multi-tenant SaaS because relational foreign keys, transactional billing updates, and structured reporting queries are cleanly enforced. MongoDB fits well when records have highly variable document schemas.",
      },
      {
        question: "Can we take over development with our own in-house engineers later?",
        answer:
          "Yes. We write strict TypeScript, follow standard framework conventions, keep infrastructure reproducible, and provide clear documentation so your future internal engineers can onboard smoothly.",
      },
      {
        question: "Do you support subscription billing for both Indian and international customers?",
        answer:
          "Yes. We integrate Stripe for global multi-currency billing and Razorpay Subscriptions for Indian UPI/card mandates depending on your target market.",
      },
    ],
    relatedBlogSlugs: [
      "how-to-build-your-first-saas-product",
      "mongodb-vs-postgresql",
      "how-to-choose-the-right-technology-stack",
    ],
    relatedServiceSlugs: [
      "custom-software",
      "web-development",
      "ui-ux-design",
    ],
  },
  {
    num: "12",
    slug: "maintenance-support",
    title: "Maintenance & Support",
    category: "Reliability & Care",
    shortDesc:
      "Continuous monitoring, security patches, performance tuning, and technical support to keep your systems running smoothly.",
    iconKey: "wrench",
    colorType: "orange",
    featured: false,
    heroTagline:
      "Proactive updates, security patching, backup verification, and performance care for production websites and applications.",
    overview: [
      "Launching a website or application is the beginning of its lifecycle, not the end. Dependencies age, browser engines update, SSL certificates renew, traffic patterns shift, and unpatched packages create avoidable security risks.",
      "DokTek provides structured maintenance and technical support for Next.js, Node.js, WordPress, Shopify, and custom software stacks. Instead of reacting only after something breaks, we run scheduled dependency updates, uptime checks, backup verification, and periodic Core Web Vitals reviews.",
      "Whether DokTek built your platform or you are handing over an existing codebase, we establish clear staging checks and change logs so updates remain safe and predictable.",
    ],
    deliverables: [
      "Scheduled framework, runtime, and dependency security updates tested on staging first",
      "Uptime monitoring, error log tracking, and rapid bug-fix triage",
      "Automated database and file backup configuration with periodic restore verification",
      "Performance tuning, broken-link audits, and Core Web Vitals checks",
      "SSL, DNS, domain, and transactional email deliverability (SPF/DKIM/DMARC) health checks",
      "Monthly summary report detailing updates applied, issues prevented, and recommendations",
    ],
    process: [
      {
        step: "01",
        title: "Health & Risk Baseline Audit",
        desc: "Inspect dependencies, backups, error logs, security headers, and hosting configuration.",
      },
      {
        step: "02",
        title: "Monitoring & Backup Setup",
        desc: "Ensure automated off-site backups and uptime/error alerts are active before making changes.",
      },
      {
        step: "03",
        title: "Staged Patching & Tuning",
        desc: "Apply updates and fixes in a staging environment, verify key flows, then deploy cleanly.",
      },
      {
        step: "04",
        title: "Ongoing Support & Reporting",
        desc: "Respond to enhancement requests and share clear monthly maintenance logs.",
      },
    ],
    useCases: [
      {
        title: "Post-Launch Product Care",
        desc: "Keeping a newly launched web app, SaaS, or mobile backend stable while your team focuses on growth.",
      },
      {
        title: "Legacy Codebase Stabilization",
        desc: "Taking over an inherited application, fixing recurring bugs, and upgrading outdated packages.",
      },
      {
        title: "WordPress & E-Commerce Security Care",
        desc: "Preventing plugin vulnerabilities, broken checkouts, and surprise downtime during campaigns.",
      },
      {
        title: "Performance & SEO Hygiene",
        desc: "Regular audits to catch regressions in page speed, broken links, or crawl errors.",
      },
    ],
    practicalExample: {
      title: "Zero-Surprise Production Care for a Full-Stack Next.js App",
      scenario:
        "A business relies on a Next.js + MongoDB + Nodemailer web platform for daily client inquiries, and wants confidence that dependencies stay patched and emails never silently fail.",
      architecture:
        "Automated health-check monitoring polls `/api/health`, scheduled staging builds test npm security patches, MongoDB Atlas snapshots are verified monthly, and SPF/DKIM email records are audited periodically.",
      keyConsiderations: [
        "A backup only protects your business if restore procedures are periodically tested.",
        "Staging environments prevent dependency upgrades from breaking live customer workflows.",
        "Monitoring both HTTP uptime and API health catches silent database or mail outages early.",
      ],
    },
    technologies: [
      "Next.js",
      "Node.js",
      "WordPress",
      "Shopify",
      "AWS",
      "Google Cloud",
      "Docker",
    ],
    faqs: [
      {
        question: "Can DokTek maintain a website or app built by another agency?",
        answer:
          "Yes. We start with a short codebase and infrastructure audit to document what exists, establish backups and staging, and then transition into ongoing maintenance.",
      },
      {
        question: "Do you test updates before pushing them to our live website?",
        answer:
          "Yes. Dependencies, plugins, and code fixes are validated in a staging or preview build before touching production.",
      },
      {
        question: "What does a typical maintenance plan include?",
        answer:
          "Plans are scoped to your stack and typically cover security updates, uptime monitoring, backup verification, minor bug fixes, and a reserved monthly bucket for small improvements.",
      },
      {
        question: "Can you help improve our existing site's speed and technical SEO?",
        answer:
          "Yes. Performance tuning, crawlability checks, broken-link fixes, and Core Web Vitals optimization are common components of our ongoing care.",
      },
    ],
    relatedBlogSlugs: [
      "website-maintenance-checklist",
      "website-security-best-practices",
      "website-performance-optimization",
    ],
    relatedServiceSlugs: [
      "web-development",
      "wordpress-development",
      "custom-software",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
