'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { impactStats, statesCovered, mous } from '@/data/siteContent';
import { partnerLogos } from '@/data/partnersData';
import { ScrollReveal } from '@/components/common/MotionPrimitives';

function AnimatedStat({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const match = value.match(/^([\d,]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/,/g, ''), 10) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || !target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return;
    }

    const duration = 2200;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function ImpactAndPartners() {
  return (
    <section className="bg-[#F7F6F3] border-b border-neutral-200">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-20">
        {/* Typographic Numbers Ledger with Hover & Longer Count-Up */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Our Work in Numbers
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink mt-1">
              Measurable Reach Across India
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">
            Active across {statesCovered.map((s) => s.name).join(', ')} and pan-India collaborations.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-y border-neutral-300 divide-y sm:divide-y-0 sm:divide-x divide-neutral-300">
          {impactStats.map((stat) => (
            <div
              key={stat.label}
              className="group relative py-7 px-4 sm:px-6 transition-all duration-300 hover:bg-white cursor-default"
            >
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-primary-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              <div className="font-heading text-3xl sm:text-4xl font-bold text-ink group-hover:text-primary-600 transition-colors duration-300">
                <AnimatedStat value={stat.value} />
              </div>
              <div className="text-sm font-semibold text-ink mt-2">{stat.label}</div>
              <div className="text-xs text-ink-muted mt-1 leading-relaxed">{stat.detail}</div>
            </div>
          ))}
        </div>

        {/* Partners & Associates — Full Color by Default + Clamp Responsive Sizing */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-ink">
              Partners &amp; Institutional Associates
            </h3>
            <Link
              href="/partnerships"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              <span>Partnerships &amp; Impact Pool</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-4 sm:gap-6 items-center py-7 border-y border-neutral-200">
            {partnerLogos.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center transition-transform duration-300 hover:scale-105"
                title={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  style={{ height: 'clamp(2.25rem, 3.2vw, 3.25rem)' }}
                  className="w-auto max-w-full object-contain"
                />
              </div>
            ))}
          </div>

          {/* Typographic MoU Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {mous.map((mou) => (
              <div key={mou.name} className="border-l-2 border-primary-500 pl-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary-600">
                  Memorandum of Understanding
                </div>
                <div className="text-sm font-bold text-ink mt-1">{mou.name}</div>
                <p className="text-xs text-ink-soft mt-1 leading-relaxed">{mou.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
