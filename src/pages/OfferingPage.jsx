import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import teamOperationsImg from '../assets/team-operations.jpg';
import aboutArchitectureImg from '../assets/about-architecture.jpg';

const offers = {
  'managed-operations': {
    eyebrow: 'MANAGED OFFSHORE OPERATIONS',
    serviceParam: 'Managed Offshore Operations',
    title: 'Build the capacity',
    highlight: 'your business needs.',
    intro:
      'EI8 helps you run essential business functions with a managed offshore team. Bring accounting, compliance, technology, customer support, HR and administration together under one operating partner.',
    image: teamOperationsImg,
    imageAlt: 'Managed offshore operations team collaborating',
    points: [
      ['Accounting operations', 'Bookkeeping, reconciliations, accounts payable and receivable, and regular reporting support.'],
      ['Compliance support', 'Structured process administration, documentation and coordination aligned to your requirements.'],
      ['Technology support', 'Help desk, user support and routine technology operations that keep teams moving.'],
      ['Customer support', 'Flexible customer care coverage across the channels and hours your customers need.'],
      ['HR & administration', 'Hiring coordination, onboarding administration and day-to-day people support.'],
    ],
    close:
      'A practical cost comparison starts with the roles, location, team size, hours and service levels you need. EI8 can help scope a model and compare its total operating cost with your current approach.',
  },
  recruitment: {
    eyebrow: 'DOMESTIC & OFFSHORE RECRUITMENT',
    serviceParam: 'Domestic & Offshore Recruitment',
    title: 'From hiring to compliance,',
    highlight: 'under one roof.',
    intro:
      'Find the right people and get them ready to contribute. EI8 supports domestic and offshore recruitment with a connected process for sourcing, selection, onboarding and workforce administration.',
    image: aboutArchitectureImg,
    imageAlt: 'Contemporary recruitment and consulting environment',
    points: [
      ['Define the role', 'Align on outcomes, skills, location and the working model before sourcing begins.'],
      ['Source & select', 'Build a relevant candidate pipeline and support screening and interview coordination.'],
      ['Onboard with care', 'Coordinate documentation, joining steps and role-specific orientation.'],
      ['Support compliance', 'Manage agreed employment and process documentation with clear ownership.'],
      ['Develop capability', 'Connect recruitment to training, performance feedback and ongoing workforce needs.'],
    ],
    close:
      'Whether you need one specialist or a growing team, we shape the process around your roles and operating context.',
  },
  training: {
    eyebrow: 'TRAINING & DEVELOPMENT',
    serviceParam: 'Training & Development',
    title: 'Skills that show up',
    highlight: 'in the work.',
    intro:
      'Give domestic and offshore teams the practical skills to perform with confidence. EI8 creates learning that connects role expectations, business processes and the tools people use every day.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80',
    imageAlt: 'Workforce upskilling workshop',
    points: [
      ['Role-based learning', 'Training tailored to the work, systems and standards each team needs to follow.'],
      ['Workforce upskilling', 'Build capability across customer service, operations, technology and business functions.'],
      ['AI & digital enablement', 'Help teams apply new tools responsibly in real workflows.'],
      ['Onboarding programmes', 'Give new starters a consistent, useful path into the role and the wider team.'],
      ['Measure and refine', 'Use learner feedback and operating signals to improve learning over time.'],
    ],
    close:
      'Start with a capability gap or a team goal. We’ll help turn it into a focused programme that works for your people and schedule.',
  },
};

export default function OfferingPage() {
  const { slug } = useParams();
  const data = offers[slug] || offers['managed-operations'];

  return (
    <div className="bg-white text-[#0b222d]">
      {/* Architectural Split Header */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-24">
        <div className="ei8-shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
              <span className="ei8-eyebrow-dot" />
              <span>{data.eyebrow}</span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              {data.title} <span className="text-[#72d6b8]">{data.highlight}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#bdd2d9] sm:text-lg">
              {data.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(data.serviceParam)}`}
                className="ei8-btn ei8-btn-mint text-sm"
              >
                Discuss your needs <ArrowRight size={16} />
              </Link>
              <Link to="/capabilities" className="ei8-btn ei8-btn-outline-light text-sm">
                Explore Data &amp; AI capabilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pure White Hairline Scope Breakdown (No Repetitive Cards) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="ei8-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                DELIVERY SCOPE
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0b222d] sm:text-4xl">
                A connected way to get work done.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#516873]">
                Every function is structured with clear SLAs, documented workflows, and direct leadership oversight.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#e2eae8] border-y border-[#e2eae8] lg:col-span-8">
            {data.points.map(([title, text], i) => (
              <div key={title} className="grid gap-4 py-7 sm:grid-cols-[0.45fr_0.55fr] sm:items-start sm:gap-8">
                <div className="flex items-center gap-3.5">
                  <span className="font-mono text-xs font-bold text-[#22586d]">0{i + 1}</span>
                  <CheckCircle2 size={18} className="text-[#0e9f77] shrink-0" />
                  <h3 className="font-display text-xl font-bold text-[#0b222d]">{title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[#516873] sm:text-base">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tailored Model Conversion Strip */}
      <section className="border-t border-[#e2eae8] bg-[#f8fbfa] py-16 lg:py-20">
        <div className="ei8-shell grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#22586d]">
              TAILORED DELIVERY MODEL
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0b222d]">
              A model built around your needs.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#516873]">{data.close}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to={`/contact?service=${encodeURIComponent(data.serviceParam)}`}
              className="ei8-btn ei8-btn-dark text-sm"
            >
              Plan a conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
