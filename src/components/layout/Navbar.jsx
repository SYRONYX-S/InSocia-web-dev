'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '/' },
  {
    name: 'About',
    href: '/about',
    dropdown: [
      { name: 'Our Story & Team', href: '/about' },
      { name: 'Partnerships & Impact Pool', href: '/partnerships' },
      { name: 'Careers & Fellowships', href: '/careers' },
    ],
  },
  {
    name: 'Services',
    href: '/services',
    dropdown: [
      { name: 'Advisory & Research Services', href: '/services' },
      { name: 'NGO Capacity Building (NPower)', href: '/services#ngo-capacity' },
      { name: 'M&E Readiness Diagnostic', href: '/services#me-assessment' },
      { name: 'Sectoral Focus Areas', href: '/focus-areas' },
    ],
  },
  { name: 'Projects', href: '/projects' },
  {
    name: 'Resources',
    href: '/resources',
    dropdown: [
      { name: 'Knowledge Hub & Blogs', href: '/resources' },
      { name: 'State Development Comparator', href: '/resources#state-comparator' },
      { name: 'CSR & Policy Tracker', href: '/resources#policy-tracker' },
      { name: 'Certificate Verification', href: '/resources#verify-certificate' },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isDarkZone, setIsDarkZone] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Transition navbar smoothly to dark mode when reaching the dark footer
  useEffect(() => {
    const checkFooterOverlap = () => {
      const footer = document.getElementById('site-footer');
      if (!footer) {
        setIsDarkZone(false);
        return;
      }
      const rect = footer.getBoundingClientRect();
      setIsDarkZone(rect.top <= 96);
    };

    checkFooterOverlap();
    window.addEventListener('scroll', checkFooterOverlap, { passive: true });
    window.addEventListener('resize', checkFooterOverlap);
    return () => {
      window.removeEventListener('scroll', checkFooterOverlap);
      window.removeEventListener('resize', checkFooterOverlap);
    };
  }, [pathname]);

  const handleMouseEnter = (idx) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(idx);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-50 h-24">
      {/* Stacked Light & Dark Blurred Fade-Out Backdrops — Crossfades Smoothly via Opacity */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 backdrop-blur-md bg-gradient-to-b from-white/95 via-white/85 to-transparent transition-opacity duration-500 ease-out ${
          isDarkZone ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 backdrop-blur-md bg-gradient-to-b from-[#111111]/95 via-[#111111]/85 to-transparent transition-opacity duration-500 ease-out ${
          isDarkZone ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        }}
      />

      <div className="relative w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 h-24 flex items-center justify-between">
        {/* Left: Brand Logo with Smooth Crossfade Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group" aria-label="InSocia Home">
          <img
            src="/images/logo-icon.svg"
            alt=""
            className="h-11 w-auto logo-icon-sway"
          />
          <span className="relative h-10 inline-flex items-center">
            <img
              src="/images/logo-text.svg"
              alt="InSocia"
              className={`h-10 w-auto transition-opacity duration-500 ease-out ${
                isDarkZone ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <img
              src="/images/logo-text.svg"
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-10 w-auto brightness-0 invert transition-opacity duration-500 ease-out ${
                isDarkZone ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </span>
        </Link>

        {/* Center: Clean Unified Navlinks */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {navItems.map((item, idx) => {
            const matchesPath = (href) => {
              const base = href.split('#')[0] || '/';
              return base === '/' ? pathname === '/' : pathname === base || pathname.startsWith(`${base}/`);
            };
            const isActive =
              matchesPath(item.href) ||
              Boolean(item.dropdown?.some((sub) => matchesPath(sub.href)));

            const linkColor = isDarkZone
              ? isActive
                ? 'text-white'
                : 'text-neutral-300 hover:text-white'
              : isActive
              ? 'text-ink'
              : 'text-ink-soft hover:text-ink';

            if (!item.dropdown) {
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative py-2 text-sm font-semibold transition-colors ${linkColor}`}
                >
                  {item.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-primary-500 rounded-full"
                    />
                  )}
                </Link>
              );
            }

            return (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpenDropdown(null)}
                  className={`relative inline-flex items-center gap-1 py-2 text-sm font-semibold transition-colors ${linkColor}`}
                  aria-expanded={openDropdown === idx}
                >
                  <span>{item.name}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === idx ? 'rotate-180 text-primary-500' : ''
                    }`}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-primary-500 rounded-full"
                    />
                  )}
                </Link>

                <AnimatePresence>
                  {openDropdown === idx && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-72 z-50"
                    >
                      <div
                        className={`backdrop-blur-2xl shadow-[0_20px_45px_rgba(0,0,0,0.12)] p-2 rounded-2xl transition-colors ${
                          isDarkZone
                            ? 'bg-[#1a1a1a]/95 ring-1 ring-white/10'
                            : 'bg-white/90 ring-1 ring-black/[0.06]'
                        }`}
                      >
                        <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-primary-500">
                          {item.name}
                        </div>
                        <div className="space-y-0.5">
                          {item.dropdown.map((sub) => {
                            const subBase = sub.href.split('#')[0] || '/';
                            const isSubActive = !sub.href.includes('#') && (pathname === subBase || pathname.startsWith(`${subBase}/`));
                            return (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`group/item flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                                  isSubActive
                                    ? isDarkZone
                                      ? 'text-primary-400 bg-white/[0.08] font-semibold'
                                      : 'text-primary-600 bg-[#FAF9F7] font-semibold'
                                    : isDarkZone
                                    ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                                    : 'text-ink-soft hover:text-ink hover:bg-[#FAF9F7]'
                                }`}
                              >
                                <span className="group-hover/item:translate-x-1 transition-transform">
                                  {sub.name}
                                </span>
                                <span
                                  className={`w-1.5 h-1.5 rounded-full bg-primary-500 transition-opacity ${
                                    isSubActive ? 'opacity-100' : 'opacity-0 group-hover/item:opacity-100'
                                  }`}
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right: Adaptive Pill CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact"
            className={`group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-xs font-semibold shadow-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ${
              isDarkZone
                ? 'bg-white text-ink hover:bg-neutral-100'
                : 'bg-ink text-white hover:bg-neutral-800 hover:shadow-md'
            }`}
          >
            <span>Start a Conversation</span>
            <span className="w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center group-hover:bg-primary-400 transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-full backdrop-blur-md transition-colors ${
            isDarkZone
              ? 'bg-white/10 text-white hover:text-primary-400'
              : 'bg-white/80 text-ink hover:text-primary-600'
          }`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mx-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-neutral-200 shadow-xl px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <div key={item.name} className="border-b border-neutral-100 last:border-b-0 py-1.5">
              <Link
                href={item.href}
                className="block px-2 py-2 text-base font-medium text-ink hover:text-primary-600"
              >
                {item.name}
              </Link>
              {item.dropdown && (
                <div className="pl-4 space-y-1 pb-1">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-2 py-1.5 text-sm text-ink-muted hover:text-primary-600"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
