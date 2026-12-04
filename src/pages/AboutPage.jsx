import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BrainCircuit, Compass, Target, Workflow } from 'lucide-react';
import aboutArchitectureImg from '../assets/about-architecture.jpg';
import teamOperationsImg from '../assets/team-operations.jpg';

const pillars = [
  { title: 'Data Foundations', desc: 'Clean, governed pipelines across ERP, finance, and operational databases.', icon: BarChart3 },
  { title: 'Executive Analytics', desc: 'Real-time KPI clarity replacing static spreadsheet reconciliations.', icon: BarChart3 },
  { title: 'Artificial Intelligence', desc: 'Predictive forecasting, anomaly detection, and practical GenAI adoption.', icon: BrainCircuit },
  { title: 'Process Automation', desc: 'Intelligent workflow orchestration eliminating repetitive manual friction.', icon: Workflow },
  { title: 'Technology & Talent', desc: 'Dedicated domestic and offshore specialists aligned to business outcomes.', icon: Compass },
];

export default function About() {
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
              Your business holds more potential{' '}
              <span className="text-[#72d6b8]">than fragmented systems allow.</span>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-[#b2cad2] lg:col-span-4">
            We exist to make operational complexity useful — uniting people, process, and technology under one
            accountable partner.
          </p>
        </div>
      </section>

      {/* Pure White Editorial Story + Architectural Studio Photography */}
      <section className="bg-white py-20 lg:py-28">
        <div className="ei8-shell grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28" data-reveal="left">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
              OUR POINT OF VIEW
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Make complexity useful.
            </h2>
            <p className="mt-4 text-sm font-medium text-[#22586d]">
              Technology with a clear operational purpose.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl">
              <img
                src={aboutArchitectureImg}
                alt="Ei8 contemporary studio architecture"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 text-base leading-[1.8] text-[#516873] sm:text-lg lg:col-span-7" data-reveal="right">
            <p>
              Businesses today generate more information than ever before, yet much of it remains fragmented,
              underutilized, or difficult to interpret. Without the right operational structure, valuable opportunities
              stay hidden, decisions take longer, and growth becomes harder to sustain.
            </p>
            <p>
              Ei8 bridges this gap by combining managed offshore operations, talent acquisition, data analytics,
              artificial intelligence, automation, and business intelligence into practical systems that solve real
              business challenges. We do not simply implement software — we build operating models that enable better
              decisions, greater efficiency, and measurable outcomes.
            </p>
            <p>
              Whether you are scaling offshore capacity, improving customer experiences, forecasting demand, or
              equipping your workforce for the AI era, we operate as your long-term partner in turning execution into a
              durable competitive advantage.
            </p>

            <div className="pt-6">
              <img
                src={teamOperationsImg}
                alt="Ei8 executive collaboration"
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Navy Contrast Band: Vision & Mission (Asymmetric Typographic Split — No Cards) */}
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
                To become a trusted consulting and operational partner for ambitious enterprises — bringing together the
                right technology, specialist talent, and managed delivery to make business simpler, smarter, and more
                resilient.
              </p>
            </div>

            <div className="py-10 lg:py-14 lg:pl-14">
              <div className="inline-flex items-center gap-2.5 text-[#72d6b8]">
                <Target size={20} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em]">OUR MISSION</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight text-white">
                Technology and scale, minus the complexity
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[#b2cad2]">
                To simplify enterprise technology and distributed operations by understanding real workflows first,
                deploying practical scalable systems across data, AI, and automation, and maintaining clear ownership
                from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pure White Core Pillars Index */}
      <section className="bg-white py-20 lg:py-24">
        <div className="ei8-shell">
          <div className="flex flex-col justify-between gap-6 border-b border-[#e2eae8] pb-10 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                CORE DISCIPLINES
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0b222d] sm:text-4xl">
                Five disciplines connected under one roof.
              </h2>
            </div>
            <Link to="/contact" className="ei8-btn ei8-btn-dark shrink-0 text-sm">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>

          <div className="divide-y divide-[#e2eae8] border-b border-[#e2eae8]">
            {pillars.map(({ title, desc, icon: Icon }, idx) => (
              <div key={title} className="grid items-center gap-4 py-6 sm:grid-cols-[0.45fr_0.55fr]">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold text-[#22586d]">0{idx + 1}</span>
                  <Icon size={18} className="text-[#0e9f77]" />
                  <h3 className="font-display text-xl font-bold text-[#0b222d]">{title}</h3>
                </div>
                <p className="text-sm text-[#516873] sm:text-base">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
