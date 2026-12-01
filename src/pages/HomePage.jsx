import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Check, GraduationCap, Layers3, ShieldCheck, Users, Workflow } from 'lucide-react';

const capabilities = [
  {
    icon: Workflow,
    title: 'Managed offshore operations',
    text: 'A dependable extension of your business for accounting, compliance, technology, customer support, HR and administration.',
    tags: ['Accounting', 'Compliance', 'Tech support', 'Customer care', 'HR & admin'],
    link: '/services/managed-operations',
    tone: 'mint',
  },
  {
    icon: BarChart3,
    title: 'Data, analytics & technology',
    text: 'Turn disconnected data and manual work into clear decisions, better systems and measurable progress.',
    tags: ['Data engineering', 'Business intelligence', 'AI & analytics', 'Automation'],
    link: '/capabilities',
    tone: 'blue',
  },
  {
    icon: Users,
    title: 'Recruitment, end to end',
    text: 'Find and onboard the right people, locally or offshore, with hiring and compliance support managed under one roof.',
    tags: ['Domestic hiring', 'Offshore hiring', 'Onboarding', 'Compliance'],
    link: '/services/recruitment',
    tone: 'coral',
  },
  {
    icon: GraduationCap,
    title: 'Training & development',
    text: 'Build practical skills and stronger teams through role-specific learning for domestic and offshore workforces.',
    tags: ['Workforce upskilling', 'AI enablement', 'Role-based training', 'Team development'],
    link: '/services/training',
    tone: 'lavender',
  },
];

const boardRows = [
  ['Accounting', 'Bookkeeping, reconciliations, reporting'],
  ['Compliance', 'Process support and documentation'],
  ['Technology', 'Service desk and technical support'],
  ['Customer support', 'Responsive help across customer channels'],
  ['HR & administration', 'Hiring coordination and people operations'],
  ['A team that scales', 'Start with the functions you need'],
];

const steps = [
  ['Discover', 'We map your goals, current workflows and the gaps worth solving first.'],
  ['Build your team', 'Choose the right mix of people, process and technology for the work.'],
  ['Run with clarity', 'We set clear ownership, reporting and service measures from day one.'],
  ['Improve continuously', 'Use real operating data to refine quality, speed and cost over time.'],
];

const sectors = [
  'Manufacturing',
  'Financial services',
  'Healthcare',
  'Retail',
  'Logistics',
  'Technology',
  'Professional services',
];

const marqueeItems = [
  'EI8 — PEOPLE × PROCESS × TECHNOLOGY',
  'MANAGED OFFSHORE OPERATIONS',
  'DATA, AI & AUTOMATION',
  'DOMESTIC & OFFSHORE RECRUITMENT',
  'INSIGROW & SHIFTS',
  'START WITH ONE NEED · SCALE AS YOU GROW',
];

const handleCardSpotlight = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="ei8-home">
      <section className="ei8-home-hero">
        <div className="ei8-hero-aurora ei8-hero-aurora-1" aria-hidden="true" />
        <div className="ei8-hero-aurora ei8-hero-aurora-2" aria-hidden="true" />
        <div className="ei8-hero-aurora ei8-hero-aurora-3" aria-hidden="true" />
        <div className="ei8-home-hero-noise" aria-hidden="true" />

        <div className="ei8-home-shell ei8-home-hero-grid">
          <div className="ei8-home-copy">
            <div className="ei8-home-eyebrow">
              <span />
              Your partner for smarter work
            </div>
            <h1>
              Build a business that <em>runs better.</em>
            </h1>
            <p className="ei8-home-intro">
              From managed operations and offshore teams to analytics, hiring and training, EI8 brings the people and
              capabilities to move your business forward.
            </p>
            <div className="ei8-home-actions">
              <Link to="/contact" className="ei8-button ei8-button-lime">
                Talk to our team
                <ArrowRight size={16} />
              </Link>
              <Link to="/capabilities" className="ei8-button ei8-button-outline">
                Explore our services
              </Link>
            </div>
            <div className="ei8-home-proof">
              <span>
                <Check size={15} /> One accountable partner
              </span>
              <span>
                <Check size={15} /> Flexible domestic &amp; offshore delivery
              </span>
            </div>
          </div>

          <div className="ei8-orbit-scene" aria-label="EI8 connects operations, people, technology and products">
            <div className="ei8-orbit-backdrop" />
            <div className="ei8-orbit-ring ei8-orbit-ring-one" />
            <div className="ei8-orbit-ring ei8-orbit-ring-two" />

            <svg className="ei8-loop-mark" viewBox="0 0 520 520" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="ei8-loop-gradient" x1="90" y1="70" x2="430" y2="490" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22586D" />
                  <stop offset="50%" stopColor="#72D6B8" />
                  <stop offset="100%" stopColor="#0E9F77" />
                </linearGradient>
              </defs>
              <path
                className="ei8-loop-glow-path"
                d="M260 72C346 72 408 132 408 207C408 255 375 289 260 344C145 399 112 428 112 454C112 482 176 502 260 502C344 502 408 443 408 368C408 320 375 286 260 231C145 176 112 147 112 121C112 93 176 72 260 72Z"
                stroke="url(#ei8-loop-gradient)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="ei8-loop-flow-path"
                d="M260 72C346 72 408 132 408 207C408 255 375 289 260 344C145 399 112 428 112 454C112 482 176 502 260 502C344 502 408 443 408 368C408 320 375 286 260 231C145 176 112 147 112 121C112 93 176 72 260 72Z"
                stroke="url(#ei8-loop-gradient)"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="ei8-orbit-core">
              <div className="ei8-orbit-core-logo">
                <span className="c-e">E</span>
                <span className="c-i">i</span>
                <span className="c-8">8</span>
              </div>
              <small>
                CONNECTED
                <br />
                CAPABILITIES
              </small>
            </div>

            <Link to="/services/managed-operations" className="ei8-orbit-chip ei8-chip-ops">
              <span className="ei8-chip-icon">
                <Workflow size={17} />
              </span>
              <span>
                Operations<small>Run with clarity</small>
              </span>
            </Link>
            <Link to="/services/recruitment" className="ei8-orbit-chip ei8-chip-people">
              <span className="ei8-chip-icon">
                <Users size={17} />
              </span>
              <span>
                People<small>Hire &amp; develop</small>
              </span>
            </Link>
            <Link to="/capabilities" className="ei8-orbit-chip ei8-chip-tech">
              <span className="ei8-chip-icon">
                <BarChart3 size={17} />
              </span>
              <span>
                Technology<small>Data to decisions</small>
              </span>
            </Link>
            <Link to="/products" className="ei8-orbit-chip ei8-chip-products">
              <span className="ei8-chip-icon">
                <Layers3 size={17} />
              </span>
              <span>
                Products<small>Insigrow · Shifts</small>
              </span>
            </Link>
          </div>
        </div>

        <div className="ei8-home-bottomline" aria-label="EI8 key capabilities">
          <div className="ei8-marquee-track">
            {[0, 1].map((dup) => (
              <div className="ei8-marquee-item" key={dup} aria-hidden={dup === 1}>
                {marqueeItems.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <span className="ei8-marquee-dot" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ei8-home-capabilities ei8-home-section">
        <div className="ei8-home-shell">
          <div className="ei8-section-heading">
            <div>
              <span className="ei8-section-index">01 / WHAT WE DO</span>
              <h2>
                The capabilities
                <br />
                to make work flow.
              </h2>
            </div>
            <p>
              Practical support across your operations and workforce, backed by technology and insight that helps every
              part work better.
            </p>
          </div>
          <div className="ei8-capability-grid">
            {capabilities.map(({ icon: Icon, title, text, tags, link, tone }) => (
              <Link
                key={title}
                to={link}
                className={`ei8-capability-card tone-${tone}`}
                onMouseMove={handleCardSpotlight}
              >
                <div className="ei8-capability-card-top">
                  <span className="ei8-capability-icon">
                    <Icon size={23} />
                  </span>
                  <span className="ei8-capability-orbit" aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="ei8-capability-tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="ei8-card-cta">
                  Explore capability
                  <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ei8-home-operations ei8-home-section">
        <div className="ei8-home-shell ei8-operations-grid">
          <div className="ei8-operations-copy">
            <span className="ei8-section-index">02 / MANAGED OFFSHORE OPERATIONS</span>
            <h2>
              More capacity.
              <br />
              <span>Less overhead.</span>
            </h2>
            <p>
              Build a right-sized offshore operation with EI8 managing the people, processes and day-to-day delivery.
              Get the skills you need without carrying the full cost of building every function in-house.
            </p>
            <Link to="/services/managed-operations" className="ei8-button ei8-button-dark">
              Explore offshore operations
              <ArrowRight size={16} />
            </Link>
            <small>
              Cost and savings depend on roles, location, team size and operating model. We’ll scope a comparison around
              your needs.
            </small>
          </div>

          <div className="ei8-operations-board">
            <div className="ei8-board-head">
              <span>YOUR OFFSHORE TEAM</span>
              <span className="ei8-board-status">
                <i />
                READY TO SCALE
              </span>
            </div>
            <div className="ei8-board-grid">
              {boardRows.map(([title, text]) => (
                <div className="ei8-board-row" key={title}>
                  <span className="ei8-board-line" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <span className="ei8-board-dot" />
                </div>
              ))}
            </div>
            <div className="ei8-board-foot">
              <ShieldCheck size={18} />
              <span>Clear ownership, visible delivery, flexible capacity.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ei8-home-approach ei8-home-section">
        <div className="ei8-home-shell">
          <div className="ei8-section-heading">
            <div>
              <span className="ei8-section-index">03 / HOW WE WORK</span>
              <h2>
                Start focused.
                <br />
                Grow with confidence.
              </h2>
            </div>
            <p>
              Every partnership begins with understanding the work. Together, we shape a practical plan and make progress
              visible from the start.
            </p>
          </div>
          <div className="ei8-process-track">
            <span
              className="ei8-process-fill"
              style={{ width: `${(activeStep / (steps.length - 1)) * 78 + 4}%` }}
              aria-hidden="true"
            />
            <span className="ei8-process-beam" aria-hidden="true" />
            {steps.map(([title, text], index) => (
              <article
                className={`ei8-process-step${activeStep === index ? ' is-active' : ''}`}
                key={title}
                onMouseEnter={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
              >
                <span className="ei8-process-dot" aria-hidden="true" />
                <span className="ei8-process-num">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ei8-home-industries ei8-home-section">
        <div className="ei8-home-shell ei8-industries-band">
          <div>
            <span className="ei8-section-index">04 / BUILT FOR YOUR WORLD</span>
            <h2>
              Industry context.
              <br />
              <em>Practical outcomes.</em>
            </h2>
            <p>We bring industry understanding to the work, so solutions fit the realities of your operation.</p>
            <Link to="/industries" className="ei8-text-link">
              Explore industries
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="ei8-sector-orbit">
            <div className="ei8-sector-radar" aria-hidden="true" />
            {sectors.map((sector, i) => (
              <Link key={sector} className={`ei8-sector sector-${i + 1}`} to="/industries">
                {sector}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ei8-home-contact ei8-home-section">
        <div className="ei8-home-shell ei8-contact-panel">
          <div className="ei8-contact-stamp">
            <span>
              <span className="c-e">E</span>
              <span className="c-i">i</span>
              <span className="c-8">8</span>
            </span>
          </div>
          <div>
            <span className="ei8-section-index">LET’S MAKE WORK WORK BETTER</span>
            <h2>
              Tell us what you’re
              <br />
              looking to solve.
            </h2>
            <p>
              We’ll help you find a practical starting point, whether it’s an offshore function, a product trial or a
              stronger team.
            </p>
          </div>
          <Link to="/contact" className="ei8-button ei8-button-light">
            Start a conversation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
