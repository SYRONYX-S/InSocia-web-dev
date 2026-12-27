'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

function smoothScrollToTarget(target, lenis) {
  if (!target) return;
  const offset = -104;
  if (lenis) {
    lenis.scrollTo(target, {
      offset,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      lenisRef.current = lenis;
      window.__insociaLenis = lenis;

      let rafId;
      function raf(time) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      // Intercept all same-page hash anchor clicks so they glide smoothly instead of jumping
      const handleAnchorClick = (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
          return;
        }
        const anchor = e.target.closest('a[href]');
        if (!anchor) return;

        const rawHref = anchor.getAttribute('href');
        if (!rawHref || !rawHref.includes('#')) return;

        let url;
        try {
          url = new URL(anchor.href, window.location.href);
        } catch {
          return;
        }

        if (url.origin !== window.location.origin) return;
        const normalizedTarget = url.pathname.replace(/\/$/, '') || '/';
        const normalizedCurrent = window.location.pathname.replace(/\/$/, '') || '/';
        if (normalizedTarget !== normalizedCurrent || !url.hash) return;

        const id = decodeURIComponent(url.hash.slice(1));
        const target = document.getElementById(id);
        if (!target) return;

        e.preventDefault();
        if (window.location.hash !== url.hash) {
          window.history.pushState(null, '', url.hash);
        }
        smoothScrollToTarget(target, lenisRef.current);
      };

      document.addEventListener('click', handleAnchorClick);

      return () => {
        document.removeEventListener('click', handleAnchorClick);
        cancelAnimationFrame(rafId);
        lenis.destroy();
        lenisRef.current = null;
        if (window.__insociaLenis === lenis) {
          delete window.__insociaLenis;
        }
      };
    }

    return undefined;
  }, []);

  // Handle cross-page hash arrivals smoothly after PageTransition finishes entering
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const timer = setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          smoothScrollToTarget(target, lenisRef.current);
        }
      }, 480);
      return () => clearTimeout(timer);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
    }
    return undefined;
  }, [pathname]);

  return <>{children}</>;
}
