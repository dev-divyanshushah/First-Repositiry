import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useCases } from '../data/useCases';

export default function UseCasesPage() {
  const [selectedSlug, setSelectedSlug] = useState(useCases[0]?.slug || 'manufacturing');
  const activeSector = useCases.find((u) => u.slug === selectedSlug) || useCases[0];

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-28">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#72d6b8]/15 blur-[130px]"
          aria-hidden="true"
        />
        <div className="ei8-shell relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
              <span className="ei8-eyebrow-dot" />
              <span>EI8 · USE CASE LIBRARY</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Practical business scenarios across{' '}
              <span className="text-[#72d6b8]">{useCases.length} industries.</span>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-[#b2cad2] lg:col-span-4">
            Real operational bottlenecks, the systems and models built to solve them, and the outcomes achieved.
          </p>
        </div>
      </section>

      {/* Interactive Playbook Explorer (Pure White, Non-Card Index) */}
      <section id="use-case-library" className="bg-white py-16 lg:py-24">
        <div className="ei8-shell">
          {/* Sector Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#e2eae8] pb-6">
            {useCases.map((uc) => {
              const isSelected = uc.slug === activeSector.slug;
              return (
                <button
                  key={uc.slug}
                  type="button"
                  onClick={() => setSelectedSlug(uc.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    isSelected
                      ? 'bg-[#0b222d] text-[#72d6b8]'
                      : 'border border-[#dce6e4] bg-white text-[#0b222d] hover:border-[#0e9f77]'
                  }`}
                >
                  {uc.number} · {uc.title}
                </button>
              );
            })}
          </div>

          {/* Active Sector Playbook */}
          {activeSector && (
            <div
              key={activeSector.slug}
              data-testid={`use-case-card-${activeSector.slug}`}
              className="mt-12 grid gap-12 lg:grid-cols-12 animate-[ei8-page-enter_0.35s_ease_both]"
            >
              {/* Left 5 Cols: Sector Overview + Photo */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl bg-[#0b222d]">
                  <img
                    src={activeSector.image}
                    alt={`${activeSector.title} use cases`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <span className="mt-6 block font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                  PLAYBOOK {activeSector.number} · {activeSector.cases.length} CASE STUDIES
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#0b222d] sm:text-4xl">
                  {activeSector.title}
                </h2>
                <p className="mt-2 text-sm font-semibold italic text-[#22586d]">{activeSector.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#516873]">{activeSector.casesIntro}</p>

                <div className="mt-7">
                  <Link to={`/use-cases/${activeSector.slug}`} className="ei8-btn ei8-btn-dark text-sm">
                    Open {activeSector.title} playbook <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              {/* Right 7 Cols: Editorial List of Individual Cases */}
              <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8] lg:col-span-7">
                {activeSector.cases.map((c, idx) => (
                  <Link
                    key={c.slug}
                    to={`/use-cases/${activeSector.slug}/${c.slug}`}
                    className="group block py-7 transition hover:bg-[#f8fbfa] sm:px-5 sm:-mx-5 sm:rounded-xl"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#097c5c]">
                          CASE {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition sm:text-2xl">
                          {c.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#516873]">{c.summary}</p>
                        {c.results && c.results.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-3">
                            {c.results.slice(0, 2).map((res) => (
                              <span
                                key={res}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b222d]"
                              >
                                <CheckCircle2 size={13} className="text-[#0e9f77] shrink-0" />
                                {res}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <ArrowUpRight
                        size={20}
                        className="mt-1 shrink-0 text-[#8aa2ac] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0e9f77]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
