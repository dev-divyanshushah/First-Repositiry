import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, Landmark, ShoppingCart, Truck, Heart, Briefcase, Radio, Building2, ArrowRight, ArrowDown } from 'lucide-react';
import { industries } from '../data/industries';

const iconMap = { Factory, Landmark, ShoppingCart, Truck, Heart, Briefcase, Radio, Building2 };
const Industries = () => <div className="ei8-editorial-page ei8-industries-page bg-white">
  <section className="ei8-editorial-hero ei8-industries-hero relative bg-cover bg-center text-white py-28" style={{ backgroundImage: 'url(https://images.pexels.com/photos/5466277/pexels-photo-5466277.jpeg?auto=compress&w=1920)' }}>
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-blue-900/75 to-slate-900/85" />
    <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-emerald-200">EI8 · INDUSTRY SOLUTIONS</span>
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg">Industries We Empower</h1>
      <p className="text-xl text-blue-100 max-w-3xl mx-auto drop-shadow">Every industry generates data. Every industry faces different challenges.</p>
      <a href="#industry-directory" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">Explore industry solutions <ArrowDown size={16}/></a>
    </div>
  </section>

  <section className="bg-[#f4f3ec] py-14 lg:py-20">
    <div className="mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-[.82fr_1.18fr] lg:px-12">
      <div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-emerald-700">Context matters</p><h2 className="mt-3 max-w-lg font-display text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">Solutions shaped around how your industry works.</h2></div>
      <div className="space-y-4 text-base leading-7 text-slate-600 lg:pt-2"><p>At Ei8, we understand that no two industries operate alike. While technology forms the foundation of digital transformation, the real value lies in applying analytics, automation, and AI to solve industry-specific business challenges.</p><p>Our solutions are designed around operational realities, regulatory requirements, customer expectations, and market dynamics unique to each sector helping organizations transform data into measurable business outcomes.</p></div>
    </div>
  </section>

  <section id="industry-directory" className="bg-[#f4f3ec] pb-24 pt-8 lg:pt-12">
    <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><div><p className="text-xs font-extrabold uppercase tracking-[.18em] text-emerald-700">Explore by sector</p><h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">Industry-Specific Solutions</h2><p className="mt-3 max-w-2xl text-lg leading-7 text-slate-600">Deep domain knowledge across key sectors we speak your language and understand your challenges.</p></div><div className="flex max-w-xl flex-wrap gap-2">{industries.map((item) => <a key={item.slug} href={`#${item.slug}`} className="rounded-full border border-slate-300 bg-white/70 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50">{item.title}</a>)}</div></div>
      <div className="grid items-stretch gap-5 lg:grid-cols-2">
        {industries.map((item, idx) => { const Icon = iconMap[item.icon] || Building2; return <article id={item.slug} key={item.slug} data-testid={`industry-card-${item.slug}`} className="group scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="relative h-56 overflow-hidden sm:h-64"><img src={item.image} alt={`${item.title} industry`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#102f38]/80 via-[#102f38]/10 to-transparent"/><div className="absolute bottom-5 left-5 flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c5f079] text-[#163b44] shadow-lg"><Icon size={23}/></span><div><span className="block text-xs font-bold uppercase tracking-[.16em] text-white/70">Industry {String(idx+1).padStart(2,'0')}</span><h3 className="mt-1 text-2xl font-bold text-white">{item.title}</h3></div></div></div>
          <div className="p-6 sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><div><span className="text-[.68rem] font-extrabold uppercase tracking-[.17em] text-slate-400">The challenge</span><p className="mt-2 text-sm leading-6 text-slate-600">{item.challenge}</p></div><div><span className="text-[.68rem] font-extrabold uppercase tracking-[.17em] text-emerald-700">EI8 approach</span><p className="mt-2 text-sm leading-6 text-slate-600">{item.solution}</p></div></div><div className="mt-5 flex flex-col justify-between gap-4 rounded-xl bg-[#edf5ee] p-4 sm:flex-row sm:items-center"><p className="text-sm leading-6 text-[#24483d]"><span className="mr-2 font-extrabold uppercase tracking-wider text-emerald-800">Impact</span>{item.impact}</p><Link to={`/industries/${item.slug}`} data-testid={`industry-learn-more-${item.slug}`} className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#176b50]">Explore sector <ArrowRight size={16} className="transition group-hover:translate-x-1"/></Link></div></div>
        </article>; })}
      </div>
      <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[1.5rem] bg-[#123742] p-7 text-white sm:flex-row sm:items-center sm:p-9"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#b8ed77]">Your industry not listed?</p><p className="mt-2 text-xl font-semibold">Let’s talk about your business context.</p></div><Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#c5f079] px-5 py-3 font-bold text-[#163b44] transition hover:bg-white">Talk to EI8 <ArrowRight size={16}/></Link></div>
    </div>
  </section>
</div>;
export default Industries;
