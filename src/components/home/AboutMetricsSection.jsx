import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services as capabilityPractices } from '../../data/Capabilities';
import { industries } from '../../data/industries';
import aboutArchitectureImg from '../../assets/about-architecture.jpg';
import { prefersReducedMotion } from '../../lib/motion';

const marqueeItems = [
  'EI8 — PEOPLE × PROCESS × TECHNOLOGY',
  'MANAGED OFFSHORE OPERATIONS',
  'DATA ENGINEERING & EXECUTIVE BI',
  'PREDICTIVE ANALYTICS & AI',
  'PROCESS AUTOMATION & RPA',
  'DOMESTIC & OFFSHORE RECRUITMENT',
  'INSIGROW & SHIFTS SOFTWARE',
  'START FOCUSED · SCALE WITH CLARITY',
];

const differentiatingPillars = [
  {
    num: '01',
    title: 'Single-Thread Accountability',
    detail: 'Operations, talent acquisition, data engineering, and automation governed by one cohesive team.',
  },
  {
    num: '02',
    title: 'Built Around Real Workflows',
    detail: 'Operating pods, dashboards, and AI pipelines shaped around how your organization actually runs.',
  },
  {
    num: '03',
    title: 'Start Focused, Scale Cleanly',
    detail: 'Launch with one priority function or analytics sprint, validate impact, and expand on your terms.',
  },
];

function useCountUp(target, duration = 1100) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return undefined;
    }

    if (prefersReducedMotion()) {
      setValue(target);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const tick = (now) => {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setValue(Math.round(target * eased));
            if (elapsed < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return [ref, value];
}

function HairlineStat({ target, suffix = '', padZero = false, label, detail }) {
  const [ref, count] = useCountUp(target);
  const display = padZero && count < 10 ? `0${count}` : String(count);

  return (
    <div ref={ref} className="py-8 lg:py-10 lg:px-8 first:lg:pl-0 last:lg:pr-0">
      <div className="font-display text-5xl font-bold tracking-tight text-[#0b222d] sm:text-6xl">
        {display}
        <span className="text-[#0e9f77]">{suffix}</span>
      </div>
      <h3 className="mt-3 text-base font-bold text-[#0b222d]">{label}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#516873]">{detail}</p>
    </div>
  );
}

export default function AboutMetricsSection() {
  return (
    <div id="ei8-intro" className="bg-white">
      {/* Horizontal Brand Capability Ticker */}
      <div className="ei8-marquee-wrap" aria-label="EI8 key capabilities">
        <div className="ei8-marquee-track">
          {[0, 1].map((dup) => (
            <div className="ei8-marquee-group" key={dup} aria-hidden={dup === 1}>
              {marqueeItems.map((item) => (
                <React.Fragment key={`${dup}-${item}`}>
                  <span>{item}</span>
                  <span className="ei8-marquee-sep" />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Scale Architectural Strip (Open Swiss Grid with Hairlines — Zero Cards) */}
      <section className="border-b border-[#e2eae8] bg-white">
        <div className="ei8-shell">
          <div className="grid divide-y divide-[#e2eae8] sm:grid-cols-2 sm:divide-y-0 sm:gap-x-8 lg:grid-cols-4 lg:gap-0 lg:divide-x">
            <HairlineStat
              target={4}
              padZero
              label="Integrated Service Pillars"
              detail="Managed offshore operations, data & AI, end-to-end recruitment, and workforce training."
            />
            <HairlineStat
              target={capabilityPractices.length}
              padZero
              label="Data & AI Practices"
              detail="Data engineering, BI dashboards, predictive analytics, RPA, custom software, and GenAI."
            />
            <HairlineStat
              target={industries.length}
              padZero
              label="Industry Verticals"
              detail="Domain-aligned execution across manufacturing, finance, healthcare, retail, logistics & public sector."
            />
            <HairlineStat
              target={24}
              suffix="h"
              label="Consultation Response"
              detail="Direct access to our advisory and delivery leadership for scoping and operating models."
            />
          </div>
        </div>
      </section>

      {/* Editorial Company Introduction (Asymmetric Typography + Architectural Photography) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="ei8-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6" data-reveal="left">
            <div className="ei8-eyebrow mb-5">
              <span className="ei8-eyebrow-dot" />
              <span>01 / ABOUT EI8</span>
            </div>

            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl lg:text-[3.35rem]">
              Make complexity useful.{' '}
              <span className="text-[#22586d]">Where talent, operations, and intelligence converge.</span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.78] text-[#516873] sm:text-lg">
              <p>
                Ambitious businesses rarely stall from a lack of tools or ambition — they stall in the friction between
                disconnected vendors, manual spreadsheet handoffs, and stretched internal teams.
              </p>
              <p>
                Ei8 closes that execution gap. We unite managed offshore operations, specialist recruitment, workforce
                training, data engineering, and practical AI under one accountable operating model — giving leadership
                both the capacity to execute and the intelligence to steer with confidence.
              </p>
            </div>

            {/* Hairline Operating Principles */}
            <div className="mt-8 divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
              {differentiatingPillars.map((item) => (
                <div key={item.num} className="grid gap-1.5 py-4 sm:grid-cols-[0.42fr_0.58fr] sm:gap-5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#097c5c]">{item.num}</span>
                    <span className="text-sm font-bold text-[#0b222d]">{item.title}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#516873] pl-6 sm:pl-0">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/about" className="ei8-btn ei8-btn-dark">
                Inside Ei8
                <ArrowRight size={16} />
              </Link>
              <Link to="/use-cases" className="ei8-btn ei8-btn-outline-dark">
                Explore real outcomes
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal="right">
            <div className="relative overflow-hidden rounded-2xl border border-[#e2eae8] bg-white">
              <img
                src={aboutArchitectureImg}
                alt="Minimalist international consulting studio architecture"
                className="aspect-[16/11] w-full object-cover"
                data-parallax="-22"
              />
              <div className="border-t border-[#e2eae8] bg-white px-6 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#097c5c]">
                    INDIA · GLOBAL DELIVERY
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0b222d]">
                    Cross-border execution engineered for operational continuity and visibility.
                  </p>
                </div>
                <Link
                  to="/about"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#22586d] hover:text-[#0e9f77] sm:mt-0 shrink-0"
                >
                  Our philosophy <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
