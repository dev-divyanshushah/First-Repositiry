import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { ensureGsap, prefersReducedMotion } from '../lib/motion';

function scrollImmediatelyToTop() {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, 0);
  }
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  html.style.scrollBehavior = prevBehavior;
}

export default function ScrollReveal() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [routePulseKey, setRoutePulseKey] = useState(0);

  useEffect(() => {
    setRoutePulseKey((k) => k + 1);
  }, [pathname]);

  // Always snap to the very top before paint when navigating to a new route without a hash
  useLayoutEffect(() => {
    if (navigationType === 'POP' && !hash) return undefined;

    if (!hash) {
      scrollImmediatelyToTop();
      const raf = window.requestAnimationFrame(() => {
        if (window.scrollY > 0) scrollImmediatelyToTop();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return undefined;
  }, [pathname, hash, navigationType]);

  // Smooth scroll progress & back-to-top ring
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const vh = window.innerHeight || 900;
      const docHeight = document.documentElement.scrollHeight - vh;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setProgress(ratio);
      setShowTop(scrollTop > 280);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Global GSAP reveal & parallax engine
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const motion = ensureGsap();
    if (!motion) return undefined;
    const { gsap, ScrollTrigger } = motion;

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray('[data-reveal]');
      revealEls.forEach((el) => {
        const direction = el.getAttribute('data-reveal') || 'up';
        const delay = parseFloat(el.getAttribute('data-delay') || '0');
        const fromVars = {
          opacity: 0,
          duration: 0.85,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        };
        if (direction === 'up') fromVars.y = 32;
        if (direction === 'left') fromVars.x = -36;
        if (direction === 'right') fromVars.x = 36;
        if (direction === 'scale') fromVars.scale = 0.94;

        gsap.from(el, {
          ...fromVars,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const parallaxEls = gsap.utils.toArray('[data-parallax]');
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '-30');
        gsap.to(el, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [pathname]);

  const circumference = 2 * Math.PI * 19;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <>
      <div
        className="ei8-scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div key={routePulseKey} className="ei8-route-bar" aria-hidden="true" />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`ei8-scroll-top${showTop ? ' is-visible' : ''}`}
        aria-label="Scroll back to top"
      >
        <svg className="ei8-scroll-top-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="19" className="ei8-scroll-top-track" />
          <circle
            cx="22"
            cy="22"
            r="19"
            className="ei8-scroll-top-fill"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <ArrowUp size={16} />
      </button>
    </>
  );
}
