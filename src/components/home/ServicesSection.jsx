'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Pause, Play } from 'lucide-react';
import { servicePillars } from '@/data/servicesData';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { useAutoPlayProgress } from '@/hooks/useAutoPlayProgress';

export default function ServicesSection({ showNpowerBanner = true }) {
  const {
    activeIndex: activeIdx,
    setActiveIndex: setActiveIdx,
    isPaused,
    setIsPaused,
    setIsHovered,
    progress,
  } = useAutoPlayProgress(servicePillars.length, 5500);

  const activePillar = servicePillars[activeIdx];

  return (
    <section className="bg-accent-wash border-b border-neutral-200">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Our Services
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink mt-1">
              From Primary Field Evidence to Policy &amp; Digital Systems
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              className="w-10 h-10 rounded-lg border border-neutral-300 bg-white flex items-center justify-center text-ink-soft hover:border-ink hover:text-ink active:scale-95 transition-all"
              title={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-500 text-white text-sm font-semibold shadow-sm hover:bg-primary-600 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Interactive Split Index — Pauses smoothly on hover without resetting */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 lg:grid-cols-12 border-t border-b border-neutral-200 lg:h-[640px]"
        >
          <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-neutral-200 lg:border-r border-neutral-200 h-full">
            {servicePillars.map((pillar, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative w-full flex-1 text-left py-5 pr-6 transition-colors flex items-center gap-4 ${
                    isSelected ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span
                    className={`font-heading tabular-nums text-xs self-start pt-1 ${
                      isSelected ? 'text-primary-600 font-semibold' : 'text-ink-muted'
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-xl font-bold">{pillar.title}</h3>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected ? 'text-primary-600 translate-x-1' : 'opacity-0'
                        }`}
                      />
                    </div>
                    <p className="text-sm text-ink-soft mt-1 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>

                  {isSelected && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-200 overflow-hidden">
                      <div
                        className="h-full bg-primary-500 origin-left"
                        style={{ transform: `scaleX(${progress})` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 bg-[#F7F6F3] flex flex-col justify-between h-full overflow-hidden">
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
                    Pillar {activePillar.number} Capabilities
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink mb-6">
                    {activePillar.title}
                  </h3>

                  <ul className="divide-y divide-neutral-200 border-t border-neutral-200">
                    {activePillar.items.map((item) => (
                      <li
                        key={item}
                        className="py-3 text-sm sm:text-base text-ink flex items-center gap-3"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-5 border-t border-neutral-200 flex items-center justify-between">
              <Link
                href="/services"
                className="group text-sm font-semibold text-ink hover:text-primary-600 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>View Full Services &amp; Methodology</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <span className="text-xs text-ink-muted tabular-nums">
                {activeIdx + 1} / {servicePillars.length}
              </span>
            </div>
          </div>
        </div>

        {showNpowerBanner && (
          <ScrollReveal className="mt-12 rounded-xl border border-neutral-200 bg-[#FAF9F7] border-l-4 border-l-primary-500 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                NPower — NGO Empowerment Initiative
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink">
                NGO Capacity Building &amp; Organisational Readiness
              </h3>
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-2xl">
                Specialized incubation, 12A/80G/FCRA/CSR-1 compliance guidance, Theory of Change design, and our interactive M&amp;E Self-Assessment with downloadable readiness scorecards.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/services#me-assessment"
                className="px-6 py-3.5 rounded-lg bg-primary-500 text-white text-sm font-semibold shadow-sm hover:bg-primary-600 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
              >
                Assess Org. M&amp;E
              </Link>
              <Link
                href="/services#ngo-capacity"
                className="px-6 py-3.5 rounded-lg border border-neutral-300 bg-white text-ink text-sm font-semibold hover:border-ink hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
              >
                Explore NPower
              </Link>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
