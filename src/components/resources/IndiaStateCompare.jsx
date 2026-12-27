'use client';

import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';

const stateBenchmarks = [
  {
    state: 'Kerala',
    sdgScore: 79,
    literacy: '96.2%',
    mpiHeadcount: '0.55%',
    insociaFocus: 'Coastal early-warning evaluations, Wayanad landslide DPRs, Clean Adimali (24 wards), tea-plantation & startup evaluations.',
  },
  {
    state: 'Karnataka',
    sdgScore: 72,
    literacy: '77.2%',
    mpiHeadcount: '7.58%',
    insociaFocus: 'Human–wildlife conflict tribal studies (NCF), QCI ZED MSME assessments, and climate-linked gendered heat-health studies (MSSRF).',
  },
  {
    state: 'Tamil Nadu',
    sdgScore: 78,
    literacy: '82.9%',
    mpiHeadcount: '2.20%',
    insociaFocus: 'Youth life-skills & school network evaluations (Magic Bus) and forest-fringe tribal conservation evaluations.',
  },
  {
    state: 'Maharashtra',
    sdgScore: 70,
    literacy: '84.8%',
    mpiHeadcount: '7.81%',
    insociaFocus: 'CSR mobile & community healthcare impact evaluations in Nagpur & Pardhi (IICA) and national heat-health studies (MSSRF & WCD).',
  },
  {
    state: 'Uttar Pradesh',
    sdgScore: 67,
    literacy: '73.0%',
    mpiHeadcount: '22.93%',
    insociaFocus: 'Multi-state spice farmer livelihood & programme quality need assessments (Fairtrade International).',
  },
];

export default function IndiaStateCompare() {
  const [stateA, setStateA] = useState('Kerala');
  const [stateB, setStateB] = useState('Maharashtra');

  const a = stateBenchmarks.find((s) => s.state === stateA);
  const b = stateBenchmarks.find((s) => s.state === stateB);

  return (
    <div id="state-comparator" className="bg-white border border-neutral-200 rounded-lg p-7 sm:p-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-neutral-200 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            <BarChart3 className="w-4 h-4" />
            <span>Pan-India Context Explorer</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink">
            Compare State Development Benchmarks
          </h2>
          <p className="text-sm text-ink-soft mt-1 max-w-2xl">
            Side-by-side comparison of NITI Aayog SDG India Index &amp; Multidimensional Poverty reference indicators across states where InSocia actively conducts field research.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Select first state"
            value={stateA}
            onChange={(e) => setStateA(e.target.value)}
            className="rounded-md border border-neutral-300 bg-[#F7F6F3] text-sm font-medium text-ink px-3.5 py-2"
          >
            {stateBenchmarks.map((s) => (
              <option key={s.state} value={s.state}>{s.state}</option>
            ))}
          </select>
          <span className="text-xs font-semibold text-ink-muted">vs</span>
          <select
            aria-label="Select second state"
            value={stateB}
            onChange={(e) => setStateB(e.target.value)}
            className="rounded-md border border-neutral-300 bg-[#F7F6F3] text-sm font-medium text-ink px-3.5 py-2"
          >
            {stateBenchmarks.map((s) => (
              <option key={s.state} value={s.state}>{s.state}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[a, b].map((item, idx) => (
          <div key={`${item.state}-${idx}`} className="border-t-2 border-primary-500 pt-5 space-y-4">
            <h3 className="font-heading text-2xl font-bold text-ink">{item.state}</h3>

            <div className="grid grid-cols-3 gap-4 py-4 border-y border-neutral-200">
              <div>
                <div className="text-xs text-ink-muted">SDG Index</div>
                <div className="font-heading text-2xl font-bold text-ink tabular-nums">{item.sdgScore}/100</div>
              </div>
              <div>
                <div className="text-xs text-ink-muted">Literacy Rate</div>
                <div className="font-heading text-2xl font-bold text-ink tabular-nums">{item.literacy}</div>
              </div>
              <div>
                <div className="text-xs text-ink-muted">MPI Poverty</div>
                <div className="font-heading text-2xl font-bold text-ink tabular-nums">{item.mpiHeadcount}</div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary-600 mb-1">
                InSocia Field Focus
              </div>
              <p className="text-sm text-ink-soft leading-relaxed">{item.insociaFocus}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-ink-muted">
        Reference benchmarks compiled from NITI Aayog SDG India Index &amp; National Multidimensional Poverty Index publications for contextual program planning.
      </p>
    </div>
  );
}
