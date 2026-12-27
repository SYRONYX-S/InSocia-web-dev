'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'insocia_cookie_consent_v1';

function CookieToggle({ checked, disabled, onChange, isDarkZone, label }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={`w-5 h-5 rounded-md flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:outline-none ${
        disabled ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer active:scale-90'
      } ${
        checked
          ? 'bg-primary-500 text-white'
          : isDarkZone
          ? 'bg-white/10 hover:bg-white/15 text-transparent'
          : 'bg-black/[0.07] hover:bg-black/[0.12] text-transparent'
      }`}
    >
      <Check className={`w-3.5 h-3.5 stroke-[2.5] transition-transform duration-200 ${checked ? 'scale-100' : 'scale-0'}`} />
    </button>
  );
}

export default function CookieConsent() {
  const [openBanner, setOpenBanner] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [isDarkZone, setIsDarkZone] = useState(false);
  const [prefs, setPrefs] = useState({
    essential: true,
    analytics: false,
    functional: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setOpenBanner(true);
    } else {
      try {
        setPrefs(JSON.parse(saved));
      } catch {
        setOpenBanner(true);
      }
    }

    const handleOpenEvent = () => {
      setOpenBanner(true);
      setShowPrefs(true);
    };
    window.addEventListener('insocia:open-cookie-settings', handleOpenEvent);
    return () => window.removeEventListener('insocia:open-cookie-settings', handleOpenEvent);
  }, []);

  useEffect(() => {
    if (!openBanner) return;

    const checkDarkZone = () => {
      const footerEl = document.getElementById('site-footer');
      if (!footerEl) {
        setIsDarkZone(false);
        return;
      }
      const rect = footerEl.getBoundingClientRect();
      setIsDarkZone(rect.top <= window.innerHeight - 64);
    };

    checkDarkZone();
    window.addEventListener('scroll', checkDarkZone, { passive: true });
    window.addEventListener('resize', checkDarkZone, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkDarkZone);
      window.removeEventListener('resize', checkDarkZone);
    };
  }, [openBanner]);

  const saveConsent = (nextPrefs) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPrefs));
    setPrefs(nextPrefs);
    setOpenBanner(false);
    setShowPrefs(false);
  };

  return (
    <AnimatePresence>
      {openBanner && (
        <motion.div
          role="dialog"
          aria-label="Cookie and Privacy Consent"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.97 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-[90] backdrop-blur-2xl border rounded-2xl p-5 sm:p-6 transition-colors duration-500 ease-out ${
            isDarkZone
              ? 'bg-[#161616]/88 border-white/[0.08] text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]'
              : 'bg-white/82 border-black/[0.06] text-ink shadow-[0_20px_50px_-15px_rgba(23,23,23,0.16)]'
          }`}
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div
              className={`flex items-center gap-2 text-sm font-heading font-bold transition-colors duration-500 ${
                isDarkZone ? 'text-white' : 'text-ink'
              }`}
            >
              <Cookie className="w-4 h-4 text-primary-500 shrink-0" />
              <span>Privacy &amp; Cookie Preferences</span>
            </div>
            <button
              type="button"
              onClick={() => saveConsent({ essential: true, analytics: false, functional: false })}
              aria-label="Dismiss and use essential cookies only"
              className={`p-1 rounded-full transition-colors duration-300 focus:outline-none ${
                isDarkZone
                  ? 'text-neutral-400 hover:text-white hover:bg-white/10'
                  : 'text-ink-muted hover:text-ink hover:bg-black/5'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p
            className={`text-xs leading-relaxed mb-4 transition-colors duration-500 ${
              isDarkZone ? 'text-neutral-300' : 'text-ink-soft'
            }`}
          >
            We use strictly necessary cookies for site functionality and optional analytics to improve our research portal. Read our{' '}
            <Link
              href="/cookie-policy"
              className={`underline transition-colors duration-500 ${
                isDarkZone ? 'text-primary-400 hover:text-primary-300' : 'text-primary-600 hover:text-primary-700'
              }`}
            >
              Cookie Policy
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy-policy"
              className={`underline transition-colors duration-500 ${
                isDarkZone ? 'text-primary-400 hover:text-primary-300' : 'text-primary-600 hover:text-primary-700'
              }`}
            >
              Privacy Policy
            </Link>
            .
          </p>

          <AnimatePresence initial={false}>
            {showPrefs && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  className={`mb-4 p-3.5 rounded-xl border space-y-3 text-xs transition-colors duration-500 ${
                    isDarkZone
                      ? 'bg-white/[0.04] border-white/[0.06]'
                      : 'bg-black/[0.025] border-black/[0.05]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-medium transition-colors duration-500 ${isDarkZone ? 'text-white' : 'text-ink'}`}>
                      Essential Cookies (Always Active)
                    </span>
                    <CookieToggle
                      checked={true}
                      disabled={true}
                      isDarkZone={isDarkZone}
                      label="Essential Cookies"
                    />
                  </div>
                  <div
                    onClick={() => setPrefs((p) => ({ ...p, functional: !p.functional }))}
                    className="flex items-center justify-between cursor-pointer select-none"
                  >
                    <span className={`transition-colors duration-500 ${isDarkZone ? 'text-neutral-300' : 'text-ink-soft'}`}>
                      Functional Preferences
                    </span>
                    <CookieToggle
                      checked={prefs.functional}
                      onChange={(val) => setPrefs((p) => ({ ...p, functional: val }))}
                      isDarkZone={isDarkZone}
                      label="Functional Preferences"
                    />
                  </div>
                  <div
                    onClick={() => setPrefs((p) => ({ ...p, analytics: !p.analytics }))}
                    className="flex items-center justify-between cursor-pointer select-none"
                  >
                    <span className={`transition-colors duration-500 ${isDarkZone ? 'text-neutral-300' : 'text-ink-soft'}`}>
                      Aggregated Analytics
                    </span>
                    <CookieToggle
                      checked={prefs.analytics}
                      onChange={(val) => setPrefs((p) => ({ ...p, analytics: val }))}
                      isDarkZone={isDarkZone}
                      label="Aggregated Analytics"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => saveConsent({ essential: true, analytics: true, functional: true })}
              className="px-4 py-2 rounded-lg bg-primary-500 text-white text-xs font-semibold hover:bg-primary-600 transition-colors focus:outline-none"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => saveConsent({ essential: true, analytics: false, functional: false })}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-500 focus:outline-none ${
                isDarkZone
                  ? 'bg-white/[0.08] text-white hover:bg-white/[0.14]'
                  : 'bg-black/[0.05] text-ink hover:bg-black/[0.1]'
              }`}
            >
              Essential Only
            </button>
            {showPrefs ? (
              <button
                type="button"
                onClick={() => saveConsent(prefs)}
                className={`px-3 py-2 text-xs font-semibold transition-colors duration-500 focus:outline-none ${
                  isDarkZone ? 'text-primary-400 hover:text-primary-300' : 'text-primary-600 hover:text-primary-700'
                }`}
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className={`px-3 py-2 text-xs font-medium underline transition-colors duration-500 focus:outline-none ${
                  isDarkZone ? 'text-neutral-400 hover:text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                Customize
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
