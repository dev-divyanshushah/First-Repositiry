import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Compass,
  Mail,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';
import { ensureGsap, prefersReducedMotion } from '../lib/motion';

/* =====================================================================
   EDIT CONTENT HERE, everything on the page is driven by these arrays.
   ===================================================================== */

const workPillars = [
  {
    num: '01',
    title: 'Start with the Outcome',
    text: 'The work matters because of what changes for a client. We keep that impact in view from the first question to the final handoff.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Grow in the Open',
    text: 'Mentorship, useful feedback and shared problem-solving are part of the work, not things you have to ask permission to get.',
    icon: Users,
  },
  {
    num: '03',
    title: 'Own a Real Piece',
    text: 'You get meaningful responsibility early, with the context and support to make thoughtful decisions.',
    icon: Share2,
  },
];

const growthStages = [
  {
    num: '01',
    when: 'WEEK ONE',
    title: 'Meet the Work',
    text: 'Join a real team, learn the context and find a mentor who works alongside you.',
  },
  {
    num: '02',
    when: 'MONTH THREE',
    title: 'Make It Yours',
    text: 'Take a deliverable from question to outcome, and share the thinking behind it.',
  },
  {
    num: '03',
    when: 'YEAR ONE',
    title: 'Change the Way',
    text: 'Bring your perspective into how the team solves problems and supports clients.',
  },
];

const openRoles = [
  {
    num: '01',
    title: 'Marketing Intern',
    type: 'Internship',
    team: 'Brand & Growth',
    location: 'On-site · India',
    text: 'Help shape how Ei8 tells its story. Work across content, social, campaigns and go-to-market projects with direct access to the people building the business.',
    tags: ['Writing', 'Curiosity', 'Making things'],
  },
];

const hiringSteps = [
  {
    num: '01',
    title: 'Apply',
    text: 'Tell us about yourself and what you have built or want to explore next.',
  },
  {
    num: '02',
    title: 'Conversation',
    text: 'Meet the people you would actually work with—no generic screening scripts.',
  },
  {
    num: '03',
    title: 'Working Session',
    text: 'Think through a real problem together, the same way we collaborate on engagements.',
  },
  {
    num: '04',
    title: 'Decision',
    text: 'We follow up personally with every applicant, whatever the outcome.',
  },
];

export default function Careers() {
  const pageRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return undefined;
    const motion = ensureGsap();
    if (!motion) return undefined;
    const { gsap } = motion;

    const ctx = gsap.context(() => {
      gsap.from('.ei8-careers-hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.ei8-careers-orbital', {
        scale: 0.92,
        opacity: 0,
        duration: 1,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.ei8-timeline-spine', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.ei8-timeline-wrap',
          start: 'top 80%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-white text-[#0b222d]">
      {/* ============================================================
          HERO SECTION
          ============================================================ */}
      <section className="relative isolate flex min-h-[calc(100vh-78px)] flex-col justify-between overflow-hidden bg-[#071821] text-white">
        {/* Architectural grid & radial glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(#72d6b8 1px, transparent 1px), linear-gradient(90deg, #72d6b8 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-10 h-[560px] w-[560px] rounded-full bg-[#0e9f77]/20 blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-[-8%] h-[440px] w-[440px] rounded-full bg-[#22586d]/30 blur-[120px]"
          aria-hidden="true"
        />

        <div className="ei8-shell relative z-10 my-auto grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="ei8-careers-hero-stagger ei8-eyebrow ei8-eyebrow-light mb-7">
              <span className="ei8-eyebrow-dot" />
              <span>WORK THAT MOVES PEOPLE FORWARD</span>
            </div>

            <h1 className="ei8-careers-hero-stagger font-display text-[clamp(3rem,6vw,5.25rem)] font-bold leading-[1.01] tracking-[-0.035em] text-white">
              Make Your
              <br />
              Next Move
              <br />
              <span className="text-[#72d6b8]">Matter.</span>
            </h1>

            <p className="ei8-careers-hero-stagger mt-7 max-w-xl text-base leading-[1.75] text-[#bdd2d9] sm:text-lg">
              Build useful things with people who care about the outcome. At Ei8, operations, data and technology meet
              real business problems, and your work has room to make a difference.
            </p>

            <div className="ei8-careers-hero-stagger mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#openings"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#d9f58c] px-6 py-3.5 text-sm font-bold text-[#071821] shadow-[0_12px_30px_rgba(217,245,140,0.2)] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Explore open roles
                <ArrowRight size={16} />
              </a>
              <a
                href="#careers-context"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#c5dce2] transition hover:text-[#72d6b8]"
              >
                What working here means
                <ArrowDown size={15} />
              </a>
            </div>

            <div className="ei8-careers-hero-stagger mt-11 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/10 pt-6 text-xs text-[#96b5bf]">
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-[#72d6b8]" /> Real client work
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-[#72d6b8]" /> Mentorship built in
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-[#72d6b8]" /> Room to own outcomes
              </span>
            </div>
          </div>

          {/* Right Orbital Core Visual */}
          <div className="ei8-careers-orbital relative mx-auto flex aspect-square w-full max-w-[490px] items-center justify-center lg:col-span-6">
            {/* Rotating SVG Orbital Rings */}
            <svg
              className="h-full w-full"
              viewBox="0 0 480 480"
              fill="none"
              aria-label="Ei8 People and Possibility orbital diagram"
            >
              <g className="ei8-orbit-cw">
                <ellipse
                  cx="240"
                  cy="240"
                  rx="185"
                  ry="102"
                  transform="rotate(-24 240 240)"
                  stroke="rgba(114, 214, 184, 0.22)"
                  strokeWidth="1.2"
                />
                <circle cx="94" cy="145" r="4.5" fill="#9be7cf" />
                <circle cx="94" cy="145" r="10" fill="#9be7cf" fillOpacity="0.16" />
              </g>
              <g className="ei8-orbit-ccw">
                <ellipse
                  cx="240"
                  cy="240"
                  rx="178"
                  ry="114"
                  transform="rotate(34 240 240)"
                  stroke="rgba(217, 245, 140, 0.2)"
                  strokeWidth="1.2"
                />
                <circle cx="386" cy="158" r="4" fill="#d9f58c" />
                <circle cx="386" cy="158" r="9" fill="#d9f58c" fillOpacity="0.18" />
                <circle cx="352" cy="368" r="4.5" fill="#72d6b8" />
                <circle cx="352" cy="368" r="10" fill="#72d6b8" fillOpacity="0.18" />
              </g>
              <circle
                cx="240"
                cy="240"
                r="142"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeDasharray="4 7"
              />
            </svg>

            {/* Floating Orbital Labels */}
            <span className="pointer-events-none absolute right-[12%] top-[14%] font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8db2bd]">
              YOUR CRAFT
            </span>
            <span className="pointer-events-none absolute bottom-[22%] left-[8%] font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8db2bd]">
              REAL WORK
            </span>

            {/* Center Glowing EI8 Badge */}
            <div className="ei8-float-slow absolute flex h-32 w-32 -rotate-6 flex-col items-center justify-center rounded-[1.6rem] bg-gradient-to-br from-[#d9f58c] via-[#9be7cf] to-[#72d6b8] text-[#071821] shadow-[0_24px_70px_rgba(114,214,184,0.3)]">
              <span className="font-display text-3xl font-extrabold tracking-tight">EI8</span>
              <span className="mt-1 text-center font-mono text-[8px] font-bold uppercase leading-tight tracking-[0.16em] text-[#123740]">
                PEOPLE
                <br />+ POSSIBILITY
              </span>
            </div>

            {/* Bottom-right Floating Callout Card */}
            <div className="ei8-float-slow absolute bottom-4 right-0 hidden sm:flex items-center gap-3 rounded-xl border border-white/15 bg-[#0b222d]/90 px-4 py-3 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
              <Sparkles size={16} className="shrink-0 text-[#d9f58c]" />
              <div className="text-left">
                <span className="block text-[11px] text-[#97b6c0]">Bring your point of view</span>
                <span className="block text-xs font-bold text-white">Help make the next one.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 flex justify-center pb-6">
          <a
            href="#careers-context"
            className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#85a5b0] transition hover:text-[#72d6b8]"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="h-px w-6 bg-current" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ============================================================
          THE EI8 WAY DIVIDER STRIP
          ============================================================ */}
      <div className="border-b border-[#e2eae8] bg-white py-4">
        <div className="ei8-shell flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#516873]">
          <span>THE EI8 WAY</span>
          <span className="hidden h-px flex-1 bg-[#e2eae8] sm:block" aria-hidden="true" />
          <div className="flex items-center gap-4 sm:gap-7">
            <span>PEOPLE</span>
            <span className="h-1 w-1 rounded-full bg-[#0e9f77]" aria-hidden="true" />
            <span>PROCESS</span>
            <span className="h-1 w-1 rounded-full bg-[#0e9f77]" aria-hidden="true" />
            <span>TECHNOLOGY</span>
          </div>
          <span className="hidden h-px flex-1 bg-[#e2eae8] sm:block" aria-hidden="true" />
          <span>BUILT TOGETHER</span>
        </div>
      </div>

      {/* ============================================================
          01 / A CAREER WITH CONTEXT
          ============================================================ */}
      <section id="careers-context" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <div className="ei8-shell grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal="left">
            <div className="mb-4 flex items-center gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#097c5c]">
              <span>A CAREER WITH CONTEXT</span>
              <span className="text-[#8aa2ac]">01</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Real Work Is the Best Place to <span className="text-[#22586d]">Grow.</span>
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7" data-reveal="right">
            <p className="font-display text-xl font-bold leading-snug text-[#0b222d] sm:text-2xl">
              Your best learning happens when you can see where your work goes, who it helps, and what it makes
              possible next.
            </p>
            <p className="text-base leading-[1.8] text-[#516873]">
              Ei8 brings managed global operations, specialist talent, data intelligence and practical automation
              together for ambitious businesses. That means our teams get to solve connected problems, learn across
              disciplines and see the effect of good work in the real world.
            </p>
            <p className="text-base leading-[1.8] text-[#516873]">
              We make room for people who ask thoughtful questions, keep learning and care about making the complicated
              feel clearer.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#097c5c] transition hover:text-[#0b222d]"
              >
                Get to know Ei8 <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          02 / HOW WE WORK
          ============================================================ */}
      <section className="border-y border-[#e2eae8] bg-[#f4f9f7] py-20 lg:py-28">
        <div className="ei8-shell">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal="up">
            <div>
              <div className="mb-4 flex items-center gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                <span>HOW WE WORK</span>
                <span className="text-[#8aa2ac]">02</span>
              </div>
              <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
                Good Work Has a <span className="text-[#22586d]">Good Way.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#516873]">
              What you can expect from us, and what we ask of each other.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {workPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.num}
                  data-reveal="up"
                  data-delay={String(idx * 0.08)}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#dce6e4] bg-white p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e9f77] hover:shadow-[0_20px_48px_rgba(11,34,45,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#516873]">{item.num}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f7f4] text-[#097c5c] transition group-hover:bg-[#0b222d] group-hover:text-[#72d6b8]">
                      <Icon size={17} />
                    </span>
                  </div>

                  <div className="mt-14">
                    <h3 className="font-display text-xl font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#516873]">{item.text}</p>
                    <div
                      className="mt-6 h-[2px] w-12 rounded-full bg-[#72d6b8] transition-all duration-300 group-hover:w-24 group-hover:bg-[#0e9f77]"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          03 / ROOM TO BECOME
          ============================================================ */}
      <section className="bg-[#071821] py-20 text-white lg:py-28">
        <div className="ei8-shell grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal="left">
            <div className="mb-4 flex items-center gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
              <span>ROOM TO BECOME</span>
              <span className="text-[#6c8f9c]">03</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl">
              Progress Isn&apos;t a Ladder. It&apos;s a{' '}
              <span className="text-[#72d6b8]">Practice.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#a9c4cd]">
              There&apos;s no single shape a career has to take. Here&apos;s how we make space for your contribution to
              grow.
            </p>
            <div className="mt-8">
              <Link
                to="/careers/apply"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#d9f58c] transition hover:text-white"
              >
                Start a conversation <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="ei8-timeline-wrap relative lg:col-span-7" data-reveal="right">
            {/* Vertical glowing spine */}
            <div
              className="ei8-timeline-spine absolute bottom-8 left-[11px] top-3 w-px bg-gradient-to-b from-[#72d6b8] via-[#22586d] to-[#72d6b8]/30"
              aria-hidden="true"
            />

            <div className="space-y-10">
              {growthStages.map((stage) => (
                <div
                  key={stage.num}
                  className="group relative flex items-start justify-between gap-6 pl-10"
                >
                  {/* Milestone dot on spine */}
                  <span
                    className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#72d6b8]/50 bg-[#071821] transition group-hover:border-[#d9f58c] group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#72d6b8] group-hover:bg-[#d9f58c]" />
                  </span>

                  <div className="flex items-start gap-6">
                    <span className="hidden pt-0.5 font-mono text-xs font-bold text-[#6c8f9c] sm:inline">
                      {stage.num}
                    </span>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#72d6b8]">
                        {stage.when}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-white group-hover:text-[#72d6b8] transition">
                        {stage.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#a9c4cd]">{stage.text}</p>
                    </div>
                  </div>

                  <span className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#6c8f9c] transition group-hover:border-[#72d6b8]/50 group-hover:text-[#72d6b8]">
                    <Check size={14} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          04 / COME BUILD WITH US
          ============================================================ */}
      <section id="openings" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <div className="ei8-shell">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal="up">
            <div>
              <div className="mb-4 flex items-center gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                <span>COME BUILD WITH US</span>
                <span className="text-[#8aa2ac]">04</span>
              </div>
              <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
                Open Doors, Open <span className="text-[#22586d]">Possibilities.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#516873]">
              Find a role that fits the work you want to do. Don&apos;t see your title? We&apos;re happy to hear from
              you anyway.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
            {openRoles.map((role) => (
              <Link
                key={role.title}
                to={`/careers/apply?role=${encodeURIComponent(role.title)}`}
                data-reveal="up"
                className="group flex flex-col justify-between gap-6 py-8 transition hover:bg-[#f8fbfa] sm:flex-row sm:items-center sm:px-5 sm:-mx-5 sm:rounded-2xl"
              >
                <div className="flex items-start gap-5">
                  <div className="hidden sm:flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-[#dce6e4] bg-[#f4f9f7] text-[#097c5c] transition group-hover:border-[#0e9f77] group-hover:bg-[#0b222d] group-hover:text-[#72d6b8]">
                    <Briefcase size={16} />
                    <span className="mt-1 font-mono text-[9px] font-bold">{role.num}</span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#72d6b8] bg-[#eef9f4] px-3 py-0.5 text-[11px] font-bold text-[#097c5c]">
                        {role.type}
                      </span>
                      <span className="rounded-full border border-[#e2eae8] bg-white px-3 py-0.5 text-[11px] font-medium text-[#516873]">
                        {role.team}
                      </span>
                      <span className="rounded-full border border-[#e2eae8] bg-white px-3 py-0.5 text-[11px] font-medium text-[#516873]">
                        {role.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-[#0b222d] transition group-hover:text-[#0e9f77]">
                      {role.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#516873]">{role.text}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#f2f6f5] px-2.5 py-1 font-mono text-[11px] font-medium text-[#516873]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#dce6e4] bg-white text-[#0b222d] transition-all duration-300 group-hover:border-[#0e9f77] group-hover:bg-[#0b222d] group-hover:text-[#72d6b8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            ))}
          </div>

          {/* Open Application Callout */}
          <div
            data-reveal="up"
            className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-[#dce9e3] bg-[#eef6f3] px-6 py-5 sm:flex-row sm:items-center sm:px-7"
          >
            <div className="flex items-start gap-3.5">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#0e9f77] shadow-[0_0_0_4px_rgba(14,159,119,0.16)]" />
              <div>
                <p className="text-sm font-bold text-[#0b222d]">
                  Your role might be the one we haven&apos;t named yet.
                </p>
                <p className="mt-0.5 text-xs text-[#516873]">
                  Send us an open application and tell us what you&apos;d love to work on.
                </p>
              </div>
            </div>
            <Link
              to="/careers/apply"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#097c5c] transition hover:text-[#0b222d]"
            >
              Introduce yourself <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          05 / THE WAY IN
          ============================================================ */}
      <section className="border-t border-[#e2eae8] bg-[#f4f9f7] py-20 lg:py-28">
        <div className="ei8-shell">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal="up">
            <div>
              <div className="mb-4 flex items-center gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                <span>THE WAY IN</span>
                <span className="text-[#8aa2ac]">05</span>
              </div>
              <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
                A Thoughtful Process Without the <span className="text-[#22586d]">Guesswork.</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/careers/apply" className="ei8-btn ei8-btn-dark text-sm">
                Apply now <ArrowRight size={15} />
              </Link>
              <a
                href="mailto:careers@ei8.in"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#22586d] transition hover:text-[#0e9f77]"
              >
                <Mail size={15} /> careers@ei8.in
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step, idx) => (
              <div
                key={step.num}
                data-reveal="up"
                data-delay={String(idx * 0.08)}
                className="group rounded-2xl border border-[#dce6e4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0e9f77] hover:shadow-[0_16px_36px_rgba(11,34,45,0.07)]"
              >
                <span className="font-mono text-xs font-bold text-[#097c5c]">{step.num}</span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#516873]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          06 / CLOSING JOIN EI8 CTA (RIGHT ABOVE FOOTER)
          ============================================================ */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-28">
        {/* Concentric subtle background arcs */}
        <div
          className="pointer-events-none absolute -bottom-40 right-[-6%] h-[520px] w-[520px] rounded-full border-[36px] border-[#0e9f77]/[0.07]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-56 right-[-10%] h-[680px] w-[680px] rounded-full border-[28px] border-[#72d6b8]/[0.04]"
          aria-hidden="true"
        />

        <div className="ei8-shell relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl" data-reveal="left">
            <div className="mb-5 flex items-center gap-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
              <span>YOUR NEXT CHAPTER STARTS SOMEWHERE</span>
              <span className="text-[#6c8f9c]">06</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Bring What You Are.{' '}
              <span className="text-[#72d6b8]">Build What&apos;s Next.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#a9c4cd]">
              We&apos;d like to meet the person behind the experience, the curiosity and the questions.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-center" data-reveal="right">
            <Link
              to="/careers/apply"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#d9f58c] px-7 py-3.5 text-sm font-bold text-[#071821] shadow-[0_12px_30px_rgba(217,245,140,0.2)] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Join Ei8
              <ArrowRight size={16} />
            </Link>
            <a
              href="mailto:careers@ei8.in"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#96b5bf] transition hover:text-white"
            >
              <Mail size={14} />
              careers@ei8.in
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
