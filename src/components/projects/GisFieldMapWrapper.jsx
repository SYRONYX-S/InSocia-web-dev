'use client';

import dynamic from 'next/dynamic';

const GisFieldMap = dynamic(() => import('@/components/projects/GisFieldMap'), {
  ssr: false,
  loading: () => (
    <div className="border border-neutral-200 rounded-lg bg-[#F7F6F3] h-[480px] flex items-center justify-center text-sm text-ink-muted">
      Loading GIS Field-Presence Map…
    </div>
  ),
});

export default function GisFieldMapWrapper() {
  return <GisFieldMap />;
}
