import React from 'react';
import ContactSection from '../components/ContactSection';

const Contact = () => (
  <div className="bg-white text-[#0b222d]">
    <section className="relative overflow-hidden bg-[#071821] py-20 text-white lg:py-24">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-[#0e9f77]/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="ei8-shell relative z-10 max-w-4xl">
        <div className="ei8-eyebrow ei8-eyebrow-light mb-5">
          <span className="ei8-eyebrow-dot" />
          <span>EI8 · LET’S CONNECT</span>
        </div>
        <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-6xl">
          Let&apos;s Make a Little <span className="text-[#72d6b8]">Time for Better Work.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#b2cad2] sm:text-lg">
          Whether you&apos;re exploring managed global operations, data and AI systems, recruitment, training, or
          our Insigrow and Shifts products, connect with our team to find a practical starting point.
        </p>
      </div>
    </section>

    <ContactSection />
  </div>
);

export default Contact;
