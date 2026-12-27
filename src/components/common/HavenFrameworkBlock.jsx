import { havenFramework } from '@/data/siteContent';

export default function HavenFrameworkBlock() {
  return (
    <div className="bg-[#F7F6F3] border border-neutral-200 rounded-xl p-7 sm:p-10">
      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
          Our Guiding Methodology
        </span>
        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink mt-1">
          The HAVEN Framework
        </h3>
      </div>

      <div className="divide-y divide-neutral-300 border-t border-neutral-300">
        {havenFramework.map((item) => (
          <div key={item.letter} className="py-4 last:pb-0 flex items-baseline gap-5">
            <span className="font-heading text-2xl font-bold text-primary-600 w-6 shrink-0">
              {item.letter}
            </span>
            <div>
              <h4 className="font-heading text-base sm:text-lg font-bold text-ink">
                {item.title}
              </h4>
              <p className="text-sm text-ink-soft mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
