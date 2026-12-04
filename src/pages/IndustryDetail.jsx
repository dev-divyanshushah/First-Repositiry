import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { industries } from '../data/industries';

const IndustryDetail = () => {
  const { slug } = useParams();
  const item = industries.find((i) => i.slug === slug);
  if (!item) return <Navigate to="/industries" replace />;

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-24">
        <div className="ei8-shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              to="/industries"
              data-testid="back-to-industries-link"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#72d6b8] hover:text-white mb-6"
            >
              <ArrowLeft size={14} /> Back to Industries
            </Link>
            <h1
              data-testid="industry-detail-title"
              className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            >
              {item.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg font-medium text-[#72d6b8] sm:text-xl">{item.hero}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img src={item.image} alt={item.title} className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Sector Brief */}
      <section className="bg-white py-16 lg:py-24">
        <div className="ei8-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p
              data-testid="industry-detail-description"
              className="text-base leading-[1.8] text-[#516873] sm:text-lg"
            >
              {item.description}
            </p>

            {item.challengesNarrative && (
              <div className="mt-12 border-t border-[#e2eae8] pt-10">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-[#22586d]" />
                  <h2 className="font-display text-2xl font-bold text-[#0b222d] sm:text-3xl">
                    Business Challenges
                  </h2>
                </div>
                <p className="mt-4 text-base leading-[1.75] text-[#516873]">{item.challengesNarrative}</p>
              </div>
            )}

            {item.howWeHelp && item.howWeHelp.length > 0 && (
              <div className="mt-12 border-t border-[#e2eae8] pt-10">
                <h2 className="font-display text-2xl font-bold text-[#0b222d] sm:text-3xl mb-6">
                  How Ei8 Helps
                </h2>
                <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
                  {item.howWeHelp.map((h) => (
                    <div key={h.title} className="grid gap-3 py-5 sm:grid-cols-[0.42fr_0.58fr] sm:gap-6">
                      <div className="flex items-start gap-2.5 font-bold text-[#0b222d]">
                        <CheckCircle2 size={17} className="text-[#0e9f77] mt-0.5 shrink-0" />
                        <span>{h.title}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#516873]">{h.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {item.businessScenario && (
              <div className="mt-12 border-l-2 border-[#0e9f77] bg-[#f8fbfa] p-7 sm:p-9 rounded-r-2xl">
                <div className="flex items-center gap-2 text-[#097c5c]">
                  <Sparkles size={17} />
                  <h2 className="font-display text-xl font-bold text-[#0b222d]">Business Scenario</h2>
                </div>
                <p
                  data-testid="industry-detail-scenario"
                  className="mt-3 text-base leading-relaxed text-[#294552]"
                >
                  {item.businessScenario}
                </p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#dce6e4] bg-[#f8fbfa] p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                SECTOR FOCUS AREAS
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0b222d]">Typical Priorities</h3>
              <ul className="mt-5 space-y-3 border-b border-[#dce6e4] pb-6">
                {item.typicalChallenges?.map((c) => (
                  <li key={c} className="flex items-center gap-2.5 text-sm font-semibold text-[#0b222d]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0e9f77]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={`/use-cases/${item.slug}`}
                className="ei8-btn ei8-btn-dark mt-6 w-full justify-center text-sm"
              >
                Read {item.title} use cases <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="mt-3 inline-flex w-full justify-center text-xs font-bold text-[#22586d] hover:text-[#0e9f77]"
              >
                Discuss your {item.title.toLowerCase()} roadmap →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default IndustryDetail;
