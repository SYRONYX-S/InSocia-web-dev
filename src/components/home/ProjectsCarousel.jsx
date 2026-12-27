'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Users, ArrowUpRight, Pause, Play } from 'lucide-react';
import { featuredProjects } from '@/data/projectsData';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { useAutoPlayProgress } from '@/hooks/useAutoPlayProgress';

export default function ProjectsCarousel() {
  const total = featuredProjects.length;
  const {
    activeIndex,
    setActiveIndex,
    prev,
    next,
    isPaused,
    setIsPaused,
    setIsHovered,
    progress,
  } = useAutoPlayProgress(total, 6000);

  const project = featuredProjects[activeIndex];

  return (
    <section className="bg-[#F7F6F3] border-b border-neutral-200">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Past Expertise &amp; Featured Projects
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink mt-1">
              Field-Tested Impact Across Sectors
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-heading tabular-nums text-xs text-ink-muted mr-1">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              className="w-10 h-10 rounded-lg border border-neutral-300 bg-white flex items-center justify-center text-ink-soft hover:border-ink hover:text-ink active:scale-95 transition-all"
              title={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="w-10 h-10 rounded-lg border border-neutral-300 bg-white flex items-center justify-center text-ink hover:border-ink active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="w-10 h-10 rounded-lg border border-neutral-300 bg-white flex items-center justify-center text-ink hover:border-ink active:scale-95 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </ScrollReveal>

        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="border border-neutral-200 rounded-xl overflow-hidden bg-white shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[490px]">
            {/* Stacked Pre-Decoded Slide Images — Smooth Crossfade Without Any Blank Gap */}
            <div className="lg:col-span-5 relative h-[280px] lg:h-full bg-neutral-200 overflow-hidden">
              {featuredProjects.map((p, idx) => (
                <img
                  key={p.id}
                  src={p.image}
                  alt={p.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                    idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                />
              ))}
              <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-md text-xs font-semibold text-ink border border-neutral-200">
                {project.sector}
              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
                    Client: {project.client}
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink leading-snug mb-4">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-5 text-xs text-ink-muted mb-5 pb-4 border-b border-neutral-200">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary-500" />
                      {project.geography}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-primary-500" />
                      {project.scale}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-ink-soft leading-relaxed mb-5">
                    {project.summary}
                  </p>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-2.5">
                      Key Field Findings
                    </h4>
                    <ul className="space-y-2">
                      {project.keyFindings.map((finding) => (
                        <li key={finding} className="flex items-start gap-2.5 text-sm text-ink-soft">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0 mt-2" />
                          <span>{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {featuredProjects.map((p, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View ${p.client} project`}
                        className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                          isActive
                            ? 'w-10 bg-neutral-200'
                            : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                        }`}
                      >
                        {isActive && (
                          <span
                            className="block h-full bg-primary-500 rounded-full origin-left"
                            style={{ transform: `scaleX(${progress})` }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-primary-600 transition-colors"
                >
                  <span>Full Experience Portfolio (14+ Studies)</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
