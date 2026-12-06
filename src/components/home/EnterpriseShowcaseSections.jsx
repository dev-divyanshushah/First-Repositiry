import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Clock3,
  Database,
  Globe2,
  TrendingUp,
} from 'lucide-react';
import { services as capabilityList } from '../../data/Capabilities';
import { industries } from '../../data/industries';
import { useCases } from '../../data/useCases';

/* =====================================================================
   1. TECHNOLOGY & INTELLIGENCE ARCHITECTURE (Deep Navy Interactive Flow)
   ===================================================================== */
const TECH_NODES = [
  {
    step: '01',
    title: 'Data Foundation',
    slug: 'data-engineering',
    icon: Database,
    tagline: 'Ingest, govern, and unify fragmented enterprise data.',
    inputs: 'ERP, CRM, Finance, POS & IoT streams',
    engine: 'Automated ETL pipelines & cloud warehousing',
    output: 'Single governed source of truth',
  },
  {
    step: '02',
    title: 'Executive BI',
    slug: 'business-intelligence',
    icon: BarChart3,
    tagline: 'Replace static spreadsheet packs with live leadership clarity.',
    inputs: 'Consolidated operational & financial models',
    engine: 'Interactive Power BI, Tableau & KPI governance',
    output: 'Real-time store, plant & portfolio visibility',
  },
  {
    step: '03',
    title: 'Predictive Analytics',
    slug: 'advanced-analytics',
    icon: TrendingUp,
    tagline: 'Anticipate demand, margin pressure, and operational risk.',
    inputs: 'Historical trends, seasonality & behavioural signals',
    engine: 'Statistical forecasting, scoring & optimization',
    output: 'Proactive scheduling, pricing & risk control',
  },
  {
    step: '04',
    title: 'Automation & AI',
    slug: 'process-automation',
    icon: Brain,
    tagline: 'Eliminate repetitive manual effort across core workflows.',
    inputs: 'Invoices, approvals, documents & support queues',
    engine: 'Intelligent RPA, API orchestration & GenAI agents',
    output: 'Faster cycle times & audit-ready execution',
  },
];

export function TechnologyIntelligenceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = TECH_NODES[activeIndex];

  return (
    <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-28">
      {/* Subtle architectural grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(#72d6b8 1px, transparent 1px), linear-gradient(90deg, #72d6b8 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      <div className="ei8-shell relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal="up">
          <div className="lg:col-span-7">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-4">
              <span className="ei8-eyebrow-dot" />
              <span>03 / TECHNOLOGY &amp; INTELLIGENCE</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              From Raw Enterprise Data to{' '}
              <span className="text-[#72d6b8]">Autonomous Execution.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#a9c4cd] lg:col-span-5">
            Select any layer in the architecture below to trace how Ei8 connects data infrastructure, executive BI,
            predictive modeling, and automation across {capabilityList.length} core practices.
          </p>
        </div>

        {/* Connected Signal Flow Diagram */}
        <div className="relative mt-14">
          {/* Animated SVG Connector Line (Desktop) */}
          <div className="pointer-events-none absolute left-8 right-8 top-9 hidden lg:block" aria-hidden="true">
            <svg className="h-4 w-full" preserveAspectRatio="none" viewBox="0 0 1000 16">
              <line x1="0" y1="8" x2="1000" y2="8" stroke="rgba(114, 214, 184, 0.18)" strokeWidth="2" />
              <line
                x1="0"
                y1="8"
                x2={`${(activeIndex / (TECH_NODES.length - 1)) * 1000}`}
                y2="8"
                stroke="#72d6b8"
                strokeWidth="2.5"
                style={{ transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </svg>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isSelected = idx === activeIndex;
              const isReached = idx <= activeIndex;
              return (
                <button
                  key={node.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col items-start border-t-2 pt-7 text-left transition-all duration-300 lg:border-t-0 lg:pt-0 ${
                    isSelected ? 'border-[#72d6b8]' : 'border-white/15'
                  }`}
                >
                  {/* Node Circle on the Bus */}
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={`flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isSelected
                          ? 'border-[#72d6b8] bg-[#72d6b8] text-[#071821] shadow-[0_0_32px_rgba(114,214,184,0.35)]'
                          : isReached
                          ? 'border-[#72d6b8]/50 bg-[#0e2d3b] text-[#72d6b8]'
                          : 'border-white/15 bg-[#0b222d] text-[#8eaab4] group-hover:border-[#72d6b8]/45'
                      }`}
                    >
                      <Icon size={24} />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#72d6b8]">
                      LAYER {node.step}
                    </span>
                  </div>

                  <h3
                    className={`mt-6 font-display text-xl font-bold transition-colors ${
                      isSelected ? 'text-white' : 'text-white/80 group-hover:text-white'
                    }`}
                  >
                    {node.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9fb9c3]">{node.tagline}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Architectural Inspection Strip */}
        <div
          key={activeNode.slug}
          className="mt-12 grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-12 lg:items-center animate-[ei8-page-enter_0.35s_ease_both]"
        >
          <div className="lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#72d6b8]">
              INPUT SIGNALS
            </span>
            <p className="mt-1.5 text-sm font-medium text-white">{activeNode.inputs}</p>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#72d6b8]">
              PROCESSING ENGINE
            </span>
            <p className="mt-1.5 text-sm font-medium text-white">{activeNode.engine}</p>
          </div>
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#72d6b8]">
              BUSINESS OUTPUT
            </span>
            <p className="mt-1.5 text-sm font-medium text-white">{activeNode.output}</p>
          </div>
          <div className="lg:col-span-2 lg:text-right">
            <Link
              to={`/capabilities/${activeNode.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#72d6b8]/45 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#72d6b8] transition hover:bg-[#72d6b8] hover:text-[#071821]"
            >
              View practice <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   2. PRODUCTS SHOWCASE, INSIGROW & SHIFTS (Pure White Full-Width Splits)
   ===================================================================== */
const INSIGROW_VIEWS = {
  margin: {
    label: 'Margin Signals',
    metric: 'Gross Margin Visibility',
    status: 'Weekly SKU Telemetry',
    bars: [44, 62, 58, 76, 71, 88, 84, 93],
    points: ['Procurement cost sync', 'Plant-level variance alerts', 'Automated quarter-close pack'],
  },
  inventory: {
    label: 'Inventory Flow',
    metric: 'Network Stock Balance',
    status: 'Multi-Location Sync',
    bars: [68, 52, 74, 61, 86, 79, 91, 87],
    points: ['Cross-warehouse stock levels', 'Stockout early warnings', 'Replenishment velocity'],
  },
  cashflow: {
    label: 'Portfolio Health',
    metric: 'Receivables & Cash Velocity',
    status: 'Live Ledger Feed',
    bars: [38, 49, 64, 72, 68, 81, 89, 95],
    points: ['Aging buckets by region', 'Automated variance checks', 'Executive board readiness'],
  },
};

const SHIFT_ZONES = {
  all: {
    label: 'All Regions',
    coverage: '24h Continuous Coverage',
    rows: [
      { team: 'APAC Operations', shift: '06:00 – 14:30 UTC', left: '4%', width: '42%', color: 'bg-[#0e9f77]' },
      { team: 'EMEA Advisory', shift: '11:00 – 19:30 UTC', left: '28%', width: '44%', color: 'bg-[#22586d]' },
      { team: 'Americas Care', shift: '16:00 – 00:30 UTC', left: '54%', width: '42%', color: 'bg-[#72d6b8]' },
    ],
  },
  apac: {
    label: 'APAC & India',
    coverage: 'Primary Hub Roster',
    rows: [
      { team: 'Finance & Reconciliations', shift: 'Early Shift · Active', left: '6%', width: '58%', color: 'bg-[#0e9f77]' },
      { team: 'Tech Service Desk', shift: 'Core Shift · Active', left: '22%', width: '62%', color: 'bg-[#22586d]' },
      { team: 'QA & Handover Lead', shift: 'Overlap Window', left: '48%', width: '36%', color: 'bg-[#72d6b8]' },
    ],
  },
  emea: {
    label: 'EMEA & Americas',
    coverage: 'Client-Aligned Shifts',
    rows: [
      { team: 'Client Success Pods', shift: 'UK / EU Window', left: '14%', width: '52%', color: 'bg-[#22586d]' },
      { team: 'Operations Control', shift: 'Transatlantic Overlap', left: '36%', width: '50%', color: 'bg-[#0e9f77]' },
      { team: 'Escalation Desk', shift: 'Extended Window', left: '56%', width: '38%', color: 'bg-[#72d6b8]' },
    ],
  },
};

const PRODUCT_TABS = [
  { id: 'insigrow', index: '01', label: 'Insigrow', sub: 'Business Intelligence', icon: BarChart3 },
  { id: 'shifts', index: '02', label: 'Shifts', sub: 'Workforce Scheduling', icon: Clock3 },
];

export function ProductsShowcaseSection() {
  const [activeProduct, setActiveProduct] = useState('insigrow');
  const [insigrowTab, setInsigrowTab] = useState('margin');
  const [shiftZone, setShiftZone] = useState('all');

  const activeInsigrow = INSIGROW_VIEWS[insigrowTab];
  const activeShift = SHIFT_ZONES[shiftZone];

  return (
    <section className="border-t border-[#e2eae8] bg-white py-20 lg:py-28">
      <div className="ei8-shell">
        {/* Section Intro */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#e2eae8] pb-12 lg:flex-row lg:items-end" data-reveal="up">
          <div>
            <div className="ei8-eyebrow mb-4">
              <span className="ei8-eyebrow-dot" />
              <span>04 / EI8 SOFTWARE</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Purpose-Built Software for{' '}
              <span className="text-[#22586d]">Clearer Operations.</span>
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0b222d] hover:text-[#0e9f77] transition"
          >
            Explore product suite <ArrowRight size={16} />
          </Link>
        </div>

        {/* Product Tabs: Insigrow & Shifts */}
        <div
          className="grid grid-cols-1 border-b border-[#e2eae8] sm:grid-cols-2"
          role="tablist"
          aria-label="EI8 Software Products"
        >
          {PRODUCT_TABS.map((prod) => {
            const Icon = prod.icon;
            const isActive = activeProduct === prod.id;
            return (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveProduct(prod.id)}
                className={`group relative flex items-center justify-between gap-4 border-b border-[#e2eae8] px-5 py-5 text-left transition-colors sm:border-b-0 sm:border-r last:border-r-0 lg:px-7 ${
                  isActive ? 'bg-[#0b222d] text-white' : 'bg-white text-[#0b222d] hover:bg-[#f5f9f8]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`font-mono text-xs font-bold tracking-wider ${
                      isActive ? 'text-[#72d6b8]' : 'text-[#22586d]'
                    }`}
                  >
                    {prod.index}
                  </span>
                  <Icon
                    size={18}
                    className={isActive ? 'text-[#72d6b8] shrink-0' : 'text-[#516873] shrink-0'}
                  />
                  <span className="font-display text-lg font-bold">{prod.label}</span>
                </div>
                <span
                  className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    isActive ? 'text-[#9be7cf]' : 'text-[#516873]'
                  }`}
                >
                  {prod.sub}
                </span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#72d6b8] to-[#0e9f77]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Product Tab Panel */}
        <div
          key={activeProduct}
          role="tabpanel"
          className="pt-12 lg:pt-16 animate-[ei8-page-enter_0.35s_ease_both]"
        >
          {activeProduct === 'insigrow' ? (
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                  <BarChart3 size={16} />
                  <span>INSIGROW · BUSINESS INTELLIGENCE</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
                  See the Signals in Your Business.
                </h3>
                <p className="mt-4 text-base leading-[1.75] text-[#516873]">
                  Insigrow brings operational, inventory, and financial data into a single executive surface, eliminating
                  delayed spreadsheet reporting so leadership spots variances and margin trends as they happen.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {activeInsigrow.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-sm font-semibold text-[#0b222d]">
                      <CheckCircle2 size={16} className="text-[#0e9f77] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/contact?service=Insigrow%20%2F%20Shifts%20Products"
                    className="ei8-btn ei8-btn-dark !py-3 !px-6 text-sm"
                  >
                    Request a trial <ArrowRight size={15} />
                  </Link>
                  <Link to="/products" className="ei8-btn ei8-btn-outline-dark !py-3 !px-6 text-sm">
                    Explore Insigrow <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>

              {/* Interactive Insigrow Telemetry Console */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-[#dce6e4] bg-[#f8fbfa] p-6 sm:p-8 shadow-[0_24px_60px_rgba(11,34,45,0.06)]">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e2eae8] pb-5">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#22586d]">
                        INSIGROW TELEMETRY WORKSPACE
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-[#0b222d]">{activeInsigrow.metric}</h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5 rounded-full border border-[#dce6e4] bg-white p-1">
                      {Object.entries(INSIGROW_VIEWS).map(([key, item]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setInsigrowTab(key)}
                          className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                            insigrowTab === key
                              ? 'bg-[#0b222d] text-[#72d6b8]'
                              : 'text-[#516873] hover:text-[#0b222d]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Animated Bar & Signal Horizon */}
                  <div className="mt-7 grid gap-6 sm:grid-cols-[1.4fr_0.6fr] sm:items-end">
                    <div className="flex h-44 items-end gap-2.5 rounded-xl border border-[#e2eae8] bg-white p-5">
                      {activeInsigrow.bars.map((val, idx) => (
                        <div key={idx} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                          <div
                            className="w-full rounded-t-md bg-gradient-to-t from-[#22586d] via-[#0e9f77] to-[#72d6b8] transition-all duration-500"
                            style={{ height: `${val}%` }}
                          />
                          <span className="font-mono text-[10px] text-[#6d8590]">W{idx + 1}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 rounded-xl border border-[#e2eae8] bg-white p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#097c5c]">
                        <Activity size={14} />
                        <span>Live Feed</span>
                      </div>
                      <p className="font-display text-lg font-bold text-[#0b222d]">{activeInsigrow.status}</p>
                      <p className="text-xs leading-relaxed text-[#516873]">
                        Unified schema connecting operational databases into executive-ready reporting.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Interactive Shifts Roster Visualizer */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="overflow-hidden rounded-2xl bg-[#071821] p-6 text-white sm:p-8 shadow-[0_28px_70px_rgba(7,24,33,0.18)]">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
                        SHIFTS ROSTER MATRIX
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-white">{activeShift.coverage}</h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-white/[0.04] p-1">
                      {Object.entries(SHIFT_ZONES).map(([key, item]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setShiftZone(key)}
                          className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                            shiftZone === key
                              ? 'bg-[#72d6b8] text-[#071821]'
                              : 'text-[#a9c4cd] hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 space-y-5">
                    {activeShift.rows.map((row) => (
                      <div key={row.team}>
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <span className="font-semibold text-white">{row.team}</span>
                          <span className="font-mono text-[11px] text-[#8db2bd]">{row.shift}</span>
                        </div>
                        <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                          <span
                            className={`block h-full rounded-full ${row.color} transition-all duration-500`}
                            style={{ marginLeft: row.left, width: row.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-[#8db2bd]">
                    <span>00:00 UTC</span>
                    <span className="text-[#72d6b8]">COORDINATED HANDOVER WINDOWS</span>
                    <span>24:00 UTC</span>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#22586d]">
                  <Clock3 size={16} />
                  <span>SHIFTS · WORKFORCE SCHEDULING</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
                  Bring More Clarity to Shift Work.
                </h3>
                <p className="mt-4 text-base leading-[1.75] text-[#516873]">
                  Shifts helps operations leaders coordinate rosters, regional time-zone overlaps, coverage readiness, and
                  daily shift handovers across domestic and offshore teams.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/contact?service=Insigrow%20%2F%20Shifts%20Products"
                    className="ei8-btn ei8-btn-dark !py-3 !px-6 text-sm"
                  >
                    Talk about Shifts <ArrowRight size={15} />
                  </Link>
                  <Link to="/products" className="ei8-btn ei8-btn-outline-dark !py-3 !px-6 text-sm">
                    Product overview <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   3. INDUSTRIES INTERACTIVE SECTOR STAGE (Deep Navy Contrast, All 8)
   ===================================================================== */
export function IndustriesInteractiveSection() {
  const [selectedSlug, setSelectedSlug] = useState(industries[0]?.slug || 'manufacturing');
  const activeSector = industries.find((i) => i.slug === selectedSlug) || industries[0];

  return (
    <section className="bg-[#0b222d] py-20 text-white lg:py-28">
      <div className="ei8-shell">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end" data-reveal="up">
          <div>
            <div className="ei8-eyebrow ei8-eyebrow-light mb-4">
              <span className="ei8-eyebrow-dot" />
              <span>05 / INDUSTRIES</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              Domain Context Across{' '}
              <span className="text-[#72d6b8]">{industries.length} Core Sectors.</span>
            </h2>
          </div>
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#72d6b8] hover:text-white transition"
          >
            Explore all {industries.length} industries <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive 8-Sector Editorial List */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {industries.map((sector, idx) => {
              const isSelected = sector.slug === activeSector.slug;
              return (
                <button
                  key={sector.slug}
                  type="button"
                  onClick={() => setSelectedSlug(sector.slug)}
                  onMouseEnter={() => setSelectedSlug(sector.slug)}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-all ${
                    isSelected ? 'bg-white/[0.08] text-white' : 'text-[#b5cdd5] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? 'text-[#72d6b8]' : 'text-[#6c8f9c]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-base font-bold sm:text-lg">{sector.title}</span>
                  </div>
                  <ArrowRight
                    size={16}
                    className={`transition-transform ${
                      isSelected ? 'translate-x-0 text-[#72d6b8]' : '-translate-x-1 opacity-40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Visual Sector Stage */}
          <div className="lg:col-span-7">
            <div
              key={activeSector.slug}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#071821] animate-[ei8-page-enter_0.35s_ease_both]"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={activeSector.image}
                  alt={activeSector.title}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#071821] via-[#071821]/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
                      <Globe2 size={13} /> SECTOR BRIEF
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      {activeSector.title}
                    </h3>
                  </div>
                  <Link
                    to={`/industries/${activeSector.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#72d6b8] px-4 py-2 text-xs font-bold text-[#071821] transition hover:bg-white"
                  >
                    View sector <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              <div className="grid flex-1 gap-6 p-6 sm:grid-cols-2 sm:p-8">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#8db2bd]">
                    OPERATIONAL CHALLENGE
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#d1e3e8]">{activeSector.challenge}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#72d6b8]">
                    EI8 APPROACH &amp; IMPACT
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#d1e3e8]">{activeSector.solution}</p>
                  <p className="mt-3 text-xs font-semibold text-[#72d6b8]">{activeSector.impact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   4. USE CASES, MAGAZINE FEATURE SPREAD (Pure White, No 3-Card Grid)
   ===================================================================== */
const FEATURED_SECTORS = ['manufacturing', 'financial-services', 'professional-services'];

export function CaseStudiesShowcaseSection() {
  const availableSectors = useCases.filter((u) => FEATURED_SECTORS.includes(u.slug));
  const [selectedSlug, setSelectedSlug] = useState(availableSectors[0]?.slug || 'manufacturing');
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);

  const activeSector = availableSectors.find((u) => u.slug === selectedSlug) || availableSectors[0];
  const sectorCases = activeSector ? activeSector.cases.slice(0, 4) : [];
  const featuredCase = sectorCases[selectedCaseIdx] || sectorCases[0];

  const handleSectorChange = (slug) => {
    setSelectedSlug(slug);
    setSelectedCaseIdx(0);
  };

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="ei8-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal="up">
          <div className="max-w-2xl">
            <div className="ei8-eyebrow mb-4">
              <span className="ei8-eyebrow-dot" />
              <span>06 / PROVEN USE CASES</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Practical Engagements.{' '}
              <span className="text-[#22586d]">Measured Outcomes.</span>
            </h2>
          </div>
          <Link
            to="/use-cases"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#097c5c] hover:underline"
          >
            Explore all {useCases.length} industry playbooks <ArrowRight size={15} />
          </Link>
        </div>

        {/* Sector Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-[#e2eae8] pb-5"
          role="tablist"
          aria-label="Case study industries"
        >
          {availableSectors.map((sector) => {
            const isSelected = selectedSlug === sector.slug;
            return (
              <button
                key={sector.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSectorChange(sector.slug)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                  isSelected
                    ? 'bg-[#0b222d] text-[#72d6b8]'
                    : 'border border-[#dce6e4] bg-white text-[#0b222d] hover:border-[#0e9f77]'
                }`}
              >
                {sector.title}
              </button>
            );
          })}
        </div>

        {/* Magazine Feature Spread */}
        {featuredCase && (
          <div
            key={`${activeSector.slug}-${featuredCase.slug}`}
            className="mt-10 grid gap-12 lg:grid-cols-12 animate-[ei8-page-enter_0.35s_ease_both]"
          >
            {/* Left 7 Cols: Featured Editorial Case Study */}
            <div className="lg:col-span-7 lg:pr-6">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                {activeSector.title} · CASE 0{selectedCaseIdx + 1}
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold leading-[1.16] tracking-[-0.025em] text-[#0b222d] sm:text-4xl">
                {featuredCase.title}
              </h3>
              <p className="mt-3 text-base font-medium italic text-[#22586d]">{featuredCase.tagline}</p>

              <div className="mt-7 space-y-5 border-l-2 border-[#72d6b8] pl-6">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#516873]">
                    Challenge
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#516873]">{featuredCase.challenge}</p>
                </div>
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#097c5c]">
                    Outcome
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0b222d] font-medium">{featuredCase.outcome}</p>
                </div>
              </div>

              {featuredCase.results && featuredCase.results.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {featuredCase.results.map((res) => (
                    <span
                      key={res}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d6e7e2] bg-[#f5faf8] px-4 py-2 text-xs font-bold text-[#0b222d]"
                    >
                      <CheckCircle2 size={14} className="text-[#0e9f77]" />
                      {res}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <Link
                  to={`/use-cases/${activeSector.slug}/${featuredCase.slug}`}
                  className="ei8-btn ei8-btn-dark !py-3 !px-6 text-sm"
                >
                  Read full case study <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Hairline Index of Remaining Sector Cases */}
            <div className="lg:col-span-5">
              <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#516873]">
                More {activeSector.title} Engagements
              </p>
              <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8]">
                {sectorCases.map((item, idx) => {
                  if (idx === selectedCaseIdx) return null;
                  return (
                    <div key={item.slug} className="py-5 transition">
                      <button
                        type="button"
                        onClick={() => setSelectedCaseIdx(idx)}
                        className="flex w-full items-start justify-between gap-4 text-left"
                      >
                        <div>
                          <span className="font-mono text-[11px] font-bold text-[#097c5c]">
                            0{idx + 1}
                          </span>
                          <h4 className="mt-1 font-display text-lg font-bold text-[#0b222d] hover:text-[#0e9f77] transition">
                            {item.title}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#516873]">{item.summary}</p>
                        </div>
                        <ArrowUpRight size={18} className="mt-1 shrink-0 text-[#8aa2ac]" />
                      </button>
                      <div className="mt-3">
                        <Link
                          to={`/use-cases/${activeSector.slug}/${item.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#22586d] hover:text-[#0e9f77]"
                        >
                          Open brief <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* =====================================================================
   5. HOW WE WORK, INTERACTIVE HORIZONTAL TIMELINE (Pure White)
   ===================================================================== */
const ENGAGEMENT_STEPS = [
  {
    num: '01',
    title: 'Discover',
    headline: 'Map Workflows, Data Silos, and Immediate Leverage Points.',
    description:
      'Every engagement starts with operational clarity. We audit existing processes, systems, and bottlenecks to pinpoint where capacity or intelligence creates the fastest return.',
    output: 'Prioritized transformation roadmap & scope alignment',
  },
  {
    num: '02',
    title: 'Build Your Team',
    headline: 'Assemble the Exact Mix of People, Process, and Technology.',
    description:
      'Whether staffing a dedicated offshore team, standing up a data engineering pipeline, or pairing both, we configure talent and tooling around how your business actually operates.',
    output: 'Vetted specialists, architecture blueprint & SLA governance',
  },
  {
    num: '03',
    title: 'Run With Clarity',
    headline: 'Execute Daily Operations with Live Reporting and Accountability.',
    description:
      'Clear ownership, structured handovers, and real-time KPI visibility from day one, so leadership always knows what is shipping and how performance is trending.',
    output: 'Live executive dashboards & predictable operational cadence',
  },
  {
    num: '04',
    title: 'Improve Continuously',
    headline: 'Use Operating Data to Automate, Refine, and Scale Cleanly.',
    description:
      'As workflows mature, we eliminate recurring friction with targeted automation, AI enablement, and predictive models that raise output without inflating headcount.',
    output: 'Compounding efficiency, quality, and margin gains',
  },
];

export function WhyEi8Section() {
  const [activeStep, setActiveStep] = useState(0);
  const current = ENGAGEMENT_STEPS[activeStep];

  return (
    <section className="border-t border-[#e2eae8] bg-white py-20 lg:py-28">
      <div className="ei8-shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal="up">
          <div className="lg:col-span-7">
            <div className="ei8-eyebrow mb-4">
              <span className="ei8-eyebrow-dot" />
              <span>07 / HOW WE WORK</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0b222d] sm:text-5xl">
              Start Focused.{' '}
              <span className="text-[#22586d]">Scale with Confidence.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#516873] lg:col-span-5">
            A four-stage operating methodology designed for enterprise predictability from day one.
          </p>
        </div>

        {/* Horizontal Progress Rail & Interactive Steps */}
        <div className="relative mt-14">
          <div className="hidden lg:block relative h-[2px] w-full bg-[#e2eae8] mb-8" aria-hidden="true">
            <div
              className="h-full bg-gradient-to-r from-[#22586d] via-[#0e9f77] to-[#72d6b8] transition-all duration-500"
              style={{ width: `${((activeStep + 1) / ENGAGEMENT_STEPS.length) * 100}%` }}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`relative border-l-2 pl-5 text-left transition-all lg:border-l-0 lg:pl-0 ${
                    isActive ? 'border-[#0e9f77]' : 'border-[#e2eae8]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition ${
                        isActive
                          ? 'bg-[#0b222d] text-[#72d6b8]'
                          : 'border border-[#dce6e4] bg-white text-[#516873]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`font-display text-lg font-bold ${
                        isActive ? 'text-[#0b222d]' : 'text-[#516873]'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#516873]">{step.headline}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Detail Bar */}
        <div
          key={current.num}
          className="mt-12 grid gap-8 rounded-2xl border border-[#e2eae8] bg-[#f8fbfa] p-7 sm:p-10 lg:grid-cols-12 lg:items-center animate-[ei8-page-enter_0.3s_ease_both]"
        >
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
              STAGE {current.num} · {current.title}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#0b222d]">{current.headline}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#516873] sm:text-base">{current.description}</p>
          </div>
          <div className="border-t border-[#dce6e4] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#22586d]">
              KEY OUTPUT
            </span>
            <p className="mt-2 text-base font-bold text-[#0b222d]">{current.output}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
