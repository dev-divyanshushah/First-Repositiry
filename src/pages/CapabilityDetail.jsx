import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { services } from '../data/Capabilities';

const CapabilityDetail = () => {
  const { slug } = useParams();
  const capability = services.find((s) => s.slug === slug);
  if (!capability) return <Navigate to="/capabilities" replace />;

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Split Hero */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-24">
        <div className="ei8-shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              to="/capabilities"
              data-testid="back-to-capabilities-link"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#72d6b8] hover:text-white mb-6"
            >
              <ArrowLeft size={14} /> Back to Capabilities
            </Link>
            <h1
              data-testid="capability-detail-title"
              className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            >
              {capability.title}
            </h1>
            <p className="mt-4 text-lg font-medium text-[#72d6b8]">{capability.short}</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#bdd2d9] sm:text-lg">
              {capability.hero}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src={capability.image}
                alt={capability.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Overview + Sticky Outcome Brief */}
      <section className="bg-white py-16 lg:py-24">
        <div className="ei8-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
              PRACTICE OVERVIEW
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#0b222d]">
              Architecture &amp; Execution
            </h2>
            <p
              data-testid="capability-detail-description"
              className="mt-5 text-base leading-[1.8] text-[#516873] sm:text-lg whitespace-pre-line"
            >
              {capability.description}
            </p>

            {capability.businessInAction && (
              <div className="mt-12 border-l-2 border-[#0e9f77] bg-[#f8fbfa] p-7 sm:p-9 rounded-r-2xl">
                <div className="flex items-center gap-2 text-[#097c5c]">
                  <Sparkles size={17} />
                  <h3 className="font-display text-xl font-bold text-[#0b222d]">Business in Action</h3>
                </div>
                <p
                  data-testid="capability-detail-business-in-action"
                  className="mt-3 text-base leading-relaxed text-[#294552]"
                >
                  {capability.businessInAction}
                </p>
              </div>
            )}

            <div className="mt-12">
              <h3 className="font-display text-2xl font-bold text-[#0b222d] mb-5">Core Focus Areas</h3>
              <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
                {capability.features.map((f, idx) => (
                  <div key={f} className="flex items-center gap-4 py-4">
                    <span className="font-mono text-xs font-bold text-[#22586d]">0{idx + 1}</span>
                    <CheckCircle2 size={18} className="text-[#0e9f77] shrink-0" />
                    <span className="text-base font-semibold text-[#0b222d]">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#dce6e4] bg-[#f8fbfa] p-8">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                BUSINESS IMPACT
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#0b222d]">Expected Outcomes</h3>
              <ul className="mt-6 space-y-4 border-b border-[#dce6e4] pb-6">
                {capability.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm font-semibold text-[#0b222d]">
                    <CheckCircle2 size={17} className="text-[#0e9f77] mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={`/contact?service=${encodeURIComponent('Data, Analytics & AI')}`}
                data-testid="talk-to-expert-cta"
                className="ei8-btn ei8-btn-dark mt-6 w-full justify-center text-sm"
              >
                Talk to an expert <ArrowRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default CapabilityDetail;
