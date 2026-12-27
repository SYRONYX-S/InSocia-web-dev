import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import InSociaTreeSvg from '@/components/common/InSociaTreeSvg';
import SmoothImage from '@/components/common/SmoothImage';

export default function HeroSection() {
  return (
    <section className="bg-subtle-grid border-b border-neutral-200 min-h-screen flex items-center -mt-24 pt-32 pb-14">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
        {/* Left Column: Refined Title Scale + Richer Editorial Copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-3.5">
            <div className="w-9 h-11 shrink-0">
              <InSociaTreeSvg />
            </div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-primary-600">
              <span>Social Development</span>
              <span className="text-neutral-300">/</span>
              <span>Environment</span>
              <span className="text-neutral-300">/</span>
              <span>Agriculture</span>
            </div>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-[1.18] tracking-tight">
            Advancing Equitable Social Impact &amp; Policies Through Research, Innovation, and Action
          </h1>

          <p className="text-base sm:text-lg text-ink-soft leading-[1.65] max-w-2xl">
            InSocia partners with governments, NGOs, CSR foundations, and international development agencies to design evidence-based solutions for sustainable social development—connecting rigorous primary research and multilingual grassroots insights with practical implementation across India.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-primary-500 text-white text-sm font-semibold shadow-sm hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/20 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-neutral-300 bg-white/90 backdrop-blur-sm text-ink text-sm font-semibold shadow-sm hover:border-ink hover:bg-white hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="w-4 h-4 text-primary-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          <div className="pt-7 border-t border-neutral-300/80 grid grid-cols-3 gap-8 max-w-xl">
            <div>
              <div className="font-heading text-2xl sm:text-3xl font-bold text-ink tabular-nums">20+</div>
              <div className="text-xs text-ink-muted mt-0.5">Field Projects</div>
            </div>
            <div>
              <div className="font-heading text-2xl sm:text-3xl font-bold text-ink tabular-nums">7 States</div>
              <div className="text-xs text-ink-muted mt-0.5">Across India</div>
            </div>
            <div>
              <div className="font-heading text-2xl sm:text-3xl font-bold text-ink tabular-nums">5,000+</div>
              <div className="text-xs text-ink-muted mt-0.5">Stakeholders</div>
            </div>
          </div>
        </div>

        {/* Right Column: Wide Editorial Field Showcase */}
        <div className="lg:col-span-5 relative h-[420px] sm:h-[500px] xl:h-[560px] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-200 shadow-md group">
          <SmoothImage
            src="/images/focus-areas/rural-development-and-agriculture.webp"
            alt="InSocia grassroots field research across India"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          <div className="absolute bottom-7 left-7 right-7 text-white space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-primary-400">
              Bangalore · Kozhikode
            </div>
            <p className="font-heading text-xl font-bold leading-snug">
              From coastal early-warning evaluations to tribal conservation studies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
