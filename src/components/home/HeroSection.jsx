import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, BarChart3, Layers3, Users, Workflow } from 'lucide-react';
import HeroCanvas from './HeroCanvas';
import { ensureGsap, prefersReducedMotion } from '../../lib/motion';

const systemNodes = [
  {
    to: '/services/managed-operations',
    label: 'Operations',
    sub: 'Managed offshore delivery',
    icon: Workflow,
    pos: 'top-[6%] left-[12%]',
  },
  {
    to: '/capabilities',
    label: 'Intelligence',
    sub: 'Data engineering, BI & AI',
    icon: BarChart3,
    pos: 'top-[14%] right-[4%]',
  },
  {
    to: '/services/recruitment',
    label: 'Talent',
    sub: 'Hiring & enablement',
    icon: Users,
    pos: 'bottom-[16%] left-[4%]',
  },
  {
    to: '/products',
    label: 'Software',
    sub: 'Insigrow · Shifts',
    icon: Layers3,
    pos: 'bottom-[6%] right-[12%]',
  },
];

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return undefined;
    const motion = ensureGsap();
    if (!motion) return undefined;
    const { gsap } = motion;

    const ctx = gsap.context(() => {
      gsap.from('.ei8-hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.ei8-hero-system', {
        scale: 0.94,
        opacity: 0,
        duration: 1.05,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate flex min-h-[calc(100vh-78px)] flex-col justify-between overflow-hidden bg-[#071821] text-white"
    >
      {/* Ambient radial lighting + interactive 3D particle constellation */}
      <div
        className="pointer-events-none absolute -top-40 right-[-8%] h-[620px] w-[620px] rounded-full bg-[#0e9f77]/20 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[520px] w-[520px] rounded-full bg-[#22586d]/35 blur-[130px]"
        aria-hidden="true"
      />
      <HeroCanvas />

      <div className="ei8-shell relative z-10 my-auto grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7">
          <div className="ei8-hero-stagger ei8-eyebrow ei8-eyebrow-light mb-7">
            <span className="ei8-eyebrow-dot" />
            <span>ENTERPRISE OPERATIONS · DATA · AI · TALENT</span>
          </div>

          <h1 className="ei8-hero-stagger font-display text-[clamp(2.85rem,6vw,5.35rem)] font-bold leading-[1.01] tracking-[-0.035em] text-white">
            Intelligence Behind{' '}
            <span className="bg-gradient-to-r from-[#72d6b8] via-[#9be7cf] to-[#0e9f77] bg-clip-text text-transparent">
              Every Better Business.
            </span>
          </h1>

          <p className="ei8-hero-stagger mt-7 max-w-2xl text-lg leading-[1.7] text-[#bdd2d9] sm:text-xl">
            Ei8 connects managed offshore operations, data engineering, executive BI, AI automation, recruitment, and
            purpose-built software under one accountable partner — turning operational complexity into measurable speed.
          </p>

          <div className="ei8-hero-stagger mt-10 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="ei8-btn ei8-btn-mint">
              Talk to our team
              <ArrowRight size={17} />
            </Link>
            <Link to="/capabilities" className="ei8-btn ei8-btn-outline-light">
              Explore our services
            </Link>
          </div>

          {/* Verified delivery assurances */}
          <div className="ei8-hero-stagger mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-xs font-mono uppercase tracking-[0.14em] text-[#96b5bf]">
            <span>One accountable partner</span>
            <span className="h-1 w-1 rounded-full bg-[#72d6b8]" aria-hidden="true" />
            <span>Domestic &amp; offshore delivery</span>
            <span className="h-1 w-1 rounded-full bg-[#72d6b8]" aria-hidden="true" />
            <span>24h consultation response</span>
          </div>
        </div>

        {/* Right Architectural Connected System Visual */}
        <div className="ei8-hero-system relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center lg:col-span-5">
          {/* Concentric architectural orbital rings */}
          <div className="absolute inset-4 rounded-full border border-[#72d6b8]/15" aria-hidden="true" />
          <div className="absolute inset-14 rounded-full border border-dashed border-[#72d6b8]/25" aria-hidden="true" />
          <div
            className="absolute inset-10 rounded-full bg-gradient-to-tr from-[#22586d]/25 via-transparent to-[#72d6b8]/15 blur-2xl"
            aria-hidden="true"
          />

          {/* Animated SVG Infinity / Connected Ei8 Loop */}
          <svg
            className="relative h-[78%] w-[78%]"
            viewBox="0 0 400 400"
            fill="none"
            aria-label="EI8 interconnected system architecture"
          >
            <defs>
              <linearGradient id="ei8-hero-loop" x1="60" y1="60" x2="340" y2="340" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#22586D" />
                <stop offset="50%" stopColor="#72D6B8" />
                <stop offset="100%" stopColor="#0E9F77" />
              </linearGradient>
            </defs>
            <path
              d="M200 54C268 54 316 101 316 160C316 198 290 224 200 268C110 312 84 334 84 354C84 376 134 392 200 392C266 392 316 346 316 287C316 249 290 223 200 179C110 135 84 113 84 93C84 71 134 54 200 54Z"
              stroke="url(#ei8-hero-loop)"
              strokeWidth="2"
              strokeOpacity="0.35"
            />
            <path
              d="M200 54C268 54 316 101 316 160C316 198 290 224 200 268C110 312 84 334 84 354C84 376 134 392 200 392C266 392 316 346 316 287C316 249 290 223 200 179C110 135 84 113 84 93C84 71 134 54 200 54Z"
              stroke="url(#ei8-hero-loop)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="120 260"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-760" dur="10s" repeatCount="indefinite" />
            </path>
          </svg>

          {/* Center Core Emblem */}
          <div className="absolute flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-[#72d6b8]/35 bg-[#0b222d]/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <div className="font-display text-3xl font-extrabold tracking-tight">
              <span className="text-[#4e8fa4]">E</span>
              <span className="text-[#72d6b8]">i</span>
              <span className="text-[#0e9f77]">8</span>
            </div>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#9bc0ca]">
              CONNECTED CORE
            </span>
          </div>

          {/* Interactive Pillar Nodes */}
          {systemNodes.map((node) => {
            const Icon = node.icon;
            return (
              <Link
                key={node.label}
                to={node.to}
                className={`group absolute ${node.pos} hidden sm:flex items-center gap-3 rounded-xl border border-white/15 bg-[#0b222d]/90 px-3.5 py-2.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#72d6b8] hover:bg-[#102f3d]`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#72d6b8]/15 text-[#72d6b8] transition group-hover:bg-[#72d6b8] group-hover:text-[#0b222d]">
                  <Icon size={16} />
                </span>
                <span className="text-left">
                  <span className="block text-xs font-bold text-white">{node.label}</span>
                  <span className="block text-[10px] text-[#97b6c0]">{node.sub}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-6 py-4 text-[11px] font-mono uppercase tracking-[0.18em] text-[#85a5b0] lg:px-12">
        <span>EI8 CORPORATE PLATFORM</span>
        <a
          href="#ei8-intro"
          className="inline-flex items-center gap-2 text-[#72d6b8] transition hover:text-white"
        >
          Scroll to explore
          <ArrowDown size={13} className="animate-bounce" />
        </a>
        <span className="hidden sm:inline">INDIA · GLOBAL DELIVERY</span>
      </div>
    </section>
  );
}
