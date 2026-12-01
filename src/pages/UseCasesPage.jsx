import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, Layers } from 'lucide-react';
import { useCases } from '../data/useCases';

const UseCasesPage = () => <div className="ei8-editorial-page ei8-use-cases-page bg-white">
  <section className="ei8-editorial-hero ei8-use-cases-hero relative bg-cover bg-center text-white py-28" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80)' }}>
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-blue-900/75 to-slate-900/85" />
    <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-emerald-200"><Layers size={14}/> EI8 · USE CASE LIBRARY</span>
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg">Use Cases</h1>
      <p className="text-xl text-blue-100 max-w-3xl mx-auto drop-shadow">Real business scenarios where data, analytics, and AI create measurable impact across industries.</p>
      <a href="#use-case-library" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">Browse use cases <ArrowDown size={16}/></a>
    </div>
  </section>

  <section id="use-case-library" className="bg-[#f4f3ec] py-16 lg:py-24">
    <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
      <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-emerald-700">INDUSTRY USE CASES</p><h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">How Ei8 Delivers Value Across Industries</h2><p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">Explore how leading organizations use analytics, automation, and AI to solve real business challenges.</p></div><div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">{useCases.map((uc)=><a key={uc.slug} href={`#case-${uc.slug}`} className="rounded-full border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50">{uc.title}</a>)}</div></div>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {useCases.map((uc, idx) => <Link id={`case-${uc.slug}`} key={uc.slug} to={`/use-cases/${uc.slug}`} data-testid={`use-case-card-${uc.slug}`} className="group scroll-mt-28 flex flex-col overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
          <div className="relative h-56 overflow-hidden sm:h-64"><img src={uc.image} alt={`${uc.title} use case`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#102f38]/85 via-[#102f38]/5 to-transparent"/><div className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#102f38]/65 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">Industry {String(idx+1).padStart(2,'0')}</div><div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3"><h3 className="text-3xl font-bold text-white sm:text-4xl">{uc.title}</h3><span className="shrink-0 rounded-full bg-[#c5f079] px-3 py-1.5 text-xs font-extrabold text-[#163b44]">{uc.cases.length} CASES</span></div></div>
          <div className="flex flex-1 flex-col p-6 sm:p-8"><p className="text-sm font-bold text-emerald-800">{uc.tagline}</p><p className="mt-3 text-sm leading-6 text-slate-600">{uc.description}</p><div className="mt-5 border-t border-slate-100 pt-5"><p className="text-[.68rem] font-extrabold uppercase tracking-[.16em] text-slate-400">Explore these challenges</p><ul className="mt-3 grid gap-2 sm:grid-cols-2">{uc.cases.map((c) => <li key={c.slug} className="flex items-start gap-2 text-sm font-medium leading-5 text-slate-700"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"/>{c.title}</li>)}</ul></div><span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#176b50]">Explore {uc.title} use cases <ArrowRight size={16} className="transition group-hover:translate-x-1"/></span></div>
        </Link>)}
      </div>
    </div>
  </section>
</div>;

export default UseCasesPage;
