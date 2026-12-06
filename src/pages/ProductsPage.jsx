import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Layers3,
  Sliders,
} from 'lucide-react';

const INSIGROW_MODULES = [
  {
    id: 'executive',
    name: 'Executive Telemetry',
    headline: 'Real-Time Operational & Financial Visibility in One Console',
    description:
      'Consolidate ERP, finance, and store or plant metrics into a unified view without waiting for manual end-of-week spreadsheet reconciliations.',
    signals: [
      ['Revenue & Margin Tracking', 'Weekly & daily margin visibility across product lines'],
      ['Automated Variance Alerts', 'Early flags when costs or throughput drift outside target'],
      ['Board-Ready Reporting', 'Live drill-downs replacing static monthly slide packs'],
    ],
    bars: [48, 63, 59, 77, 83, 79, 91, 96],
  },
  {
    id: 'ops',
    name: 'Operational Signals',
    headline: 'Spot Bottlenecks Across Locations Before They Affect Customers',
    description:
      'Monitor inventory balance, delivery timelines, and service-level adherence across regions from a single governance layer.',
    signals: [
      ['Network Inventory View', 'Compare stock positions across warehouses and branches'],
      ['SLA & Turnaround Tracking', 'Identify approval or fulfilment delays in real time'],
      ['Self-Service Exploration', 'Empower department leads to inspect root causes directly'],
    ],
    bars: [62, 54, 71, 68, 84, 76, 88, 92],
  },
];

const SHIFTS_MODES = [
  {
    id: 'rosters',
    name: 'Multi-Zone Rosters',
    headline: 'Coordinate Domestic and Offshore Coverage Without Gaps',
    description:
      'Visualize active shifts across APAC, EMEA, and Americas windows so team leads maintain seamless handovers and predictable service coverage.',
    tracks: [
      { team: 'Finance & Reconciliations', window: '06:00 – 14:30 UTC', left: '5%', width: '48%', color: 'bg-[#0e9f77]' },
      { team: 'Tech Service Desk', window: '10:00 – 18:30 UTC', left: '25%', width: '50%', color: 'bg-[#72d6b8]' },
      { team: 'Client Operations', window: '15:00 – 23:30 UTC', left: '48%', width: '46%', color: 'bg-[#4e8fa4]' },
    ],
  },
  {
    id: 'handovers',
    name: 'Handover Cadence',
    headline: 'Structured Shift Transitions with Clear Daily Accountability',
    description:
      'Track attendance, overlap windows, and shift ownership in one operational view designed for distributed teams.',
    tracks: [
      { team: 'Morning Brief & Triage', window: 'Overlap Window A', left: '10%', width: '36%', color: 'bg-[#72d6b8]' },
      { team: 'Core Execution Shift', window: 'Primary Production', left: '28%', width: '52%', color: 'bg-[#0e9f77]' },
      { team: 'End-of-Day Signoff', window: 'Overlap Window B', left: '62%', width: '32%', color: 'bg-[#4e8fa4]' },
    ],
  },
];

export default function ProductsPage() {
  const [insigrowMod, setInsigrowMod] = useState(INSIGROW_MODULES[0].id);
  const [shiftsMode, setShiftsMode] = useState(SHIFTS_MODES[0].id);

  const activeInsigrow = INSIGROW_MODULES.find((m) => m.id === insigrowMod) || INSIGROW_MODULES[0];
  const activeShifts = SHIFTS_MODES.find((m) => m.id === shiftsMode) || SHIFTS_MODES[0];

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-28">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#72d6b8]/15 blur-[130px]"
          aria-hidden="true"
        />
        <div className="ei8-shell relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
              <span className="ei8-eyebrow-dot" />
              <span>EI8 SOFTWARE PRODUCTS</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              Focused Software Built for{' '}
              <span className="text-[#72d6b8]">Operational Clarity.</span>
            </h1>
          </div>
          <p className="text-base leading-relaxed text-[#b2cad2] lg:col-span-4">
            Insigrow and Shifts bring real-time business intelligence and workforce scheduling directly into your daily
            operating rhythm.
          </p>
        </div>
      </section>

      {/* PRODUCT 01: INSIGROW (Pure White Full-Width Interactive Showcase) */}
      <section className="border-b border-[#e2eae8] bg-white py-20 lg:py-28">
        <div className="ei8-shell">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                <BarChart3 size={16} />
                <span>01 / INSIGROW · BUSINESS INTELLIGENCE</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
                See the Signals in Your Business.
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-[#516873]">
                Insigrow brings financial, operational, and customer metrics into a single, intuitive web experience, 
                helping teams explore live performance and make faster, evidence-based decisions.
              </p>

              {/* Interactive Module Switcher */}
              <div className="mt-7 flex flex-wrap gap-2">
                {INSIGROW_MODULES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setInsigrowMod(m.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      insigrowMod === m.id
                        ? 'bg-[#0b222d] text-[#72d6b8]'
                        : 'border border-[#dce6e4] bg-white text-[#0b222d] hover:border-[#0e9f77]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>

              <div className="mt-8 divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
                {activeInsigrow.signals.map(([title, desc]) => (
                  <div key={title} className="py-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0b222d]">
                      <CheckCircle2 size={15} className="text-[#0e9f77] shrink-0" />
                      <span>{title}</span>
                    </div>
                    <p className="mt-1 pl-6 text-xs leading-relaxed text-[#516873]">{desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact?service=Insigrow%20%2F%20Shifts%20Products"
                  className="ei8-btn ei8-btn-dark text-sm"
                >
                  Request an Insigrow trial <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Interactive Insigrow Workspace Mockup */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#dce6e4] bg-[#f8fbfa] p-6 sm:p-9 shadow-[0_24px_60px_rgba(11,34,45,0.06)]">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e2eae8] pb-5">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#22586d]">
                      INSIGROW WEB EXPERIENCE
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0b222d]">{activeInsigrow.headline}</h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e7f6f0] px-3 py-1 font-mono text-[11px] font-bold text-[#097c5c]">
                    <Activity size={13} /> LIVE SIGNALS
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#516873]">{activeInsigrow.description}</p>

                <div className="mt-7 rounded-xl border border-[#e2eae8] bg-white p-6">
                  <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-[#516873]">
                    <span>SIGNAL PROGRESSION</span>
                    <span className="text-[#097c5c] font-bold">WEEKLY CADENCE</span>
                  </div>
                  <div className="flex h-52 items-end gap-3">
                    {activeInsigrow.bars.map((val, idx) => (
                      <div key={idx} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-[#22586d] via-[#0e9f77] to-[#72d6b8] transition-all duration-500"
                          style={{ height: `${val}%` }}
                        />
                        <span className="font-mono text-[10px] text-[#6d8590]">P{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT 02: SHIFTS (Deep Navy Contrast Interactive Showcase) */}
      <section className="bg-[#071821] py-20 text-white lg:py-28">
        <div className="ei8-shell">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Interactive Shifts Console */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-2xl border border-white/15 bg-[#0b222d] p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
                      SHIFTS SCHEDULING ENGINE
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">{activeShifts.headline}</h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#72d6b8]/30 bg-[#72d6b8]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#72d6b8]">
                    <Sliders size={13} /> ROSTER VIEW
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#b2cad2]">{activeShifts.description}</p>

                <div className="mt-8 space-y-6">
                  {activeShifts.tracks.map((track) => (
                    <div key={track.team}>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{track.team}</span>
                        <span className="font-mono text-[11px] text-[#8db2bd]">{track.window}</span>
                      </div>
                      <div className="relative h-4 w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <span
                          className={`block h-full rounded-full ${track.color} transition-all duration-500`}
                          style={{ marginLeft: track.left, width: track.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
                <Clock3 size={16} />
                <span>02 / SHIFTS · WORKFORCE SCHEDULING</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                Bring More Clarity to Shift Work.
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-[#b2cad2]">
                Shifts helps distributed operations teams coordinate schedules, regional time-zone coverage, and
                day-to-day shift handovers smoothly across domestic and offshore teams.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {SHIFTS_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setShiftsMode(m.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      shiftsMode === m.id
                        ? 'bg-[#72d6b8] text-[#071821]'
                        : 'border border-white/20 bg-white/[0.04] text-white hover:border-[#72d6b8]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact?service=Insigrow%20%2F%20Shifts%20Products"
                  className="ei8-btn ei8-btn-mint text-sm"
                >
                  Talk about Shifts <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Walkthrough CTA Strip (Pure White) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="ei8-shell flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#22586d]">
              <Layers3 size={15} />
              <span>TAILORED PRODUCT WALKTHROUGH</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0b222d]">
              See How Insigrow and Shifts Fit Your Operating Model.
            </h2>
            <p className="mt-2 text-sm text-[#516873]">
              Trial access, guided onboarding, and seamless integration alongside Ei8 managed teams.
            </p>
          </div>
          <Link
            to="/contact?service=Insigrow%20%2F%20Shifts%20Products"
            className="ei8-btn ei8-btn-dark shrink-0 text-sm"
          >
            Schedule a product call <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
