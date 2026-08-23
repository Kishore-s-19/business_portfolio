const projects = [
  {
    id: 1,
    slug: "cognitive-nexus",
    title: "Cognitive Nexus",
    tagline: "Enterprise AI Knowledge Engine — Turning 12M+ Documents Into Instant Answers",
    category: "AI & Enterprise Software",
    filterCategory: "ai",
    year: "2026",
    role: "Lead AI Engineer & Product Architect",
    client: "Axon Enterprise",
    timeline: "10 Weeks",
    featured: true,
    layout: "hero-wide",
    image: "/projects/project-01.jpg",
    liveUrl: "#",
    githubUrl: "https://github.com",
    description: "An enterprise knowledge intelligence platform indexing over 12.8M unstructured documents, enabling executive teams and analysts to query complex company records in sub-seconds with 100% verified source citations.",
    technologies: ["Python", "FastAPI", "Vector Search (Qdrant)", "React", "Docker"],
    
    // Marketing Story Structure
    challenge: "Executive teams spent over 15 hours per week manually searching through disjointed PDF reports, legacy databases, and support logs to make critical decisions. Traditional keyword search was failing, leading to missed insights and slow decision cycles.",
    
    solution: "Designed and built an intelligent semantic vector knowledge platform with an intuitive visual explorer. Combined hybrid neural search with autonomous synthesis agents, delivering instant, verified answers with direct links back to original documents.",
    
    businessImpact: [
      "Reduced research and document audit time by over 80% across the organization.",
      "Eliminated information silos by indexing 12.8M+ company documents into a single source of truth.",
      "Delivered sub-50ms search latency with verifiable citation tracking."
    ],

    architecture: [
      "Unified Ingestion Engine: Automated processing of PDFs, spreadsheets, and databases.",
      "Hybrid Vector Search: Combined keyword accuracy with dense semantic matching.",
      "Verification Guardrails: Strict source attribution preventing unverified summaries.",
      "Executive Dashboard: Minimalist search canvas built for rapid analysis."
    ],
    
    metrics: [
      { label: "Search Latency", value: "42ms" },
      { label: "Documents Indexed", value: "12.8M+" },
      { label: "Time Saved / Week", value: "15+ Hrs" },
      { label: "Answer Accuracy", value: "99.2%" }
    ],

    nextSlug: "aura-creative-studio"
  },
  {
    id: 2,
    slug: "aura-creative-studio",
    title: "Nova Architects",
    tagline: "Brand Flagship & 3D Spatial Experience — Built to Command Premium Fees",
    category: "Creative Brand Website",
    filterCategory: "creative",
    year: "2026",
    role: "Creative Technologist & Frontend Lead",
    client: "Nova Architects",
    timeline: "6 Weeks",
    featured: true,
    layout: "asymmetric-left",
    image: "/projects/project-02.jpg",
    liveUrl: "#",
    githubUrl: "https://github.com",
    description: "An avant-garde digital flagship for a luxury architectural studio, featuring bespoke real-time 3D materials, fluid typography, and an editorial gallery designed to attract high-net-worth commercial clients.",
    technologies: ["Three.js", "WebGL Shaders", "React", "Framer Motion", "Vanilla CSS"],
    
    challenge: "Nova Architects was pitching multi-million dollar commercial projects with a generic website that failed to convey their structural design mastery and luxury positioning.",
    
    solution: "Crafted a bespoke digital experience anchored by an interactive glass architectural sculpture, fluid momentum scroll physics, and large-format editorial project storytelling that positions the firm at the absolute top of the market.",
    
    businessImpact: [
      "Elevated perceived brand value, directly supporting a 30% increase in average project retainer fees.",
      "Doubled average on-site visitor engagement time to over 4 minutes.",
      "Achieved 60fps silky smooth performance across desktop and mobile devices."
    ],

    architecture: [
      "Custom 3D Glass Shader: Lightweight WebGL sculpture reacting smoothly to cursor interaction.",
      "Editorial Layout Engine: Adaptive Swiss grid showcasing photography with maximal impact.",
      "Sub-Second Asset Delivery: Highly optimized image compression ensuring instant page loads."
    ],
    
    metrics: [
      { label: "Engagement Duration", value: "4m 12s" },
      { label: "Average Fee Lift", value: "+30%" },
      { label: "Performance Score", value: "98/100" },
      { label: "Frame Rate", value: "60 FPS" }
    ],

    nextSlug: "synapse-flow"
  },
  {
    id: 3,
    slug: "synapse-flow",
    title: "Synapse Flow",
    tagline: "Autonomous Operations Engine — Streamlining Multi-Step Workflows",
    category: "Software & Automation",
    filterCategory: "ai",
    year: "2026",
    role: "Full-Stack AI Developer",
    client: "Aegis Operations",
    timeline: "8 Weeks",
    featured: true,
    layout: "asymmetric-right",
    image: "/projects/project-03.jpg",
    liveUrl: "#",
    githubUrl: "https://github.com",
    description: "A visual workflow orchestration platform that enables non-technical operations teams to build, test, and deploy automated multi-agent AI pipelines across their existing business tools.",
    technologies: ["React", "FastAPI", "WebSockets", "Redis", "PostgreSQL"],
    
    challenge: "Operational teams were losing hundreds of hours manually coordinating customer escalations, fraud flags, and data syncs between disparate business applications.",
    
    solution: "Engineered an intuitive drag-and-drop workflow canvas with real-time visual execution graphs and automated error-handling, allowing teams to automate multi-step tasks in minutes without writing code.",
    
    businessImpact: [
      "Reduced operational workflow turnaround time by 64%.",
      "Saved the client over 120 hours of manual data entry each month.",
      "Maintained a 99.8% automation execution reliability rate."
    ],

    architecture: [
      "Visual Node Canvas: Interactive graph builder with instant cycle detection.",
      "Real-Time Telemetry: Live status streaming via bidirectional WebSockets.",
      "Resilient Task Queues: Event-driven worker pool with automated retry logic."
    ],
    
    metrics: [
      { label: "Execution Time", value: "-64%" },
      { label: "Monthly Hours Saved", value: "120+ Hrs" },
      { label: "Reliability Rate", value: "99.8%" },
      { label: "Concurrent Tasks", value: "500+" }
    ],

    nextSlug: "veloce-commerce"
  },
  {
    id: 4,
    slug: "veloce-commerce",
    title: "Aurora Horology",
    tagline: "Headless E-Commerce Flagship — A Shopping Experience Matching Luxury Craftsmanship",
    category: "E-Commerce & Digital Product",
    filterCategory: "commerce",
    year: "2026",
    role: "Lead Full-Stack Developer",
    client: "Aurora Timepieces",
    timeline: "7 Weeks",
    featured: true,
    layout: "panoramic",
    image: "/projects/project-04.jpg",
    liveUrl: "#",
    githubUrl: "https://github.com",
    description: "A custom headless e-commerce store for bespoke titanium mechanical timepieces, featuring sub-second checkout, interactive material customizers, and frictionless global payments.",
    technologies: ["React", "Shopify Storefront API", "Stripe Elements", "Cloudflare Workers"],
    
    challenge: "Standard template e-commerce platforms suffered from sluggish page transitions, poor 3D customizer performance, and clunky international multi-currency checkouts that caused high cart abandonment.",
    
    solution: "Engineered a headless storefront with instant page routing, an interactive material swapper with realistic lighting, and a frictionless single-step Stripe payment drawer.",
    
    businessImpact: [
      "Increased digital checkout conversion rate by 38%.",
      "Reduced checkout completion time down to 22 seconds.",
      "Decreased mobile bounce rate by 45% with instant edge caching."
    ],

    architecture: [
      "Headless Edge Layer: Global CDN caching delivering sub-50ms static assets.",
      "Interactive Product Swapper: Instantaneous dial, case, and strap texture switching.",
      "Optimistic Cart Architecture: Zero-delay cart updates with instant visual feedback."
    ],
    
    metrics: [
      { label: "Conversion Lift", value: "+38%" },
      { label: "Checkout Duration", value: "22s" },
      { label: "Edge TTFB", value: "32ms" },
      { label: "Mobile Bounce Rate", value: "-45%" }
    ],

    nextSlug: "omnidoc-intelligence"
  },
  {
    id: 5,
    slug: "omnidoc-intelligence",
    title: "FinanceAI Platform",
    tagline: "Document AI & Automated Parsing — Eliminating 85% of Manual Financial Audits",
    category: "AI & Workflow Automation",
    filterCategory: "ai",
    year: "2026",
    role: "Senior AI Engineer",
    client: "FinanceAI Global",
    timeline: "9 Weeks",
    featured: true,
    layout: "split",
    image: "/projects/project-05.jpg",
    liveUrl: "#",
    githubUrl: "https://github.com",
    description: "An automated document intelligence pipeline that extracts, validates, and reconciles unstructured invoices, receipts, and balance sheets directly into accounting software with 99.4% precision.",
    technologies: ["Python", "Vision-Language AI", "FastAPI", "React", "PostgreSQL"],
    
    challenge: "Finance departments spent hundreds of tedious hours manually typing invoice line items into accounting software and verifying arithmetic totals, causing delayed vendor payments and costly data entry errors.",
    
    solution: "Trained a spatial layout vision-language parser combined with automated boundary bounding boxes that extracts nested line items, verifies arithmetic calculations, and syncs directly with accounting ERPs in 1.2 seconds.",
    
    businessImpact: [
      "Reduced manual financial auditing workload by 85%.",
      "Accelerated document processing speed from 15 minutes down to 1.2 seconds.",
      "Achieved 99.4% extraction precision with automated discrepancy flags."
    ],

    architecture: [
      "Spatial Vision Transformer: Interprets text and 2D bounding coordinates simultaneously.",
      "Automated Arithmetic Verifier: Cross-checks calculated totals against line items.",
      "ERP Webhook Dispatch: Pushes clean JSON payloads straight to accounting ledgers."
    ],
    
    metrics: [
      { label: "Manual Audit Reduction", value: "85%" },
      { label: "Extraction Precision", value: "99.4%" },
      { label: "Processing Speed", value: "1.2s / doc" },
      { label: "Monthly Documents", value: "500k+" }
    ],

    nextSlug: "cognitive-nexus"
  }
];

export default projects;
