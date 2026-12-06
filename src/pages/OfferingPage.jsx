import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import teamOperationsImg from '../assets/team-operations.jpg';
import techEnvironmentImg from '../assets/tech-environment.jpg';
import aboutArchitectureImg from '../assets/about-architecture.jpg';

const offers = {
  'managed-operations': {
    eyebrow: 'MANAGED GLOBAL OPERATIONS',
    serviceParam: 'Managed Global Operations',
    title: 'Build the Capacity',
    highlight: 'Your Business Needs.',
    intro:
      'EI8 helps you run essential business functions with a managed offshore team. Bring accounting, compliance, technology enablement, customer support, HR and administration together under one operating partner.',
    image: teamOperationsImg,
    imageAlt: 'Managed Global Operations team collaborating',
    points: [
      {
        title: 'Accounting Operations',
        text: 'Bookkeeping, reconciliations, accounts payable and receivable, and regular reporting support.',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80',
      },
      {
        title: 'Compliance & Process Governance',
        text: 'Structured compliance workflows, records, controls and coordination aligned to your requirements.',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80',
      },
      {
        title: 'Technology & Systems Enablement',
        text: 'Help desk, user support, systems administration and routine technology operations that keep teams moving.',
        image: techEnvironmentImg,
      },
      {
        title: 'Customer Support',
        text: 'Flexible customer care coverage across the channels and hours your customers need.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80',
      },
      {
        title: 'HR & Administration',
        text: 'Hiring coordination, onboarding administration and day-to-day people support.',
        image: aboutArchitectureImg,
      },
    ],
    close:
      'A practical cost comparison starts with the roles, location, team size, hours and service levels you need. EI8 can help scope a model and compare its total operating cost with your current approach.',
  },
  recruitment: {
    eyebrow: 'DOMESTIC & OFFSHORE RECRUITMENT',
    serviceParam: 'Domestic & Offshore Recruitment',
    title: 'From Hiring to Compliance,',
    highlight: 'Under One Roof.',
    intro:
      'Find the right people and get them ready to contribute. EI8 supports domestic and offshore recruitment with a connected process for sourcing, selection, onboarding and workforce administration.',
    image: aboutArchitectureImg,
    imageAlt: 'Contemporary recruitment and consulting environment',
    points: [
      {
        title: 'Define the Role',
        text: 'Align on outcomes, skills, location and the working model before sourcing begins.',
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80',
      },
      {
        title: 'Source & Select',
        text: 'Build a relevant candidate pipeline and support screening and interview coordination.',
        image: teamOperationsImg,
      },
      {
        title: 'Onboard with Care',
        text: 'Coordinate documentation, joining steps and role-specific orientation.',
        image: 'https://images.unsplash.com/photo-1576267423048-15c0040fec78?w=900&q=80',
      },
      {
        title: 'Support Compliance',
        text: 'Manage agreed employment and process documentation with clear ownership.',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80',
      },
      {
        title: 'Develop Capability',
        text: 'Connect recruitment to training, performance feedback and ongoing workforce needs.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80',
      },
    ],
    close:
      'Whether you need one specialist or a growing team, we shape the process around your roles and operating context.',
  },
  training: {
    eyebrow: 'TRAINING & DEVELOPMENT',
    serviceParam: 'Training & Development',
    title: 'Skills That Show Up',
    highlight: 'in the Work.',
    intro:
      'Give domestic and offshore teams the practical skills to perform with confidence. EI8 creates learning that connects role expectations, business processes and the tools people use every day.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80',
    imageAlt: 'Workforce upskilling workshop',
    points: [
      {
        title: 'Role-Based Learning',
        text: 'Training tailored to the work, systems and standards each team needs to follow.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80',
      },
      {
        title: 'Workforce Upskilling',
        text: 'Build capability across customer service, operations, technology and business functions.',
        image: teamOperationsImg,
      },
      {
        title: 'AI & Digital Enablement',
        text: 'Help teams apply new tools responsibly in real workflows.',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80',
      },
      {
        title: 'Onboarding Programmes',
        text: 'Give new starters a consistent, useful path into the role and the wider team.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80',
      },
      {
        title: 'Measure and Refine',
        text: 'Use learner feedback and operating signals to improve learning over time.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80',
      },
    ],
    close:
      'Start with a capability gap or a team goal. We’ll help turn it into a focused programme that works for your people and schedule.',
  },
};

export default function OfferingPage() {
  const { slug } = useParams();
  const activeSlug = offers[slug] ? slug : 'managed-operations';
  const data = offers[activeSlug];
  const isManagedOps = activeSlug === 'managed-operations';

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

      {/* Photo Cards Breakdown Inside Each Service */}
      <section className="bg-white py-20 lg:py-28">
        <div className="ei8-shell">
          <div className="flex flex-col justify-between gap-6 border-b border-[#e2eae8] pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#097c5c]">
                DELIVERY SCOPE
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0b222d] sm:text-4xl">
                A Connected Way to Get Work Done.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#516873]">
              Every function is structured with clear SLAs, documented workflows, and direct leadership oversight.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {data.points.map((item, i) => (
              <article
                key={item.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce6e4] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0e9f77] hover:shadow-[0_20px_48px_rgba(11,34,45,0.09)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0b222d]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#071821]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#071821]/80 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#72d6b8] backdrop-blur-sm">
                    0{i + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-[#0b222d] group-hover:text-[#0e9f77] transition">
                      {item.title}
                    </h3>
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#0e9f77]" />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#516873] flex-1">{item.text}</p>
                  {!isManagedOps && (
                    <Link
                      to={`/contact?service=${encodeURIComponent(data.serviceParam)}`}
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#22586d] group-hover:text-[#0e9f77]"
                    >
                      Scope {item.title} <ArrowRight size={13} />
                    </Link>
                  )}
                </div>
              </article>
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
              A Model Built Around Your Needs.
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
