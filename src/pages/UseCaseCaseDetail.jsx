import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, Target, TrendingUp, Wrench } from 'lucide-react';
import { useCases } from '../data/useCases';

const UseCaseCaseDetail = () => {
  const { slug, caseSlug } = useParams();
  const uc = useCases.find((u) => u.slug === slug);
  if (!uc) return <Navigate to="/use-cases" replace />;

  const caseIndex = uc.cases.findIndex((c) => c.slug === caseSlug);
  const useCase = uc.cases[caseIndex];
  if (!useCase) return <Navigate to={`/use-cases/${uc.slug}`} replace />;

  const prevCase = uc.cases[(caseIndex - 1 + uc.cases.length) % uc.cases.length];
  const nextCase = uc.cases[(caseIndex + 1) % uc.cases.length];

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-24">
        <div className="ei8-shell max-w-5xl">
          <Link
            to={`/use-cases/${uc.slug}`}
            data-testid="back-to-industry-link"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#72d6b8] hover:text-white mb-6"
          >
            <ArrowLeft size={14} /> Back to {uc.title} Use Cases
          </Link>
          <span className="block font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#8db2bd]">
            {uc.title} · CASE {String(caseIndex + 1).padStart(2, '0')}
          </span>
          <h1
            data-testid="use-case-case-detail-title"
            className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl"
          >
            {useCase.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[#72d6b8] sm:text-xl">{useCase.tagline}</p>
        </div>
      </section>

      {/* Editorial Reading Canvas */}
      <section className="bg-white py-16 lg:py-24">
        <div className="ei8-shell max-w-4xl">
          {/* Challenge */}
          <div className="pb-12 border-b border-[#e2eae8]">
            <div className="flex items-center gap-3 mb-4">
              <Target className="h-5 w-5 text-[#22586d]" />
              <h2 className="font-display text-2xl font-bold text-[#0b222d] sm:text-3xl">The Challenge</h2>
            </div>
            <p className="text-base leading-[1.8] text-[#516873] sm:text-lg">{useCase.challenge}</p>
          </div>

          {/* What We Did */}
          <div className="py-12 border-b border-[#e2eae8]">
            <div className="flex items-center gap-3 mb-6">
              <ClipboardList className="h-5 w-5 text-[#22586d]" />
              <h2 className="font-display text-2xl font-bold text-[#0b222d] sm:text-3xl">Execution &amp; Approach</h2>
            </div>
            <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
              {useCase.whatWeDid.map((step, i) => (
                <div key={i} className="flex items-start gap-5 py-5">
                  <span className="font-mono text-xs font-bold text-[#097c5c] mt-1 shrink-0">
                    0{i + 1}
                  </span>
                  <p className="text-base leading-relaxed text-[#0b222d]">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Outcome */}
          <div className="my-12 border-l-2 border-[#0e9f77] bg-[#f8fbfa] p-7 sm:p-9 rounded-r-2xl">
            <div className="flex items-center gap-2.5 text-[#097c5c] mb-3">
              <TrendingUp size={18} />
              <h2 className="font-display text-2xl font-bold text-[#0b222d]">The Outcome</h2>
            </div>
            <p
              data-testid="use-case-case-detail-outcome"
              className="text-base leading-relaxed text-[#294552] mb-6"
            >
              {useCase.outcome}
            </p>
            {useCase.results && useCase.results.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {useCase.results.map((r, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d6e7e2] bg-white px-4 py-2 text-xs font-bold text-[#0b222d]"
                  >
                    <CheckCircle2 size={14} className="text-[#0e9f77]" />
                    {r}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Tools */}
          {useCase.tools && useCase.tools.length > 0 && (
            <div className="pb-12 border-b border-[#e2eae8]">
              <div className="flex items-center gap-2.5 mb-4">
                <Wrench size={17} className="text-[#22586d]" />
                <h2 className="font-display text-lg font-bold text-[#0b222d]">Stack &amp; Methods</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {useCase.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#dce6e4] bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-[#22586d]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="py-12 border-b border-[#e2eae8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#0b222d]">Solving a Similar Bottleneck?</h3>
              <p className="mt-1 text-sm text-[#516873]">Discuss your environment with our engineering and ops team.</p>
            </div>
            <Link
              to="/contact"
              data-testid="use-case-case-expert-cta"
              className="ei8-btn ei8-btn-dark shrink-0 text-sm"
            >
              Talk to us about a similar challenge <ArrowRight size={16} />
            </Link>
          </div>

          {/* Prev / Next */}
          <div className="grid sm:grid-cols-2 gap-6 pt-10">
            <Link
              to={`/use-cases/${uc.slug}/${prevCase.slug}`}
              className="group flex items-center gap-4 border-b border-[#e2eae8] pb-4 transition hover:border-[#0e9f77]"
            >
              <ArrowLeft className="w-5 h-5 text-[#22586d] shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#516873]">Previous case</p>
                <p className="font-display font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                  {prevCase.title}
                </p>
              </div>
            </Link>
            <Link
              to={`/use-cases/${uc.slug}/${nextCase.slug}`}
              className="group flex items-center justify-end gap-4 border-b border-[#e2eae8] pb-4 text-right transition hover:border-[#0e9f77]"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#516873]">Next case</p>
                <p className="font-display font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                  {nextCase.title}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#22586d] shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UseCaseCaseDetail;
