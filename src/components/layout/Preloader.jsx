'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InSociaTreeSvg from '@/components/common/InSociaTreeSvg';
import { markImageLoaded } from '@/components/common/SmoothImage';

const CORE_ASSETS = [
  '/images/focus-areas/rural-development-and-agriculture.webp',
  '/images/focus-areas/education-and-skills-development.webp',
  '/images/focus-areas/environmental-sustainability.webp',
  '/images/focus-areas/gender-equality-and-inclusion.webp',
  '/images/focus-areas/sustainable-livelihoods.webp',
  '/images/focus-areas/health-and-wellbeing.webp',
];

function preloadAsset(src) {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = async () => {
      try {
        if (img.decode) await img.decode();
      } catch {
        // ignore decode errors
      }
      markImageLoaded(src);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Always warm image cache in background
    CORE_ASSETS.forEach((src) => preloadAsset(src));

    if (sessionStorage.getItem('insocia_loaded') === '1') {
      setVisible(false);
      return;
    }

    let cancelled = false;

    const waitForReady = async () => {
      const docReady =
        document.readyState === 'complete'
          ? Promise.resolve()
          : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

      const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
      const assetsReady = Promise.all(CORE_ASSETS.map(preloadAsset));
      const minDrawTime = new Promise((resolve) => setTimeout(resolve, 950));
      const maxWait = new Promise((resolve) => setTimeout(resolve, 2600));

      await Promise.race([
        Promise.all([docReady, fontsReady, assetsReady, minDrawTime]),
        maxWait,
      ]);

      if (!cancelled) {
        sessionStorage.setItem('insocia_loaded', '1');
        setVisible(false);
      }
    };

    waitForReady();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#FAF9F7] flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          <div className="w-24 h-28">
            <InSociaTreeSvg className="w-full h-full tree-preloader" />
          </div>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.35 }}
            className="mt-4 text-xs font-heading font-semibold uppercase tracking-[0.25em] text-ink"
          >
            InSocia
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
