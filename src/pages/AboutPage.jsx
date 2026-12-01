import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Target, Sparkles, ArrowRight, BarChart3, BrainCircuit, Workflow } from 'lucide-react';

const pillars = [
  { title: 'Data', icon: BarChart3 },
  { title: 'Analytics', icon: BarChart3 },
  { title: 'Artificial Intelligence', icon: BrainCircuit },
  { title: 'Automation', icon: Workflow },
  { title: 'Technology Consulting', icon: Compass },
];

const About = () => <div className="ei8-editorial-page ei8-about-page bg-white">
  <section className="ei8-editorial-hero ei8-about-hero relative bg-cover bg-center text-white py-24" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1576267423048-15c0040fec78?w=1920&q=80)' }}>
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-blue-900/75 to-slate-900/85" />
    <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-emerald-200">EI8 · WHO WE ARE</span>
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg">About Ei8</h1>
      <p className="text-xl text-blue-100 max-w-2xl mx-auto drop-shadow">Your Data Holds More Potential Than You Think.</p>
    </div>
  </section>

  <section className="bg-[#f4f3ec] py-16 lg:py-24">
    <div className="mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-[.72fr_1.28fr] lg:gap-20 lg:px-12">
      <div className="lg:sticky lg:top-32 lg:self-start"><p className="text-xs font-extrabold uppercase tracking-[.18em] text-emerald-700">Our point of view</p><h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">Make complexity useful.</h2><div className="mt-8 flex items-center gap-4 rounded-2xl bg-[#123742] p-5 text-white"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c5f079] text-[#163b44]"><Sparkles size={22}/></div><div><p className="font-bold">Data to decisions</p><p className="mt-1 text-sm text-white/65">Technology with a business purpose</p></div></div></div>
      <div className="space-y-6 text-lg leading-8 text-slate-600"><p>Businesses today generate more information than ever before, yet much of it remains fragmented, underutilized, or difficult to interpret. Without the right strategy, valuable opportunities stay hidden, decisions take longer, and growth becomes harder to sustain.</p><p>Ei8 bridges this gap by combining data analytics, artificial intelligence, automation, and business intelligence into practical solutions that solve real business challenges. We don't just implement technology, we create systems that enable better decisions, greater efficiency, and measurable business outcomes.</p><p>Whether you're optimizing operations, improving customer experiences, forecasting future trends, or building an AI-first organization, we become your long-term partner in transforming data into sustainable competitive advantage.</p></div>
    </div>
  </section>

  <section className="relative overflow-hidden bg-[#102f38] py-20 text-white lg:py-28">
    <div className="pointer-events-none absolute -right-24 -top-28 h-[32rem] w-[32rem] rounded-full bg-emerald-400/10 blur-3xl"/><div className="pointer-events-none absolute -bottom-44 -left-24 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-3xl"/>
    <div className="relative mx-auto max-w-[1320px] px-6 lg:px-12">
      <div className="mb-12 grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#c5f079]"><Sparkles size={14}/> WHAT DRIVES US</span><h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Our Vision &amp; Mission</h2></div><p className="max-w-2xl text-lg leading-7 text-[#b9ccca] lg:justify-self-end">Two ideas that shape every engagement, every dashboard, and every line of code we ship.</p></div>
      <div className="grid gap-5 lg:grid-cols-2">
        <article className="group relative min-h-[390px] overflow-hidden rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#1e5960] via-[#173f48] to-[#102f38] p-7 sm:p-10"><Compass className="absolute -bottom-8 -right-7 h-56 w-56 rotate-[-14deg] text-white/[.045] transition duration-700 group-hover:rotate-0"/><div className="relative"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#c5f079] text-[#163b44]"><Compass size={27}/></div><p className="mt-8 text-xs font-extrabold uppercase tracking-[.18em] text-[#c5f079]">Our Vision</p><h3 className="mt-3 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Your one-stop technology partner</h3><p className="mt-5 max-w-xl leading-7 text-white/80">To become a trusted technology consulting partner for businesses — bringing together the right technology, expertise, and solutions to make business simpler, smarter, and more efficient.</p><p className="mt-4 max-w-xl leading-7 text-white/60">We envision Ei8 as a one-stop technology partner where businesses can find the technical expertise and solutions they need to solve challenges, improve operations, make better decisions, and grow with confidence.</p></div></article>
        <article className="group relative min-h-[390px] overflow-hidden rounded-[1.7rem] bg-[#c5f079] p-7 text-[#163b44] sm:p-10"><Target className="absolute -bottom-8 -right-7 h-56 w-56 rotate-[-14deg] text-[#163b44]/[.055] transition duration-700 group-hover:rotate-0"/><div className="relative"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#163b44] text-[#c5f079]"><Target size={27}/></div><p className="mt-8 text-xs font-extrabold uppercase tracking-[.18em] text-emerald-900">Our Mission</p><h3 className="mt-3 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Technology, minus the complexity</h3><p className="mt-5 max-w-xl leading-7 text-[#294b45]">To simplify technology for businesses by understanding their challenges and delivering practical, scalable solutions across data, analytics, AI, automation, and technology consulting.</p><p className="mt-4 max-w-xl leading-7 text-[#3a5a53]">We aim to take the complexity out of technology — helping businesses identify what they actually need, implement the right solution, and turn technology into a meaningful business advantage.</p></div></article>
      </div>
      <div className="mt-8 flex flex-wrap gap-2.5">{pillars.map(({title,icon:Icon})=><span key={title} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:border-[#c5f079]/50 hover:bg-white/10"><Icon size={15} className="text-[#c5f079]"/>{title}</span>)}</div>
      <div className="mt-12 flex flex-col justify-between gap-5 rounded-[1.4rem] border border-white/10 bg-white/[.045] p-6 sm:flex-row sm:items-center sm:p-8"><div><p className="text-xl font-bold">Let’s make the next step clearer.</p><p className="mt-1 text-sm text-white/65">Talk to EI8 about the challenge your team is working through.</p></div><Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c5f079] px-5 py-3 font-bold text-[#163b44] transition hover:bg-white">Start a conversation <ArrowRight size={16}/></Link></div>
    </div>
  </section>
</div>;

export default About;
