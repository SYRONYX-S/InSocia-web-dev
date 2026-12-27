import { ScrollReveal } from '@/components/common/MotionPrimitives';

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="bg-subtle-grid border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-14 sm:pb-16">
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4">
        <ScrollReveal>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink max-w-4xl leading-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base sm:text-lg text-ink-soft max-w-3xl leading-relaxed">
              {description}
            </p>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
