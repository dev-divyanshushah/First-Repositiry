/**
 * Structured Ei8 Website Knowledge Base & Lightweight RAG Retriever.
 *
 * All facts below are extracted directly from the Ei8 website pages and data files.
 * Add or update entries here as new pages, services, or case studies are added.
 */

const KNOWLEDGE_CHUNKS = [
  {
    id: 'company-overview',
    title: 'About Ei8 — Overview, Vision & Mission',
    route: '/about',
    tags: [
      'about', 'ei8', 'company', 'mission', 'vision', 'who', 'what does ei8 do',
      'overview', 'partner', 'different', 'why ei8', 'pillars', 'background',
    ],
    content: [
      'Ei8 is an enterprise data analytics and AI consulting partner based in India.',
      'Core tagline: "Transforming Data into Decisions That Drive Business Growth." and "Turning data into measurable business outcomes."',
      'What Ei8 does: Ei8 helps organizations transform complex, fragmented data into meaningful insights, intelligent systems, and strategic decisions by combining data analytics, artificial intelligence, automation, and business intelligence into practical solutions.',
      'Key differentiators highlighted on the homepage: Trusted Across Multiple Industries, End-to-End Analytics Expertise, Scalable Solutions for Growing Businesses, and an example metric of 35% Avg. Cost Reduction.',
      'Vision: To become a trusted, one-stop technology consulting partner for businesses — bringing together the right technology, expertise, and solutions to make business simpler, smarter, and more efficient.',
      'Mission: "Technology, minus the complexity" — simplify technology for businesses by understanding their challenges and delivering practical, scalable solutions across data, analytics, AI, automation, and technology consulting.',
      'Five Core Pillars: Data, Analytics, Artificial Intelligence, Automation, Technology Consulting.',
    ].join('\n'),
  },
  {
    id: 'services-overview',
    title: 'Ei8 Capabilities & Services Overview',
    route: '/capabilities',
    tags: [
      'services', 'capabilities', 'offerings', 'solutions', 'what do you offer',
      'products', 'help', 'business', 'explore',
    ],
    content: [
      'Ei8 offers six core capabilities (available at /capabilities):',
      '1. Data Engineering (/capabilities/data-engineering) — Data Integration, ETL Pipelines, Data Warehousing, Cloud Data Platforms.',
      '2. Business Intelligence & Dashboards (/capabilities/business-intelligence) — Executive Dashboards, KPI Monitoring, Power BI & Tableau, Self-Service Reporting.',
      '3. Advanced Analytics (/capabilities/advanced-analytics) — Predictive Analytics, Financial Engineering, Risk Analytics, Logistics Optimization.',
      '4. Process Automation (/capabilities/process-automation) — Workflow Automation, RPA, Document Processing, System Integration.',
      '5. Custom Data Solutions (/capabilities/custom-data-products) — Analytics Platforms, Enterprise Applications, Decision Support, Industry Solutions.',
      '6. Generative AI Learning Solutions (/capabilities/ai-machine-learning) — Prompt Engineering, AI Adoption Strategy, Enterprise Workshops, AI training.',
    ].join('\n'),
  },
  {
    id: 'cap-data-engineering',
    title: 'Data Engineering',
    route: '/capabilities/data-engineering',
    tags: [
      'data engineering', 'etl', 'pipelines', 'warehousing', 'warehouse',
      'cloud data', 'integration', 'fragmented data', 'infrastructure',
    ],
    content: [
      'Capability: Data Engineering (/capabilities/data-engineering)',
      'Headline: "Build a Reliable Foundation for Data-Driven Growth" / "Building the Foundation for Intelligent Enterprises".',
      'Problem solved: Fragmented systems, inconsistent data definitions, and disconnected databases that make reliable reporting and advanced analytics difficult.',
      'Approach: Integrate information from multiple systems, improve data quality, and build secure, scalable data ecosystems through Data Integration, ETL Pipelines, Data Warehousing, and Cloud Data Platforms.',
      'Benefits: Trusted Data, Scalable Infrastructure, Faster Analytics.',
    ].join('\n'),
  },
  {
    id: 'cap-business-intelligence',
    title: 'Business Intelligence & Dashboards',
    route: '/capabilities/business-intelligence',
    tags: [
      'bi', 'business intelligence', 'dashboards', 'power bi', 'tableau',
      'kpi', 'reporting', 'executive dashboards', 'self-service',
    ],
    content: [
      'Capability: Business Intelligence & Dashboards (/capabilities/business-intelligence)',
      'Headline: "Turn Business Data into Actionable Intelligence" / "Transforming Information into Executive Insight".',
      'Problem solved: Data scattered across spreadsheets and disconnected applications forcing leaders to spend time searching for answers.',
      'Features: Executive Dashboards, KPI Monitoring, Power BI & Tableau, Self-Service Reporting.',
      'Benefits: Real-Time Visibility, Faster Decisions, Performance Transparency.',
    ].join('\n'),
  },
  {
    id: 'cap-advanced-analytics',
    title: 'Advanced Analytics',
    route: '/capabilities/advanced-analytics',
    tags: [
      'advanced analytics', 'predictive', 'forecasting', 'machine learning',
      'financial engineering', 'risk analytics', 'logistics optimization', 'statistical',
    ],
    content: [
      'Capability: Advanced Analytics (/capabilities/advanced-analytics)',
      'Headline: "Transform Data into Strategic Foresight" / "Turning Data into Strategic Decisions".',
      'Approach: Combine statistical modelling, machine learning, financial engineering, and optimization techniques to move from reactive reporting to predictive planning.',
      'Features: Predictive Analytics, Financial Engineering, Risk Analytics, Logistics Optimization.',
      'Benefits: Better Forecasting, Smarter Decisions, Higher Profitability.',
    ].join('\n'),
  },
  {
    id: 'cap-process-automation',
    title: 'Process Automation',
    route: '/capabilities/process-automation',
    tags: [
      'automation', 'process automation', 'rpa', 'workflow', 'document processing',
      'manual', 'efficiency', 'invoices', 'system integration',
    ],
    content: [
      'Capability: Process Automation (/capabilities/process-automation)',
      'Headline: "Automate Operations. Accelerate Productivity." / "Creating More Time for High-Value Work".',
      'Approach: Streamline repetitive workflows (such as document verification, approvals, invoice processing, and data entry) through intelligent automation.',
      'Features: Workflow Automation, RPA, Document Processing, System Integration.',
      'Benefits: Lower Operating Costs, Increased Efficiency, Improved Accuracy.',
    ].join('\n'),
  },
  {
    id: 'cap-custom-data-products',
    title: 'Custom Data Solutions',
    route: '/capabilities/custom-data-products',
    tags: [
      'custom', 'custom data solutions', 'bespoke', 'enterprise applications',
      'decision support', 'analytics platforms', 'software',
    ],
    content: [
      'Capability: Custom Data Solutions (/capabilities/custom-data-products)',
      'Headline: "Built Around Your Business, Not Generic Software" / "Technology Designed Around Your Business".',
      'Approach: Develop bespoke analytics platforms, enterprise applications, and decision support systems aligned with how your business actually works.',
      'Features: Analytics Platforms, Enterprise Applications, Decision Support, Industry Solutions.',
      'Benefits: Tailored Solutions, Greater Flexibility, Long-Term Scalability.',
    ].join('\n'),
  },
  {
    id: 'cap-genai-learning',
    title: 'Generative AI Learning Solutions',
    route: '/capabilities/ai-machine-learning',
    tags: [
      'ai', 'generative ai', 'genai', 'prompt engineering', 'workshops',
      'training', 'ai adoption', 'enablement', 'governance', 'llm',
    ],
    content: [
      'Capability: Generative AI Learning Solutions (/capabilities/ai-machine-learning)',
      'Headline: "Empower Your Workforce for the AI Era" / "Preparing Organizations for the Future of Work".',
      'Approach: Accelerate enterprise AI adoption through practical learning programs, implementation strategies, and responsible AI practices and governance.',
      'Features: Prompt Engineering, AI Adoption Strategy, Enterprise Workshops, AI training.',
      'Benefits: AI-Ready Teams, Higher Productivity, Faster Innovation.',
    ].join('\n'),
  },
  {
    id: 'industries-overview',
    title: 'Industries Served by Ei8',
    route: '/industries',
    tags: [
      'industries', 'sectors', 'serve', 'clients', 'verticals', 'manufacturing',
      'financial', 'retail', 'logistics', 'healthcare', 'professional services',
      'telecom', 'government', 'public sector',
    ],
    content: [
      'Ei8 serves 8 core industries (detailed at /industries):',
      '1. Manufacturing (/industries/manufacturing) — Operational intelligence, predictive manufacturing analytics, supply chain optimization, financial engineering, process automation.',
      '2. Financial Services (/industries/financial-services) — Banks, NBFCs, insurance, fintech, investment firms: risk & financial analytics, executive intelligence, intelligent automation, customer intelligence, AI enablement.',
      '3. Retail & E-Commerce (/industries/retail-ecommerce) — Customer analytics, demand forecasting, pricing analytics, inventory optimization, sales intelligence, Generative AI for customer support.',
      '4. Logistics & Supply Chain (/industries/logistics-supply-chain) — Demand forecasting, route optimization, warehouse analytics, inventory intelligence, fleet dashboards, supply chain automation.',
      '5. Healthcare (/industries/healthcare) — Hospitals, diagnostic centres, life sciences: operational dashboards, patient flow analytics, resource planning, financial analytics, process automation, data integration.',
      '6. Professional Services (/industries/professional-services) — Consulting, legal, accounting, engineering, advisory firms: project performance dashboards, resource utilization, profitability analysis, workflow automation, AI knowledge management.',
      '7. Telecommunications (/industries/telecommunications) — Network performance dashboards, customer & churn analytics, revenue intelligence, operational reporting, predictive analytics.',
      '8. Government & Public Sector (/industries/government-public-sector) — Evidence-based policy analytics, digital governance platforms, operational dashboards, citizen service intelligence, secure data integration.',
    ].join('\n'),
  },
  {
    id: 'use-cases-overview',
    title: 'Ei8 Real-World Use Cases & Engagements',
    route: '/use-cases',
    tags: [
      'use cases', 'case studies', 'examples', 'projects', 'results', 'outcomes',
      'tools', 'power bi', 'azure', 'portfolio', 'engagements',
    ],
    content: [
      'Ei8 showcases practical engagements across 7 industry categories on /use-cases:',
      '- Manufacturing (/use-cases/manufacturing): Seasonal demand & production planning (~18% reduction in overstock, ~30% fewer rush orders), predictive maintenance on the shop floor, quality defect analytics, end-to-end supply chain visibility, cost & margin analytics.',
      '- Financial Services (/use-cases/financial-services): Real-time loan portfolio intelligence for an NBFC, plus risk, compliance, and customer analytics engagements.',
      '- Retail & E-Commerce (/use-cases/retail-ecommerce)',
      '- Healthcare (/use-cases/healthcare)',
      '- Logistics & Supply Chain (/use-cases/logistics-supply-chain)',
      '- Telecommunications (/use-cases/telecommunications)',
      '- Professional Services (/use-cases/professional-services)',
      'Technologies referenced in case studies include Power BI, Python, SQL Server, Azure Data Factory, Azure ML, IoT sensor integration, and statistical/financial modeling.',
    ].join('\n'),
  },
  {
    id: 'insights-overview',
    title: 'Ei8 Insights & Thought Leadership',
    route: '/insights',
    tags: [
      'insights', 'blog', 'articles', 'thought leadership', 'bad data',
      'dashboards', 'ml projects', 'fp&a', 'finance',
    ],
    content: [
      'Ei8 publishes articles on /insights:',
      '- "The Hidden Cost of Bad Data" (Dec 2025, Data Strategy) — Why data quality is your biggest ROI lever.',
      '- "From Dashboards to Decisions" (Nov 2025, Leadership) — Building a true data-driven culture.',
      '- "Why Most ML Projects Fail" (Nov 2025, AI / ML) — 5 honest reasons and how to avoid them.',
      '- "How AI is Rewriting FP&A" (Oct 2025, Finance) — From spreadsheets to autonomous forecasting.',
    ].join('\n'),
  },
  {
    id: 'contact-info',
    title: 'Contact Ei8 & Book a Consultation',
    route: '/contact',
    tags: [
      'contact', 'email', 'phone', 'call', 'address', 'location', 'india',
      'consultation', 'book', 'sales', 'reach', 'get in touch', 'social', 'linkedin',
    ],
    content: [
      'Contact Ei8 (/contact):',
      '- Email: sales@ei8.in',
      '- Phone: +91 8469571283',
      '- Location: India',
      '- Free consultation: Visitors can book a free consultation via the form on /contact (Name, Email, Company, Phone, Message). The team replies within 24 hours.',
      '- Social channels: LinkedIn (linkedin.com/company/ei8/home/), YouTube (@Ei8-Official), Facebook (facebook.com/ei8official/), Instagram (@ei8_official).',
    ].join('\n'),
  },
  {
    id: 'careers-info',
    title: 'Careers at Ei8',
    route: '/careers',
    tags: [
      'careers', 'jobs', 'hiring', 'intern', 'internship', 'marketing',
      'apply', 'culture', 'team', 'work at ei8', 'qa engineer', 'etl', 'aws glue',
      'chennai', 'gurugram',
    ],
    content: [
      'Careers at Ei8 (/careers, apply at /careers/apply or email careers@ei8.in):',
      '- Culture principles: Outcomes over output, Mentorship that is built in, Ownership from day one, Learn by shipping, Direct line to leadership, Honest regular feedback.',
      '- Hiring process: 1. Apply -> 2. Conversation -> 3. Working session -> 4. Decision (Ei8 follows up with every applicant).',
      '- Current open roles on the website:',
      '  1. QA Engineer – ETL & AWS Cloud Testing (Full-Time, Urgent Hiring) — Location: Chennai / Gurugram (Hybrid); Experience: 7–9 Years; Budget: ₹13–15.5 LPA; Notice Period: Immediate to 15 Days ONLY; Final Interview: Face-to-face at Chennai / Gurugram; Mandatory Skills: ETL Testing, SQL, AWS Glue, Manual Testing, Cloud Data Validation, Documentation; Good to Have: Selenium WebDriver / Robot Framework, API/Integration/Regression/E2E Testing, AWS Athena, EventBridge & Serverless Architecture, CI/CD & Agile/Scrum. Apply via /careers/apply or send CV to careers@ei8.in with Current CTC, Expected CTC, Notice Period / Last Working Day, Reason for Job Change, and LinkedIn Profile URL.',
      '  2. Marketing Intern (Internship, Marketing team).',
    ].join('\n'),
  },
];

const QUERY_SYNONYMS = {
  service: ['capabilities', 'services', 'offerings', 'solutions'],
  services: ['capabilities', 'services', 'offerings', 'solutions'],
  offer: ['capabilities', 'services', 'offerings'],
  offering: ['capabilities', 'services', 'offerings'],
  price: ['contact', 'consultation'],
  pricing: ['contact', 'consultation'],
  cost: ['contact', 'consultation'],
  job: ['careers', 'hiring'],
  jobs: ['careers', 'hiring'],
  work: ['careers', 'use cases'],
  reach: ['contact', 'email', 'phone'],
  talk: ['contact', 'consultation'],
  industry: ['industries'],
  sector: ['industries'],
  sectors: ['industries'],
  about: ['about', 'mission', 'vision', 'ei8'],
  company: ['about', 'ei8'],
  different: ['about', 'ei8', 'pillars'],
  ai: ['genai', 'ai', 'advanced analytics'],
  technology: ['use cases', 'capabilities', 'pillars'],
  technologies: ['use cases', 'capabilities', 'pillars'],
};

const STOPWORDS = new Set([
  'to', 'in', 'on', 'at', 'of', 'for', 'is', 'are', 'am', 'was', 'were',
  'the', 'and', 'or', 'an', 'as', 'be', 'by', 'do', 'if', 'it', 'its',
  'my', 'we', 'you', 'me', 'us', 'can', 'how', 'what', 'who', 'why',
  'with', 'from', 'that', 'this', 'your', 'our', 'about', 'write', 'make',
]);

const SHORT_DOMAIN_TERMS = new Set(['ai', 'bi', 'ml']);

function tokenize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .split(/\s+/)
    .filter((t) => (t.length >= 3 || SHORT_DOMAIN_TERMS.has(t)) && !STOPWORDS.has(t));
}

/**
 * Retrieve the most relevant Ei8 knowledge chunks for a given query.
 * Returns { chunks, isEi8Related }.
 */
function retrieveKnowledge(query, maxChunks = 4) {
  const normalizedQuery = (query || '').toLowerCase();
  const baseTokens = tokenize(normalizedQuery);
  const expandedTokens = new Set(baseTokens);

  for (const token of baseTokens) {
    const syns = QUERY_SYNONYMS[token];
    if (syns) {
      for (const s of syns) {
        for (const st of tokenize(s)) expandedTokens.add(st);
      }
    }
  }

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;
    const titleLower = chunk.title.toLowerCase();
    const contentLower = chunk.content.toLowerCase();

    for (const tag of chunk.tags) {
      if (normalizedQuery.includes(tag)) {
        score += tag.includes(' ') ? 6 : 4;
      }
    }

    for (const token of expandedTokens) {
      if (titleLower.includes(token)) score += 3;
      if (chunk.tags.some((t) => t.includes(token))) score += 2.5;
      if (contentLower.includes(token)) score += 1;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const top = scored.filter((item) => item.score > 0).slice(0, maxChunks);
  const isEi8Related =
    normalizedQuery.includes('ei8') ||
    (top.length > 0 && top[0].score >= 5);

  // If the user mentions Ei8 broadly without hitting specific tags, include overview + services
  if (normalizedQuery.includes('ei8') && top.length < 2) {
    const fallbackIds = ['company-overview', 'services-overview'];
    for (const id of fallbackIds) {
      if (!top.some((t) => t.chunk.id === id)) {
        const found = KNOWLEDGE_CHUNKS.find((c) => c.id === id);
        if (found) top.push({ chunk: found, score: 2 });
      }
    }
  }

  return {
    chunks: top.map((item) => item.chunk),
    isEi8Related,
  };
}

module.exports = {
  KNOWLEDGE_CHUNKS,
  retrieveKnowledge,
};
