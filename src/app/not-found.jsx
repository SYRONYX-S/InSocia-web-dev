import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import InSociaTreeSvg from '@/components/common/InSociaTreeSvg';

export default function NotFound() {
  return (
    <section className="bg-white min-h-[calc(100vh-14rem)] flex items-center justify-center py-20">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="w-16 h-20 mx-auto">
          <InSociaTreeSvg />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
          404 · Page Not Found
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-ink">
          This Page Could Not Be Located
        </h1>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
          The page you requested may have been moved or updated. Return to the homepage or explore our services and research portfolio.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-md border border-neutral-300 text-ink text-sm font-semibold hover:border-ink transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
