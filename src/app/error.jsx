'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, ArrowLeft } from 'lucide-react';
import InSociaTreeSvg from '@/components/common/InSociaTreeSvg';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-white min-h-[calc(100vh-14rem)] flex items-center justify-center py-20">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="w-16 h-20 mx-auto">
          <InSociaTreeSvg />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
          Unexpected Error
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-ink">
          Something Went Wrong
        </h1>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
          We encountered an unexpected issue while rendering this page. You can try reloading this section or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-neutral-300 text-ink text-sm font-semibold hover:border-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
