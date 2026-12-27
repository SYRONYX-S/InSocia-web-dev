'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { focusAreas } from '@/data/siteContent';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { useAutoPlayProgress } from '@/hooks/useAutoPlayProgress';

export default function FocusAreasGrid() {
  const {
    activeIndex: selectedIdx,
    setActiveIndex: setSelectedIdx,
    isPaused,
    setIsPaused,
    setIsHovered,
    progress,
  } = useAutoPlayProgress(focusAreas.length, 5500);

  const active = focusAreas[selectedIdx];

  return (
    <section className="bg-subtle-grid">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Sectoral Focus Areas
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink mt-1">
              Six Core Domains of Social Transformation
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              className="w-9 h-9 rounded-lg border border-neutral-300 bg-white flex items-center justify-center text-ink-soft hover:border-ink hover:text-ink active:scale-95 transition-all"
              title={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <Link
              href="/focus-areas"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-primary-600 transition-colors"
            >
              <span>Explore All Focus Areas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Selector Left (5 cols) / Image Preview Right (7 cols) — Alternates with ProjectsCarousel */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch lg:h-[480px]"
        >
          <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-neutral-300 border-y border-neutral-300 h-full">
            {focusAreas.map((area, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative w-full flex-1 text-left py-4 px-2 flex items-center justify-between transition-colors ${
                    isSelected ? 'text-primary-600' : 'text-ink hover:text-primary-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-heading tabular-nums text-xs text-ink-muted">
                      0{idx + 1}
                    </span>
                    <span className="font-heading text-lg font-bold">{area.title}</span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      isSelected ? 'translate-x-1 text-primary-600' : 'opacity-40'
                    }`}
                  />

                  {isSelected && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-300/70 overflow-hidden">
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

          <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col h-full shadow-sm">
            {/* Stacked Pre-Decoded Images — Zero Pop-In on Tab Switch */}
            <div className="relative h-56 sm:h-64 bg-neutral-200 overflow-hidden shrink-0">
              {focusAreas.map((area, idx) => (
                <img
                  key={area.id}
                  src={area.image}
                  alt={area.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                    idx === selectedIdx ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                />
              ))}
            </div>

            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                >
                  <h3 className="font-heading text-2xl font-bold text-ink mb-2">
                    {active.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                    {active.summary}
                  </p>
                </motion.div>
              </AnimatePresence>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-neutral-200">
                {active.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-ink-soft">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0 mt-1.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
