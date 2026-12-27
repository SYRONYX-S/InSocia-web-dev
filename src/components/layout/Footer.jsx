'use client';

import Link from 'next/link';
import { ArrowUpRight, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('insocia:open-cookie-settings'));
  };

  return (
    <footer
      id="site-footer"
      className="relative overflow-hidden bg-[#111111] text-neutral-300 min-h-screen flex flex-col justify-between pt-28 pb-8 border-t border-neutral-800"
    >
      {/* Subtle Bottom Linear Accent Glow + Fine Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%]"
        style={{
          background:
            'linear-gradient(to top, rgba(237, 87, 43, 0.24) 0%, rgba(237, 87, 43, 0.10) 32%, rgba(247, 183, 50, 0.04) 62%, rgba(17, 17, 17, 0) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] opacity-[0.18] mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' width='180' height='180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px 180px',
          backgroundRepeat: 'repeat',
          maskImage: 'linear-gradient(to top, black 0%, rgba(0,0,0,0.5) 45%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, rgba(0,0,0,0.5) 45%, transparent 100%)',
        }}
      />

      <div className="relative z-10 w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 flex-1 flex flex-col justify-between">
        {/* Top Architectural Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-neutral-800/90 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-4xl sm:text-5xl xl:text-[3.75rem] font-bold text-white leading-[1.06] tracking-tight">
              Let’s Turn Field Evidence Into Lasting Policy &amp; Impact.
            </h2>
          </div>

          <div className="lg:col-span-5 divide-y divide-neutral-800/90 border-y border-neutral-800/90">
            <Link
              href="/contact#book-call"
              className="group py-4 flex items-center justify-between gap-4 text-white hover:text-primary-400 transition-colors"
            >
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-widest text-neutral-500 group-hover:text-primary-400/80 transition-colors">
                  01 / Advisory
                </span>
                <span className="font-heading text-lg font-semibold">
                  Book a Discovery Call
                </span>
              </div>
              <span className="w-9 h-9 rounded-full border border-neutral-700 group-hover:border-primary-500 group-hover:bg-primary-500 text-neutral-300 group-hover:text-white flex items-center justify-center transition-all duration-300">
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </Link>
            <Link
              href="/resources#verify-certificate"
              className="group py-4 flex items-center justify-between gap-4 text-neutral-300 hover:text-white transition-colors"
            >
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-widest text-neutral-500 group-hover:text-neutral-400 transition-colors">
                  02 / Verification
                </span>
                <span className="font-heading text-base font-medium">
                  Verify an InSocia Certificate
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-primary-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all mr-2.5" />
            </Link>
          </div>
        </div>

        {/* Middle Asymmetric Editorial Grid: Direct Channels Left / Numbered Directory Right */}
        <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Direct Desks
              </div>
              <div className="flex flex-col space-y-2">
                <a
                  href="mailto:info@insocia.in"
                  className="font-heading text-2xl sm:text-3xl font-bold text-white hover:text-primary-400 transition-colors w-fit"
                >
                  info@insocia.in
                </a>
                <a
                  href="mailto:partnerships@insocia.in"
                  className="font-heading text-xl sm:text-2xl font-semibold text-neutral-400 hover:text-primary-400 transition-colors w-fit"
                >
                  partnerships@insocia.in
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-neutral-800/80 max-w-md text-sm">
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-1">Karnataka</div>
                <div className="text-white font-semibold">Bangalore</div>
                <div className="text-xs text-neutral-400">Regional Operations</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-1">Kerala</div>
                <div className="text-white font-semibold">Kozhikode</div>
                <div className="text-xs text-neutral-400">Registered Office</div>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Clean Numbered Navigation */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-5">
                01 / Consultancy
              </div>
              <ul className="divide-y divide-neutral-800/80 border-t border-neutral-800/80">
                {[
                  { label: 'About InSocia', href: '/about' },
                  { label: 'Advisory & Services', href: '/services' },
                  { label: 'Experience Portfolio', href: '/projects' },
                  { label: 'Focus Areas', href: '/focus-areas' },
                  { label: 'Careers & Fellowships', href: '/careers' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group py-3 flex items-center justify-between text-sm text-neutral-300 hover:text-white transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-primary-400 transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-5">
                02 / Portals &amp; Tools
              </div>
              <ul className="divide-y divide-neutral-800/80 border-t border-neutral-800/80">
                {[
                  { label: 'Impact Pool', href: '/partnerships' },
                  { label: 'NPower M&E Assessment', href: '/services#me-assessment' },
                  { label: 'Knowledge Hub & Blogs', href: '/resources' },
                  { label: 'State Comparator', href: '/resources#state-comparator' },
                  { label: 'CSR & Policy Tracker', href: '/resources#policy-tracker' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group py-3 flex items-center justify-between text-sm text-neutral-300 hover:text-white transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-primary-400 transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Socials & Subtle Atmiz Credit (No repeated logo) */}
        <div className="pt-8 border-t border-white/15 flex flex-col lg:flex-row items-center justify-between gap-6 text-xs text-white/75">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2">
            <span className="text-white/85">© {new Date().getFullYear()} InSocia Development Consultancy LLP.</span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms-of-use" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">Cookies</Link>
            <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="hover:text-white transition-colors underline underline-offset-4"
            >
              Cookie Settings
            </button>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="InSocia on LinkedIn"
              className="text-white/70 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="InSocia on X"
              className="text-white/70 hover:text-white transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <span className="text-white/30">·</span>
            <span className="text-white/70 tracking-wide">
              Designed by{' '}
              <a
                href="https://www.atmiz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary-400 transition-colors font-medium"
              >
                Atmiz
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
