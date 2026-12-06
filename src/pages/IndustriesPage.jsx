import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Factory,
  Heart,
  Landmark,
  Radio,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { industries } from '../data/industries';

const iconMap = { Factory, Landmark, ShoppingCart, Truck, Heart, Briefcase, Radio, Building2 };

export default function IndustriesPage() {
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
              <span>EI8 · INDUSTRY SOLUTIONS</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Domain Intelligence Across{' '}
              <span className="text-[#72d6b8]">{industries.length} Core Sectors.</span>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-[#b2cad2] lg:col-span-4">
            Every sector operates under distinct regulations, operational rhythms, and margin pressures. Explore how Ei8
            adapts execution to your world.
          </p>
        </div>
      </section>

      {/* Sector Anchor Strip */}
      <div className="border-b border-[#e2eae8] bg-white">
        <div className="ei8-shell flex flex-wrap items-center gap-2 py-4">
          <span className="mr-2 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#516873]">
            SECTORS:
          </span>
          {industries.map((item, idx) => (
            <a
              key={item.slug}
              href={`#${item.slug}`}
              className="rounded-full border border-[#dce6e4] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0b222d] transition hover:border-[#0e9f77] hover:bg-[#f5fbf9]"
            >
              0{idx + 1} · {item.title}
            </a>
          ))}
        </div>
      </div>

      {/* Alternating Full-Width Editorial Sector Rows (Zero 8-Card Grid) */}
      <section id="industry-directory" className="bg-white py-12 lg:py-20">
        <div className="ei8-shell divide-y divide-[#e2eae8]">
          {industries.map((item, idx) => {
            const Icon = iconMap[item.icon] || Building2;
            const isReversed = idx % 2 === 1;
            return (
              <article
                id={item.slug}
                key={item.slug}
                data-testid={`industry-card-${item.slug}`}
                className="scroll-mt-24 grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20 first:pt-6"
              >
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`} data-reveal="up">
                  <Link
                    to={`/industries/${item.slug}`}
                    className="group relative block overflow-hidden rounded-2xl bg-[#0b222d]"
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} industry`}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#071821]/80 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
                        <Icon size={16} /> SECTOR {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-[#72d6b8] group-hover:text-[#071821]">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                </div>

                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`} data-reveal="up">
                  <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#516873]">{item.short}</p>

                  {/* Challenge / Approach / Impact Hairline Breakdown */}
                  <div className="mt-7 grid gap-5 border-y border-[#e2eae8] py-5 sm:grid-cols-3">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#516873]">
                        CHALLENGE
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#516873]">{item.challenge}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#22586d]">
                        EI8 APPROACH
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#0b222d]">{item.solution}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#097c5c]">
                        IMPACT
                      </span>
                      <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#0b222d]">{item.impact}</p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/industries/${item.slug}`}
                      data-testid={`industry-learn-more-${item.slug}`}
                      className="ei8-btn ei8-btn-dark !py-2.5 !px-6 text-sm"
                    >
                      Explore {item.title} <ArrowRight size={15} />
                    </Link>
                    <Link
                      to={`/use-cases/${item.slug}`}
                      className="text-sm font-bold text-[#22586d] hover:text-[#0e9f77] transition"
                    >
                      View {item.title} case studies →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Sector Inquiry Band */}
      <section className="bg-[#071821] py-16 text-white lg:py-20">
        <div className="ei8-shell flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
              CUSTOM SECTOR ALIGNMENT
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Your Industry Context, Our Operating Methodology.
            </h2>
          </div>
          <Link to="/contact" className="ei8-btn ei8-btn-mint shrink-0 text-sm">
            Talk to Ei8 <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
