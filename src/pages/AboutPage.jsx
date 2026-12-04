import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Compass,
  GraduationCap,
  Layers3,
  Target,
  Users,
  Workflow,
} from 'lucide-react';
import aboutArchitectureImg from '../assets/about-architecture.jpg';
import teamOperationsImg from '../assets/team-operations.jpg';

const operatingPrinciples = [
  {
    id: 'clarity',
    num: '01',
    title: 'Clarity Before Automation',
    headline: 'We fix the workflow before writing a line of code.',
    body: 'Automating a broken process only accelerates confusion. Every Ei8 engagement begins by mapping operational handoffs, ownership boundaries, and decision bottlenecks so technology amplifies a sound operating model.',
    metricLabel: 'DIAGNOSTIC FIRST',
    metricValue: 'Process & data audit before build',
  },
  {
    id: 'convergence',
    num: '02',
    title: 'People & Systems Together',
    headline: 'Talent and technology designed as one unit.',
    body: 'Most vendors separate staffing from engineering — leaving clients to coordinate between disconnected teams. Ei8 pairs dedicated domestic and offshore specialists directly with the BI, automation, and software tools they run.',
    metricLabel: 'UNIFIED MODEL',
    metricValue: 'Operations + engineering under one roof',
  },
  {
    id: 'governance',
    num: '03',
    title: 'Transparent Governance',
    headline: 'Visible delivery rhythms from day one.',
    body: 'Executive teams should never have to chase status updates. We establish clear service measures, documented SOPs, and live KPI reporting early so operational performance is observable at every level.',
    metricLabel: 'CLEAR OWNERSHIP',
    metricValue: 'Live KPI visibility & structured SLAs',
  },
  {
    id: 'compounding',
    num: '04',
    title: 'Outcomes Over Output',
    headline: 'Measured by business impact, not hours logged.',
    body: 'Whether reducing month-end close cycles, eliminating stockouts, or scaling customer care capacity, our teams stay anchored to tangible operational improvements that compound quarter after quarter.',
    metricLabel: 'LONG-TERM PARTNER',
    metricValue: 'Continuous refinement on live data',
  },
];

const ecosystemLinks = [
  {
    title: 'Managed Offshore Operations',
    desc: 'Dedicated pods for accounting, compliance, technology support, customer care, and HR administration.',
    to: '/services/managed-operations',
    icon: Workflow,
  },
  {
    title: 'Data, Analytics & Technology',
    desc: 'Governed ETL pipelines, executive Power BI & Tableau dashboards, predictive models, RPA, and GenAI.',
    to: '/capabilities',
    icon: BarChart3,
  },
  {
    title: 'Domestic & Offshore Recruitment',
    desc: 'End-to-end sourcing, technical vetting, guided onboarding, and ongoing compliance management.',
    to: '/services/recruitment',
    icon: Users,
  },
  {
    title: 'Workforce Training & AI Enablement',
    desc: 'Role-aligned upskilling and practical Generative AI workshops built around real daily workflows.',
    to: '/services/training',
    icon: GraduationCap,
  },
  {
    title: 'Insigrow & Shifts Software',
    desc: 'Purpose-built products for live business telemetry and multi-timezone workforce shift coordination.',
    to: '/products',
    icon: Layers3,
  },
];

export default function About() {
  const [activePrinciple, setActivePrinciple] = useState(operatingPrinciples[0].id);
  const currentPrinciple =
    operatingPrinciples.find((p) => p.id === activePrinciple) || operatingPrinciples[0];

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-28">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#0e9f77]/20 blur-[130px]"
          aria-hidden="true"
        />
        <div className="ei8-shell relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
              <span className="ei8-eyebrow-dot" />
              <span>EI8 · WHO WE ARE</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              The operating partner for businesses built to{' '}
              <span className="text-[#72d6b8]">scale with clarity.</span>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-[#b2cad2] lg:col-span-4">
            Ei8 brings operations, specialist talent, data intelligence, and practical AI together — so growing
            organizations never have to stitch together fragmented partners.
          </p>
        </div>
      </section>

      {/* Pure White Editorial Founding Thesis + Studio Photography */}
      <section className="bg-white py-20 lg:py-28">
        <div className="ei8-shell grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28" data-reveal="left">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
              OUR THESIS
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Software alone never fixed an operating model.
            </h2>
            <blockquote className="mt-6 border-l-2 border-[#0e9f77] pl-5 text-base font-medium leading-relaxed text-[#22586d]">
              &ldquo;Tools do not create visibility on their own, and headcount alone does not create leverage. Durable
              scale happens when people, workflows, and data operate as a single system.&rdquo;
            </blockquote>
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#e2eae8]">
              <img
                src={aboutArchitectureImg}
                alt="Ei8 contemporary studio architecture"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 text-base leading-[1.82] text-[#516873] sm:text-lg lg:col-span-7" data-reveal="right">
            <p className="text-xl font-semibold leading-relaxed text-[#0b222d]">
              Most mid-market and enterprise teams face the same structural tension: operational demands grow faster than
              internal capacity, while business-critical data remains locked inside disconnected spreadsheets and
              legacy software.
            </p>
            <p>
              To solve that, companies traditionally hire multiple separate vendors — an outsourcing agency for
              back-office volume, a recruiter for local gaps, a BI consultancy for dashboards, and a software firm for
              automation. The result is more coordination overhead for leadership, not less.
            </p>
            <p>
              Ei8 was founded to replace that fragmentation with a unified model. From our delivery base in India, we
              partner with executive teams across manufacturing, financial services, retail, healthcare, logistics,
              telecommunications, professional services, and the public sector — combining dedicated human capability
              with modern data engineering and AI.
            </p>
            <p>
              Whether we are standing up a managed finance and compliance pod, building predictive demand models,
              training teams on Generative AI, or deploying Insigrow and Shifts, every workstream shares one standard:
              clear ownership, measurable progress, and zero unnecessary complexity.
            </p>

            <div className="pt-4">
              <img
                src={teamOperationsImg}
                alt="Ei8 executive collaboration"
                className="aspect-[16/9] w-full rounded-2xl border border-[#e2eae8] object-cover"
              />
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#516873]">
                CROSS-FUNCTIONAL DELIVERY · OPERATIONS, ANALYTICS &amp; TALENT LEADERSHIP
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Operating Principles (Pure White Band) */}
      <section className="border-t border-[#e2eae8] bg-white py-20 lg:py-28">
        <div className="ei8-shell">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal="up">
            <div className="max-w-2xl">
              <div className="ei8-eyebrow mb-4">
                <span className="ei8-eyebrow-dot" />
                <span>HOW WE OPERATE</span>
              </div>
              <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
                Four principles behind{' '}
                <span className="text-[#22586d]">every engagement.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#516873] sm:text-base">
              Select a principle to see how Ei8 structures accountability, delivery cadence, and technology adoption.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8] lg:col-span-5">
              {operatingPrinciples.map((p) => {
                const isActive = p.id === activePrinciple;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePrinciple(p.id)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition ${
                      isActive ? 'bg-[#0b222d] text-white' : 'bg-white text-[#0b222d] hover:bg-[#f5f9f8]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-[#72d6b8]' : 'text-[#097c5c]'
                        }`}
                      >
                        {p.num}
                      </span>
                      <span className="font-display text-lg font-bold">{p.title}</span>
                    </div>
                    <ArrowRight
                      size={16}
                      className={isActive ? 'text-[#72d6b8]' : 'text-[#8aa2ac]'}
                    />
                  </button>
                );
              })}
            </div>

            <div
              key={currentPrinciple.id}
              className="flex flex-col justify-between rounded-2xl border border-[#dce6e4] bg-[#f8fbfa] p-8 sm:p-10 lg:col-span-7 animate-[ei8-page-enter_0.35s_ease_both]"
            >
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                  PRINCIPLE {currentPrinciple.num} · {currentPrinciple.title}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#0b222d] sm:text-3xl">
                  {currentPrinciple.headline}
                </h3>
                <p className="mt-4 text-base leading-[1.78] text-[#516873]">{currentPrinciple.body}</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#dce6e4] pt-6">
                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#22586d]">
                    {currentPrinciple.metricLabel}
                  </span>
                  <span className="mt-1 block text-sm font-bold text-[#0b222d]">
                    {currentPrinciple.metricValue}
                  </span>
                </div>
                <Link
                  to="/use-cases"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#097c5c] hover:underline"
                >
                  See this in client engagements <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy Contrast Band: Vision & Mission */}
      <section className="bg-[#071821] py-20 text-white lg:py-28">
        <div className="ei8-shell">
          <div className="border-b border-white/15 pb-10">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-4">
              <span className="ei8-eyebrow-dot" />
              <span>WHAT DRIVES US</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Vision &amp; Mission
            </h2>
          </div>

          <div className="grid divide-y divide-white/15 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div className="py-10 lg:py-14 lg:pr-14">
              <div className="inline-flex items-center gap-2.5 text-[#72d6b8]">
                <Compass size={20} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em]">OUR VISION</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight text-white">
                Your one-stop technology and operations partner
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[#b2cad2]">
                To be the trusted operational and technology consulting partner that ambitious enterprises rely on —
                bringing together specialist talent, disciplined delivery, and modern intelligence so organizations
                operate with greater speed, resilience, and confidence.
              </p>
            </div>

            <div className="py-10 lg:py-14 lg:pl-14">
              <div className="inline-flex items-center gap-2.5 text-[#72d6b8]">
                <Target size={20} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em]">OUR MISSION</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight text-white">
                Enterprise scale and intelligence, minus the complexity
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[#b2cad2]">
                To strip unnecessary friction out of modern business operations by understanding real workflows first,
                deploying practical scalable systems across data, AI, and automation, and sustaining clear ownership
                from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pure White Connected Ecosystem Index */}
      <section className="bg-white py-20 lg:py-24">
        <div className="ei8-shell">
          <div className="flex flex-col justify-between gap-6 border-b border-[#e2eae8] pb-10 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                CONNECTED ECOSYSTEM
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0b222d] sm:text-4xl">
                Five capabilities aligned under one roof.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/careers" className="ei8-btn ei8-btn-outline-dark shrink-0 text-sm">
                Careers at Ei8
              </Link>
              <Link to="/contact" className="ei8-btn ei8-btn-dark shrink-0 text-sm">
                Start a conversation <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#e2eae8] border-b border-[#e2eae8]">
            {ecosystemLinks.map(({ title, desc, to, icon: Icon }, idx) => (
              <Link
                key={title}
                to={to}
                className="group grid items-center gap-4 py-6 transition hover:bg-[#f8fbfa] sm:grid-cols-[0.44fr_0.5fr_0.06fr] sm:px-4 sm:-mx-4 sm:rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold text-[#22586d]">0{idx + 1}</span>
                  <Icon size={18} className="text-[#0e9f77] shrink-0" />
                  <h3 className="font-display text-xl font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                    {title}
                  </h3>
                </div>
                <p className="text-sm text-[#516873] sm:text-base">{desc}</p>
                <div className="hidden sm:flex justify-end">
                  <ArrowUpRight size={18} className="text-[#8aa2ac] group-hover:text-[#0e9f77] transition" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
