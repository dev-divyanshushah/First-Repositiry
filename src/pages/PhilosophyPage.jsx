import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers3, Users, Workflow } from 'lucide-react';

const principles = [
  { icon: Users, title: 'People Make Progress Possible', text: 'Good systems begin with the people doing the work. We build capability, ownership and trust into every engagement.' },
  { icon: Workflow, title: 'Work Should Flow End to End', text: 'We look across handoffs and teams to make operations simpler, more connected and easier to improve.' },
  { icon: Layers3, title: 'Technology Should Serve a Purpose', text: 'Data, automation and AI matter when they help people make better decisions and deliver meaningful outcomes.' },
];

export default function PhilosophyPage() {
  return <main className="bg-white text-[#0b222d]">
    <section className="relative overflow-hidden bg-[#071821] py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#0e9f77]/20 blur-[130px]" />
      <div className="ei8-shell relative max-w-5xl">
        <div className="ei8-eyebrow ei8-eyebrow-light mb-6"><span className="ei8-eyebrow-dot"/><span>THE EI8 PHILOSOPHY</span></div>
        <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-[-0.04em] sm:text-7xl">Make Complexity <span className="text-[#72d6b8]">Useful.</span></h1>
        <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#b2cad2] sm:text-xl">We believe businesses do their best work when people, operations, data and technology move together. Our role is to bring those parts into focus, and turn that clarity into progress.</p>
      </div>
    </section>
    <section className="py-20 lg:py-28"><div className="ei8-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5"><span className="font-mono text-xs font-bold uppercase tracking-[.16em] text-[#097c5c]">HOW WE SEE THE WORK</span><h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Better Work Comes from Connected Thinking.</h2></div>
      <div className="space-y-5 text-lg leading-[1.8] text-[#516873] lg:col-span-7"><p>Complexity is part of growth. It becomes a problem when teams have to navigate disconnected systems, unclear ownership and information that arrives too late to help.</p><p>Ei8 brings managed global operations, specialist talent, data intelligence and practical automation into one cohesive operating model. We start by understanding the real work, then shape the right people, processes and tools around it.</p><p>We value useful progress over novelty: clear accountability, thoughtful technology and improvements teams can see in their day-to-day work.</p></div>
    </div></section>
    <section className="border-y border-[#e2eae8] bg-[#f7faf9] py-20 lg:py-24"><div className="ei8-shell"><div className="max-w-2xl"><span className="font-mono text-xs font-bold uppercase tracking-[.16em] text-[#097c5c]">WHAT GUIDES US</span><h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Principles We Put into Practice.</h2></div><div className="mt-10 grid gap-8 md:grid-cols-3">{principles.map(({icon:Icon,title,text},i)=><article key={title} className="border-t border-[#b9cbc8] pt-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b222d] text-[#72d6b8]"><Icon size={20}/></span><p className="mt-6 font-mono text-xs font-bold text-[#097c5c]">0{i+1}</p><h3 className="mt-2 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-[#516873]">{text}</p></article>)}</div></div></section>
    <section className="bg-[#071821] py-16 text-white"><div className="ei8-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><Compass className="text-[#72d6b8]"/><h2 className="mt-4 font-display text-3xl font-bold">Let’s Make the Next Step Clearer.</h2><p className="mt-2 text-[#b2cad2]">Start with the challenge your team is working through.</p></div><Link to="/contact" className="ei8-btn ei8-btn-mint">Let’s connect <ArrowRight size={16}/></Link></div></section>
  </main>;
}
