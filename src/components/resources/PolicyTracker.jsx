'use client';

import React, { useState } from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import { trackerItems } from '@/data/trackerData';

const categories = ['All', 'Social Stock Exchange', 'FCRA & Compliance', 'CSR & Grants', 'Environmental & ESG'];

export default function PolicyTracker() {
  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = trackerItems.filter((item) => {
    const matchesCat = activeCat === 'All' || item.category === activeCat;
    const matchesQuery =
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.summary.toLowerCase().includes(query.toLowerCase()) ||
      item.authority.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div id="policy-tracker" className="bg-white border border-neutral-200 rounded-lg p-7 sm:p-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-neutral-200 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            <ShieldAlert className="w-4 h-4" />
            <span>CSR, Grant &amp; Regulatory Tracker</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink">
            Verified Policy &amp; Compliance Bulletins
          </h2>
          <p className="text-sm text-ink-soft mt-1 max-w-2xl">
            Curated regulatory updates and direct official portal links for Indian NGOs, social auditors, and CSR teams.
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by FCRA, SSE, CSR-1, SEBI…"
          className="rounded-md border border-neutral-300 bg-[#F7F6F3] text-sm text-ink px-4 py-2 min-w-[240px]"
        />
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCat(cat)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              activeCat === cat
                ? 'bg-ink text-white'
                : 'bg-[#F7F6F3] text-ink-soft hover:text-ink border border-neutral-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tracker Rows */}
      <div className="divide-y divide-neutral-200 border-t border-neutral-200">
        {filtered.map((item) => (
          <div key={item.id} className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-3 space-y-1">
              <span className="inline-block text-xs font-semibold text-primary-600">
                {item.category}
              </span>
              <div className="text-xs text-ink-muted">{item.authority}</div>
              <div className="text-[11px] font-medium text-ink">{item.status}</div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-heading text-lg font-bold text-ink">{item.title}</h3>
              <p className="text-sm text-ink-soft mt-1 leading-relaxed">{item.summary}</p>
            </div>

            <div className="lg:col-span-2 lg:text-right">
              <a
                href={item.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-700"
              >
                <span>Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 pt-4 border-t border-neutral-200 text-xs text-ink-muted">
        Disclaimer: Bulletins summarize published regulatory frameworks and link directly to official government/exchange portals for primary verification.
      </p>
    </div>
  );
}
