import React, { useEffect, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export default function ScrollReveal() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [routePulseKey, setRoutePulseKey] = useState(0);

  // Trigger a crisp top-bar sweep animation every time the user switches tabs/routes
  useEffect(() => {
    setRoutePulseKey((k) => k + 1);
  }, [pathname]);

  // Smooth rAF-throttled scroll progress + CSS parallax variable (--ei8-scroll-y)
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      document.documentElement.style.setProperty('--ei8-scroll-y', `${Math.min(scrollTop, 1400)}px`);
      document.documentElement.style.setProperty('--ei8-scroll-deg', `${(scrollTop * 0.045).toFixed(2)}deg`);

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

  // Directional scroll reveals across Home and all subpages
  useEffect(() => {
    if (navigationType !== 'POP' && !hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    if (!('IntersectionObserver' in window)) return undefined;

    let observer = null;
    let mountedTargets = [];

    const setupTimer = window.requestAnimationFrame(() => {
      const revealSelectors = [
        '.ei8-section-heading',
        '.ei8-operations-copy',
        '.ei8-operations-board',
        '.ei8-industries-band > div:first-child',
        '.ei8-sector-orbit',
        '.ei8-contact-panel',
        '.ei8-process-step',
        '.ei8-capability-card',
        '.ei8-board-row',
        '.site-main section:not(:first-of-type)',
        '.site-main article',
        '.site-main a.group',
      ];

      const uniqueSet = new Set();
      document.querySelectorAll(revealSelectors.join(', ')).forEach((el) => {
        if (!el.closest('.ei8-home-hero') && !el.closest('.ei8-editorial-hero')) {
          uniqueSet.add(el);
        }
      });

      mountedTargets = Array.from(uniqueSet);

      mountedTargets.forEach((element, index) => {
        element.classList.add('ei8-scroll-reveal');

        if (element.matches('.ei8-operations-copy, .ei8-industries-band > div:first-child')) {
          element.classList.add('ei8-reveal-left');
        } else if (element.matches('.ei8-operations-board, .ei8-sector-orbit, .ei8-contact-panel')) {
          element.classList.add('ei8-reveal-scale');
        }

        if (
          element.matches(
            'article, a.group, .ei8-capability-card, .ei8-board-row, .ei8-process-step'
          )
        ) {
          element.style.setProperty('--ei8-reveal-delay', `${Math.min(index % 6, 5) * 65}ms`);
        }
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in-view');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );

      mountedTargets.forEach((element) => observer.observe(element));
    });

    return () => {
      window.cancelAnimationFrame(setupTimer);
      if (observer) observer.disconnect();
      mountedTargets.forEach((element) => {
        element.classList.remove('ei8-scroll-reveal', 'ei8-reveal-left', 'ei8-reveal-scale', 'is-in-view');
        element.style.removeProperty('--ei8-reveal-delay');
      });
    };
  }, [pathname, hash, navigationType]);

  const circumference = 2 * Math.PI * 19;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <>
      <div
        className="ei8-scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div
        key={routePulseKey}
        className="ei8-route-bar"
        aria-hidden="true"
      />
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
