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
    tab: 'Managed Global Operations',
    eyebrow: 'OPERATIONAL SCALE',
    headline: 'A Dependable Offshore Extension Under Clear Ownership',
    description:
      'Build right-sized capacity across accounting, compliance, systems enablement, customer care, HR, and administration, managed day-to-day by Ei8 without carrying full in-house overhead.',
    image: teamOperationsImg,
    imageAlt: 'International operations team collaborating around a minimalist conference table',
    captionTitle: 'Managed Delivery Functions',
    captionNote: 'Accounting · Compliance · Tech Support · Customer Care · HR & Admin',
    deliverables: [
      {
        title: 'Accounting & Finance',
        detail: 'Bookkeeping, reconciliations, AP/AR, and scheduled financial reporting.',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80',
        link: '/services/managed-operations',
      },
      {
        title: 'Compliance & Governance',
        detail: 'Structured process administration and audit-ready documentation.',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80',
        link: '/services/managed-operations',
      },
      {
        title: 'Technology & Service Desk',
        detail: 'Dedicated IT help desk, user support, and routine infrastructure operations.',
        image: techEnvironmentImg,
        link: '/services/managed-operations',
      },
      {
        title: 'Customer Care & HR Admin',
        detail: 'Multi-channel customer support, onboarding coordination, and people ops.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80',
        link: '/services/managed-operations',
      },
    ],
    ctaLabel: 'Explore offshore operations',
    ctaTo: '/services/managed-operations',
    contactParam: 'Managed Global Operations',
    icon: Workflow,
  },
  {
    id: 'data-ai',
    index: '02',
    tab: 'Data, Analytics & AI',
    eyebrow: 'INTELLIGENT SYSTEMS',
    headline: 'Turn Fragmented Business Data into Live Executive Decisions',
    description:
      'Connect siloed ERP, CRM, and operational databases into governed data platforms, real-time Power BI and Tableau dashboards, predictive forecasting models, and practical workflow automation.',
    image: techEnvironmentImg,
    imageAlt: 'Senior engineers analyzing clean architectural diagrams in modern workspace',
    captionTitle: '6 Specialized Data & AI Practices',
    captionNote: 'Data Engineering · BI · Predictive Analytics · RPA · Custom Software · GenAI',
    deliverables: [
      {
        title: 'Data Engineering & ETL',
        detail: 'Unified cloud warehouses and governed pipelines across enterprise tools.',
        image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&w=900',
        link: '/capabilities/data-engineering',
      },
      {
        title: 'Executive Business Intelligence',
        detail: 'Real-time Power BI, Tableau, and self-service KPI visibility.',
        image: 'https://images.pexels.com/photos/669616/pexels-photo-669616.jpeg?auto=compress&w=900',
        link: '/capabilities/business-intelligence',
      },
      {
        title: 'Predictive & Margin Analytics',
        detail: 'Demand forecasting, credit risk modeling, and price optimization.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80',
        link: '/capabilities/advanced-analytics',
      },
      {
        title: 'Process Automation & GenAI',
        detail: 'RPA workflows, document processing, and responsible AI enablement.',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80',
        link: '/capabilities/process-automation',
      },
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
    headline: 'Domestic and Offshore Hiring, from Sourcing to Compliance',
    description:
      'Find, evaluate, and onboard specialist talent locally or offshore through one connected process covering role scoping, structured screening, joining coordination, and workforce compliance.',
    image: aboutArchitectureImg,
    imageAlt: 'Contemporary consulting office environment for global talent onboarding',
    captionTitle: 'Connected Talent Lifecycle',
    captionNote: 'Role Scoping · Candidate Pipeline · Structured Selection · Compliance',
    deliverables: [
      {
        title: 'Role Outcome Definition',
        detail: 'Align on exact skills, working model, and location before sourcing starts.',
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80',
        link: '/services/recruitment',
      },
      {
        title: 'Targeted Screening',
        detail: 'Curated candidate pipelines with structured technical and domain vetting.',
        image: teamOperationsImg,
        link: '/services/recruitment',
      },
      {
        title: 'Guided Onboarding',
        detail: 'Documentation, joining logistics, and day-one role orientation.',
        image: 'https://images.unsplash.com/photo-1576267423048-15c0040fec78?w=900&q=80',
        link: '/services/recruitment',
      },
      {
        title: 'Workforce Administration',
        detail: 'Ongoing employment compliance and HR coordination under one roof.',
        image: aboutArchitectureImg,
        link: '/services/recruitment',
      },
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
    headline: 'Role-Specific Upskilling That Shows Up in Daily Work',
    description:
      'Equip domestic and offshore teams with the practical operational, technical, and Generative AI skills needed to execute consistently across your real tools and workflows.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80',
    imageAlt: 'Team workshop and structured workforce enablement session',
    captionTitle: 'Applied Workforce Enablement',
    captionNote: 'Role Pathways · GenAI Workshops · Systems Onboarding · Quality Signals',
    deliverables: [
      {
        title: 'Role-Based Curricula',
        detail: 'Training built around the exact SOPs and software your teams use.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80',
        link: '/services/training',
      },
      {
        title: 'Generative AI Enablement',
        detail: 'Practical prompt engineering, governance, and daily AI adoption.',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80',
        link: '/services/training',
      },
      {
        title: 'Consistent Onboarding Tracks',
        detail: 'Structured ramp-up pathways for newly hired domestic & offshore staff.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80',
        link: '/services/training',
      },
      {
        title: 'Outcome Tracking',
        detail: 'Measure learning effectiveness directly against operating KPIs.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80',
        link: '/services/training',
      },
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
              <span>02 / CAPABILITIES &amp; SERVICES</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Four Integrated Pillars.{' '}
              <span className="text-[#22586d]">One Operating Rhythm.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#516873]">
            Select a service pillar below to explore the specialized functions, delivery pods, and visuals inside each
            capability.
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

        {/* Active Service Intro + Photo Cards Inside Each Service */}
        <div
          key={current.id}
          role="tabpanel"
          className="mt-12 animate-[ei8-page-enter_0.4s_ease_both]"
        >
          {/* Top Summary Split */}
          <div className="grid items-end gap-8 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#097c5c]">
                <ActiveIcon size={15} />
                <span>{current.eyebrow}</span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
                {current.headline}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-[1.75] text-[#516873]">{current.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
              <Link to={current.ctaTo} className="ei8-btn ei8-btn-dark text-sm">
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

          {/* Photo Cards Grid Inside the Selected Service */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {current.deliverables.map((card, idx) => (
              <Link
                key={card.title}
                to={card.link}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce6e4] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e9f77] hover:shadow-[0_20px_48px_rgba(11,34,45,0.09)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0b222d]">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#071821]/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#071821]/80 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#72d6b8] backdrop-blur-sm">
                    {current.index}.{idx + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                      {card.title}
                    </h4>
                    <Check size={16} className="mt-1 shrink-0 text-[#0e9f77]" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#516873] flex-1">{card.detail}</p>
                  {current.id !== 'training' && (
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#22586d] group-hover:text-[#0e9f77]">
                      Explore <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
