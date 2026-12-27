'use client';

import { useEffect, useRef } from 'react';
import { useAutoPlayProgress } from '@/hooks/useAutoPlayProgress';
import SmoothImage from '@/components/common/SmoothImage';

const principles = [
  {
    num: '01',
    title: 'Evidence-First Approach',
    tag: 'Primary Research & Rigor',
    description:
      'We prioritize rigorous primary research and data-driven insights in every engagement, grounding policy recommendations in verifiable field realities.',
    practice:
      'Structured household surveys, key informant interviews, and triangulated mixed-methods baselines across diverse districts.',
    image: '/images/focus-areas/education-and-skills-development.webp',
    caption: 'Primary field data collection & stakeholder validation',
  },
  {
    num: '02',
    title: 'Inclusive Innovation',
    tag: 'Culturally Grounded Design',
    description:
      'We design solutions that are accessible, culturally grounded, and beneficial to diverse communities—never imposing one-size-fits-all templates.',
    practice:
      'Multilingual participatory tools tailored to local dialects, gender dynamics, and community-specific socio-economic contexts.',
    image: '/images/focus-areas/gender-equality-and-inclusion.webp',
    caption: 'Participatory consultations across communities',
  },
  {
    num: '03',
    title: 'Collaborative Partnership',
    tag: 'Multi-Stakeholder Alignment',
    description:
      'We co-create solutions with government bodies, NGOs, CSR leaders, and community stakeholders so ownership stays rooted locally.',
    practice:
      'Joint Theory of Change workshops bringing together district administration, implementing NGOs, and community representatives.',
    image: '/images/focus-areas/rural-development-and-agriculture.webp',
    caption: 'Co-creating programmes with local institutions',
  },
  {
    num: '04',
    title: 'Adaptive Learning',
    tag: 'Iterative Feedback Loops',
    description:
      'We continuously refine our methodologies based on field feedback and measurable outcomes, turning mid-course insights into better delivery.',
    practice:
      'Real-time monitoring dashboards, mid-term process evaluations, and rapid course-correction briefs for programme teams.',
    image: '/images/focus-areas/health-and-wellbeing.webp',
    caption: 'Continuous field monitoring & outcome tracking',
  },
  {
    num: '05',
    title: 'Sustainable Impact',
    tag: 'Systems-Level Continuity',
    description:
      'We focus on creating lasting institutional and community change through systems-level interventions that endure beyond project cycles.',
    practice:
      'Institutional capacity building, governance frameworks, and local leadership handover embedded from day one.',
    image: '/images/focus-areas/sustainable-livelihoods.webp',
    caption: 'Building resilient community & institutional systems',
  },
];

export default function CoreValuesShowcase() {
  const {
    activeIndex,
    setActiveIndex,
    isPaused,
    setIsHovered,
    progress,
  } = useAutoPlayProgress(principles.length, 4200);

  const tabListRef = useRef(null);
  const tabRefs = useRef([]);
  const barRef = useRef(null);

  const activeIndexRef = useRef(activeIndex);
  const progressRef = useRef(progress);
  activeIndexRef.current = activeIndex;
  progressRef.current = progress;

  useEffect(() => {
    const listEl = tabListRef.current;
    const barEl = barRef.current;
    if (!listEl || !barEl) return;

    let metrics = [];
    const measure = () => {
      metrics = tabRefs.current.map((el) =>
        el
          ? {
              left: el.offsetLeft,
              width: el.offsetWidth,
              top: el.offsetTop + el.offsetHeight - 2,
            }
          : { left: 0, width: 0, top: 0 }
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(listEl);

    let trailPos = metrics[activeIndexRef.current]?.left ?? 0;
    let trailVel = 0;
    let leadPos = trailPos;
    let leadVel = 0;
    let lastRowTop = metrics[activeIndexRef.current]?.top ?? 0;
    let rafId;

    const animateBar = () => {
      const m = metrics[activeIndexRef.current];
      if (m) {
        // If wrapped to a different row on small viewports, snap cleanly to that row's start
        if (Math.abs(m.top - lastRowTop) > 4) {
          trailPos = m.left;
          trailVel = 0;
          leadPos = m.left;
          leadVel = 0;
          lastRowTop = m.top;
        }

        const targetTrail = m.left;
        const targetLead = m.left + m.width * progressRef.current;

        // Leading point springs slightly faster so it stretches ahead on forward jumps
        const leadForce = (targetLead - leadPos) * 0.18;
        leadVel = (leadVel + leadForce) * 0.68;
        leadPos += leadVel;

        // Trailing point springs slightly behind so it retracts elastically like a sling
        const trailForce = (targetTrail - trailPos) * 0.11;
        trailVel = (trailVel + trailForce) * 0.68;
        trailPos += trailVel;

        if (Math.abs(targetTrail - trailPos) < 0.2 && Math.abs(trailVel) < 0.08) {
          trailPos = targetTrail;
          trailVel = 0;
        }
        if (Math.abs(targetLead - leadPos) < 0.2 && Math.abs(leadVel) < 0.08) {
          leadPos = targetLead;
          leadVel = 0;
        }

        const left = Math.min(trailPos, leadPos);
        const width = Math.max(3, Math.abs(leadPos - trailPos));

        barEl.style.top = `${m.top}px`;
        barEl.style.transform = `translate3d(${left}px, 0, 0)`;
        barEl.style.width = `${width}px`;
      }

      rafId = requestAnimationFrame(animateBar);
    };

    rafId = requestAnimationFrame(animateBar);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="space-y-8"
    >
      {/* Top Architectural Tab Strip with Continuous Elastic Sling-Spring Bar */}
      <div
        ref={tabListRef}
        role="tablist"
        aria-label="InSocia Core Values"
        className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-b border-neutral-200"
      >
        {principles.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.num}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`relative text-left px-4 py-4 transition-colors duration-300 group focus:outline-none ${
                isActive ? 'text-ink' : 'text-ink-muted hover:text-ink-soft'
              }`}
            >
              <span
                className={`block font-heading tabular-nums text-xs font-bold tracking-widest mb-1 transition-colors duration-300 ${
                  isActive ? 'text-primary-600' : 'text-neutral-400 group-hover:text-neutral-600'
                }`}
              >
                {item.num}
              </span>
              <span className="block font-heading text-sm sm:text-base font-semibold leading-snug">
                {item.title}
              </span>
            </button>
          );
        })}

        {/* Single Continuous Elastic Sling Indicator */}
        <span
          ref={barRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 h-[2px] bg-primary-500 rounded-full will-change-transform"
          style={{ width: 0 }}
        />
      </div>

      {/* Editorial Stage — Stacked Grid Crossfade Prevents Blank Gaps & Layout Jumps */}
      <div className="rounded-2xl border border-neutral-200/90 bg-white overflow-hidden shadow-[0_8px_30px_-18px_rgba(23,23,23,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Synchronized Crossfading Editorial Copy & Field Practice */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 grid grid-cols-1 grid-rows-1">
            {principles.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.num}
                  aria-hidden={!isActive}
                  className={`[grid-area:1/1] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'opacity-100 translate-y-0 z-10'
                      : 'opacity-0 translate-y-2 pointer-events-none z-0'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        {item.tag}
                      </span>
                      <span className="font-heading tabular-nums text-4xl sm:text-5xl font-bold text-neutral-200 select-none">
                        {item.num}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink leading-tight">
                      {item.title}
                    </h3>

                    <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                        In Field Practice
                      </span>
                      <p className="text-sm text-ink leading-relaxed max-w-xl">
                        {item.practice}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-ink-muted shrink-0 tabular-nums">
                      {isPaused ? 'Paused' : `${activeIndex + 1} / ${principles.length}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Pre-mounted Crossfading Field Visual */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-neutral-100 overflow-hidden">
            {principles.map((item, idx) => (
              <div
                key={item.num}
                aria-hidden={idx !== activeIndex}
                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                  idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <SmoothImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="block text-[11px] font-semibold uppercase tracking-widest text-primary-300 mb-1">
                    Principle {item.num}
                  </span>
                  <p className="text-sm font-medium text-white/95 leading-snug">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
