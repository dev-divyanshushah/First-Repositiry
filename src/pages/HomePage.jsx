import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import AboutMetricsSection from '../components/home/AboutMetricsSection';
import CapabilitiesStageSection from '../components/home/CapabilitiesStageSection';
import {
  CaseStudiesShowcaseSection,
  IndustriesInteractiveSection,
  ProductsShowcaseSection,
  TechnologyIntelligenceSection,
  WhyEi8Section,
} from '../components/home/EnterpriseShowcaseSections';

export default function Home() {
  return (
    <div className="bg-white text-[#0b222d]">
      {/* 1. Full-Viewport Cinematic Hero */}
      <HeroSection />

      {/* 2. Brand Marquee, Swiss Hairline Scale & Editorial Introduction */}
      <AboutMetricsSection />

      {/* 3. Interactive Capabilities Stage (Operations, Data & AI, Recruitment, Training) */}
      <CapabilitiesStageSection />

      {/* 4. Connected Technology & Intelligence Architecture */}
      <TechnologyIntelligenceSection />

      {/* 5. Software Showcases: Insigrow & Shifts */}
      <ProductsShowcaseSection />

      {/* 6. Interactive 8-Sector Industries Stage */}
      <IndustriesInteractiveSection />

      {/* 7. Magazine-Spread Use Cases & Measured Outcomes */}
      <CaseStudiesShowcaseSection />

      {/* 8. Interactive Horizontal Engagement Timeline */}
      <WhyEi8Section />

      {/* 9. Confident Enterprise Conversion CTA */}
      <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-28">
        <div
          className="pointer-events-none absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#0e9f77]/20 blur-[120px]"
          aria-hidden="true"
        />
        <div className="ei8-shell relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="up">
            <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
              <span className="ei8-eyebrow-dot" />
              <span>BEGIN WITH EI8</span>
            </div>
            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Tell Us What Your Operation Is Ready to Solve Next.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#b2cad2] sm:text-lg">
              Whether scoping a dedicated offshore function, unifying fragmented enterprise data, or piloting Insigrow
              and Shifts, our team responds within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
            <Link to="/contact" className="ei8-btn ei8-btn-mint">
              Start a conversation
              <ArrowRight size={17} />
            </Link>
            <Link to="/use-cases" className="ei8-btn ei8-btn-outline-light">
              View case studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
