import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { insights } from '../data/insights';

const Insights = () => (
  <div className="bg-white text-[#0b222d]">
    <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-24">
      <div className="ei8-shell max-w-4xl">
        <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
          <span className="ei8-eyebrow-dot" />
          <span>EI8 · INSIGHTS</span>
        </div>
        <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-6xl">
          Reports, Playbooks, and{' '}
          <span className="text-[#72d6b8]">Field Perspectives.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b2cad2] sm:text-lg">
          Practical ideas on data quality, decision intelligence, AI adoption, and modern operations.
        </p>
      </div>
    </section>

    <section className="bg-white py-16 lg:py-24">
      <div className="ei8-shell divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
        {insights.map((p, idx) => (
          <Link
            key={p.slug}
            to={`/insights/${p.slug}`}
            className="group grid items-center gap-8 py-9 transition hover:bg-[#f8fbfa] lg:grid-cols-12 lg:px-6 lg:-mx-6 lg:rounded-xl"
          >
            <div className="lg:col-span-3">
              <img
                src={p.image}
                alt={p.title}
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#097c5c]">
                0{idx + 1} · {p.category} · {p.date}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition sm:text-3xl">
                {p.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#516873] sm:text-base">{p.short}</p>
            </div>
            <div className="flex lg:col-span-2 lg:justify-end">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#22586d] group-hover:text-[#0e9f77]">
                Read <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  </div>
);

export default Insights;
