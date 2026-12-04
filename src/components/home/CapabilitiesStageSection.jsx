import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  GraduationCap,
  Users,
  Workflow,
} from 'lucide-react';
import teamOperationsImg from '../../assets/team-operations.jpg';
import techEnvironmentImg from '../../assets/tech-environment.jpg';
import aboutArchitectureImg from '../../assets/about-architecture.jpg';

const CAPABILITY_CHAPTERS = [
  {
    id: 'managed-ops',
    index: '01',
    tab: 'Managed Offshore Operations',
    eyebrow: 'OPERATIONAL SCALE',
    headline: 'A dependable offshore extension under clear ownership',
    description:
      'Build right-sized capacity across accounting, compliance, technology support, customer care, HR, and administration — managed day-to-day by Ei8 without carrying full in-house overhead.',
    image: teamOperationsImg,
    imageAlt: 'International operations team collaborating around a minimalist conference table',
    captionTitle: 'Managed Delivery Functions',
    captionNote: 'Accounting · Compliance · Tech Support · Customer Care · HR & Admin',
    deliverables: [
      ['Accounting & Finance', 'Bookkeeping, reconciliations, AP/AR, and scheduled financial reporting'],
      ['Compliance & Governance', 'Structured process administration and audit-ready documentation'],
      ['Technology & Customer Care', 'Service desk operations and responsive multi-channel support'],
      ['Flexible Scaling', 'Start with a single core function and expand as your operation grows'],
    ],
    ctaLabel: 'Explore offshore operations',
    ctaTo: '/services/managed-operations',
    contactParam: 'Managed Offshore Operations',
    icon: Workflow,
  },
  {
    id: 'data-ai',
    index: '02',
    tab: 'Data, Analytics & AI',
    eyebrow: 'INTELLIGENT SYSTEMS',
    headline: 'Turn fragmented business data into live executive decisions',
    description:
      'Connect siloed ERP, CRM, and operational databases into governed data platforms, real-time Power BI and Tableau dashboards, predictive forecasting models, and practical workflow automation.',
    image: techEnvironmentImg,
    imageAlt: 'Senior engineers analyzing clean architectural diagrams in modern workspace',
    captionTitle: '6 Specialized Data & AI Practices',
    captionNote: 'Data Engineering · BI · Predictive Analytics · RPA · Custom Software · GenAI',
    deliverables: [
      ['Data Engineering & ETL', 'Unified cloud warehouses and governed pipelines across enterprise tools'],
      ['Executive Business Intelligence', 'Real-time Power BI, Tableau, and self-service KPI visibility'],
      ['Predictive & Margin Analytics', 'Demand forecasting, credit risk modeling, and price optimization'],
      ['Process Automation & GenAI', 'RPA workflows, document processing, and responsible AI enablement'],
    ],
    ctaLabel: 'Explore data & AI capabilities',
    ctaTo: '/capabilities',
    contactParam: 'Data, Analytics & AI',
    icon: BarChart3,
  },
  {
    id: 'recruitment',
    index: '03',
    tab: 'Recruitment, End to End',
    eyebrow: 'TALENT ENGINE',
    headline: 'Domestic and offshore hiring, from sourcing to compliance',
    description:
      'Find, evaluate, and onboard specialist talent locally or offshore through one connected process covering role scoping, structured screening, joining coordination, and workforce compliance.',
    image: aboutArchitectureImg,
    imageAlt: 'Contemporary consulting office environment for global talent onboarding',
    captionTitle: 'Connected Talent Lifecycle',
    captionNote: 'Role Scoping · Candidate Pipeline · Structured Selection · Compliance',
    deliverables: [
      ['Role Outcome Definition', 'Align on exact skills, working model, and location before sourcing starts'],
      ['Targeted Screening', 'Curated candidate pipelines with structured technical and domain vetting'],
      ['Guided Onboarding', 'Documentation, joining logistics, and day-one role orientation'],
      ['Workforce Administration', 'Ongoing employment compliance and HR coordination under one roof'],
    ],
    ctaLabel: 'Explore recruitment solutions',
    ctaTo: '/services/recruitment',
    contactParam: 'Domestic & Offshore Recruitment',
    icon: Users,
  },
  {
    id: 'training',
    index: '04',
    tab: 'Training & Development',
    eyebrow: 'CAPABILITY BUILDING',
    headline: 'Role-specific upskilling that shows up in daily work',
    description:
      'Equip domestic and offshore teams with the practical operational, technical, and Generative AI skills needed to execute consistently across your real tools and workflows.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80',
    imageAlt: 'Team workshop and structured workforce enablement session',
    captionTitle: 'Applied Workforce Enablement',
    captionNote: 'Role Pathways · GenAI Workshops · Systems Onboarding · Quality Signals',
    deliverables: [
      ['Role-Based Curricula', 'Training built around the exact SOPs and software your teams use'],
      ['Generative AI Enablement', 'Practical prompt engineering, governance, and daily AI adoption'],
      ['Consistent Onboarding Tracks', 'Structured ramp-up pathways for newly hired domestic & offshore staff'],
      ['Outcome Tracking', 'Measure learning effectiveness directly against operating KPIs'],
    ],
    ctaLabel: 'Explore training programmes',
    ctaTo: '/services/training',
    contactParam: 'Training & Development',
    icon: GraduationCap,
  },
];

export default function CapabilitiesStageSection() {
  const [activeId, setActiveId] = useState(CAPABILITY_CHAPTERS[0].id);
  const current = CAPABILITY_CHAPTERS.find((c) => c.id === activeId) || CAPABILITY_CHAPTERS[0];
  const ActiveIcon = current.icon;

  return (
    <section className="border-t border-[#e2eae8] bg-white py-20 lg:py-28">
      <div className="ei8-shell">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end" data-reveal="up">
          <div className="max-w-2xl">
            <div className="ei8-eyebrow mb-4">
              <span className="ei8-eyebrow-dot" />
              <span>02 / CAPABILITIES</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Four integrated pillars.{' '}
              <span className="text-[#22586d]">One operating rhythm.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#516873]">
            Select a capability below to inspect how Ei8 structures delivery across operations, data intelligence,
            hiring, and workforce enablement.
          </p>
        </div>

        {/* Horizontal Interactive Numbered Navigation */}
        <div
          className="mt-12 grid grid-cols-1 border-y border-[#e2eae8] sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="EI8 Service Pillars"
        >
          {CAPABILITY_CHAPTERS.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`group relative flex items-center gap-3.5 border-b border-[#e2eae8] px-4 py-5 text-left transition-colors sm:border-b-0 sm:border-r last:border-r-0 lg:px-6 ${
                  isActive ? 'bg-[#0b222d] text-white' : 'bg-white text-[#0b222d] hover:bg-[#f5f9f8]'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold tracking-wider ${
                    isActive ? 'text-[#72d6b8]' : 'text-[#22586d]'
                  }`}
                >
                  {item.index}
                </span>
                <Icon
                  size={17}
                  className={isActive ? 'text-[#72d6b8] shrink-0' : 'text-[#516873] shrink-0'}
                />
                <span className="text-sm font-bold leading-snug">{item.tab}</span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#72d6b8] to-[#0e9f77]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Split Asymmetric Editorial Stage */}
        <div
          key={current.id}
          role="tabpanel"
          className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-16 animate-[ei8-page-enter_0.4s_ease_both]"
        >
          {/* Left: Narrative + Hairline Deliverable Rows */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#097c5c]">
              <ActiveIcon size={15} />
              <span>{current.eyebrow}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
              {current.headline}
            </h3>

            <p className="mt-4 text-base leading-[1.75] text-[#516873]">{current.description}</p>

            {/* Hairline Deliverable Index — No Card Grid */}
            <div className="mt-8 divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
              {current.deliverables.map(([title, detail]) => (
                <div key={title} className="grid gap-1 py-4 sm:grid-cols-[0.44fr_0.56fr] sm:gap-6">
                  <div className="flex items-center gap-2.5 font-semibold text-sm text-[#0b222d]">
                    <Check size={15} className="shrink-0 text-[#0e9f77]" />
                    <span>{title}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#516873] pl-6 sm:pl-0">{detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to={current.ctaTo} className="ei8-btn ei8-btn-dark">
                {current.ctaLabel}
                <ArrowRight size={16} />
              </Link>
              <Link
                to={`/contact?service=${encodeURIComponent(current.contactParam)}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#22586d] hover:text-[#0e9f77] transition"
              >
                Scope this capability
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right: Editorial Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#0b222d]">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#071821]/85 via-[#071821]/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72d6b8]">
                  {current.index} · {current.captionTitle}
                </span>
                <p className="mt-1.5 text-sm font-medium text-white/90 sm:text-base">{current.captionNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
