import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useCases } from '../data/useCases';

const UseCaseDetail = () => {
  const { slug } = useParams();
  const uc = useCases.find((u) => u.slug === slug);
  if (!uc) return <Navigate to="/use-cases" replace />;

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-24">
        <div className="ei8-shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              to="/use-cases"
              data-testid="back-to-use-cases-link"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#72d6b8] hover:text-white mb-6"
            >
              <ArrowLeft size={14} /> Back to Use Cases
            </Link>
            <h1
              data-testid="use-case-detail-title"
              className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            >
              {uc.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg font-medium text-[#72d6b8]">{uc.tagline}</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#bdd2d9]">{uc.casesIntro}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img src={uc.image} alt={uc.title} className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial List of Sector Use Cases */}
      <section className="bg-white py-16 lg:py-24">
        <div className="ei8-shell">
          <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
            {uc.cases.map((c, idx) => (
              <Link
                key={c.slug}
                to={`/use-cases/${uc.slug}/${c.slug}`}
                data-testid={`use-case-sub-card-${c.slug}`}
                className="group grid items-start gap-6 py-9 transition hover:bg-[#f8fbfa] lg:grid-cols-12 lg:px-6 lg:-mx-6 lg:rounded-xl"
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs font-bold text-[#097c5c]">
                    {String(idx + 1).padStart(2, '0')} · {uc.title.toUpperCase()}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                    {c.title}
                  </h2>
                  <p className="mt-1.5 text-sm italic text-[#22586d]">{c.tagline}</p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#516873]">{c.summary}</p>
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

                <div className="flex items-center lg:col-span-2 lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#22586d] group-hover:text-[#0e9f77]">
                    Read brief <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default UseCaseDetail;
