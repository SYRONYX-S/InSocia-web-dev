'use client';

import { useContext, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';

function FrozenRouter({ children }) {
  const context = useContext(LayoutRouterContext);
  const [frozen] = useState(() => context);

  return (
    <LayoutRouterContext.Provider value={frozen}>
      {children}
    </LayoutRouterContext.Provider>
  );
}

function resetScrollToTop() {
  if (typeof window === 'undefined') return;
  if (window.location.hash) return;
  window.scrollTo(0, 0);
  if (window.__insociaLenis) {
    window.__insociaLenis.scrollTo(0, { immediate: true });
  }
}

export default function PageTransition({ children }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={resetScrollToTop}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
        }}
        exit={{
          opacity: 0,
          y: -10,
          transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
        }}
      >
        <FrozenRouter>{children}</FrozenRouter>
      </motion.div>
    </AnimatePresence>
  );
}
