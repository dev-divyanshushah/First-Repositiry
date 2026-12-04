import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Brain,
  Check,
  Database,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { services } from '../data/Capabilities';

const iconMap = { Database, BarChart3, Brain, TrendingUp, Workflow, Boxes };

export default function CapabilitiesPage() {
  const [selectedSlug, setSelectedSlug] = useState(services[0]?.slug);

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-28">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#0e9f77]/20 blur-[120px]"
          aria-hidden="true"
        />
        <div className="ei8-shell relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
              <span className="ei8-eyebrow-dot" />
              <span>DATA, ANALYTICS &amp; TECHNOLOGY</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Six engineering and intelligence practices built for{' '}
              <span className="text-[#72d6b8]">measurable execution.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-[#b2cad2]">
              From governed cloud data foundations to predictive models, RPA workflows, and enterprise Generative AI
              enablement.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/use-cases" className="ei8-btn ei8-btn-mint !py-2.5 !px-5 text-sm">
                See practices in action <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <div className="border-b border-[#e2eae8] bg-white">
        <div className="ei8-shell flex flex-wrap items-center gap-2 py-4">
          <span className="mr-2 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#516873]">
            JUMP TO:
          </span>
          {services.map((s, idx) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              onClick={() => setSelectedSlug(s.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                selectedSlug === s.slug
                  ? 'bg-[#0b222d] text-[#72d6b8]'
                  : 'border border-[#dce6e4] bg-white text-[#0b222d] hover:border-[#0e9f77]'
              }`}
            >
              0{idx + 1} · {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Alternating Editorial Split Rows — Zero Repetitive Card Grid */}
      <section className="bg-white py-12 lg:py-20">
        <div className="ei8-shell divide-y divide-[#e2eae8]">
          {services.map((s, idx) => {
            const Icon = iconMap[s.icon] || Database;
            const isReversed = idx % 2 === 1;
            return (
              <article
                id={s.slug}
                key={s.slug}
                data-testid={`capability-card-${s.slug}`}
                className="scroll-mt-24 grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20 first:pt-6"
              >
                {/* Visual */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`} data-reveal="up">
                  <Link
                    to={`/capabilities/${s.slug}`}
                    className="group relative block overflow-hidden rounded-2xl bg-[#0b222d]"
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#071821]/80 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
                        <Icon size={16} /> PRACTICE 0{idx + 1}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-[#72d6b8] group-hover:text-[#071821]">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                </div>

                {/* Editorial Content */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`} data-reveal="up">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                    {s.short}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-base leading-[1.75] text-[#516873]">{s.cardDescription}</p>

                  {/* Problem -> Approach -> Outcome Hairline Matrix */}
                  <div className="mt-7 grid gap-5 border-y border-[#e2eae8] py-5 sm:grid-cols-3">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#516873]">
                        THE FRICTION
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#516873]">{s.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#22586d]">
                        CORE FOCUS
                      </span>
                      <ul className="mt-1.5 space-y-1">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-center gap-1.5 text-xs font-semibold text-[#0b222d]">
                            <Check size={12} className="text-[#0e9f77] shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#097c5c]">
                        OUTCOME
                      </span>
                      <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#0b222d]">{s.outcome}</p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <Link to={`/capabilities/${s.slug}`} className="ei8-btn ei8-btn-dark !py-2.5 !px-6 text-sm">
                      Explore {s.title} <ArrowRight size={15} />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent('Data, Analytics & AI')}`}
                      className="text-sm font-bold text-[#22586d] hover:text-[#0e9f77] transition"
                    >
                      Scope this practice →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
