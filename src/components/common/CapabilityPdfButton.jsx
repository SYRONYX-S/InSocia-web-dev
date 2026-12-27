'use client';

import React, { useState } from 'react';
import { FileDown } from 'lucide-react';
import { impactStats, havenFramework, mous } from '@/data/siteContent';
import { servicePillars } from '@/data/servicesData';
import { allExperiences } from '@/data/projectsData';
import { exportPagesToPdf } from '@/utils/renderHtmlToPdf';

const TREE_SVG = `<svg width="36" height="44" viewBox="0 0 192.4 244.81" xmlns="http://www.w3.org/2000/svg"><path fill="#ED572B" d="M192.4,143.35c-6.77,23.93-21.77,43.96-42.23,56.47-11.75,7.17-24.53,11.37-37.47,12.51-.41,5.93-.84,12.02-1.27,18.27-.68,9.66-.43,4.63-.95,14.21l-17.81-.95c.51-9.75.27-4.79.95-14.51,1.27-17.81,2.52-34.03,2.82-49.65-3.47.35-6.96.54-10.42.54-14.62,0-29.02-3.3-42.1-9.8C22.17,159.64,6.61,141.32,0,118.82l17.14-5.01c5.17,17.65,17.49,32.08,34.71,40.63,13.62,6.8,29.05,9.26,44.42,7.28-.49-11.42-1.71-22.74-4.11-34.33-7.55-36.3-25.39-59.99-56.2-74.53l7.63-16.13c29.62,14,49.51,35.9,60.37,66.68,9.01-25.99,12.24-53.41,9.18-79.46l17.73-2.08c4.3,36.63-2.65,75.67-19.63,110.59,3.41,20.76,3.55,40.63,2.52,61.78,9.37-1.19,18.57-4.47,27.1-9.66,16.62-10.15,28.83-26.5,34.38-46.08l17.16,4.85Z"/><path fill="#ED572B" d="M77.63,0c2.76,0,10.58,5.06,12.87,7.06,9.06,7.91,10.16,17.49,6.22,28.53-4.67,13.08-9.85,12.44-20.27,4.73-11.77-8.72-12.64-25.22-4.08-36.64C73.44,2.24,75.78,0,77.63,0Z"/><path fill="#ED572B" d="M44.85,94.89c2.7-.56,11.39,2.77,14.05,4.26,10.49,5.88,13.54,15.02,11.96,26.64-1.88,13.76-7.08,14.2-18.86,8.79-13.32-6.11-17.56-22.08-11.53-35.02.76-1.62,2.58-4.3,4.39-4.68Z"/><path fill="#ED572B" d="M43.23,216.98c-.49-2.7,3.04-11.22,4.59-13.81,6.1-10.25,15.24-13.03,26.72-11.16,13.59,2.22,13.89,7.39,8.23,18.93-6.4,13.04-22.35,16.83-35.01,10.52-1.59-.79-4.2-2.67-4.52-4.47Z"/><path fill="#ED572B" d="M149.12,129.51c1.94,1.71,4.31,10.09,4.68,12.91,1.48,11.15-3.66,18.56-13.25,23.89-11.36,6.3-14.61,2.66-17.16-9.2-2.88-13.4,6.7-25.53,19.77-28.26,1.64-.34,4.67-.48,5.96.67Z"/></svg>`;

export default function CapabilityPdfButton({ variant = 'primary' }) {
  const [generating, setGenerating] = useState(false);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const page1 = `
        <div style="width:794px;height:1123px;background:#FFFFFF;font-family:var(--font-inter),sans-serif;color:#171717;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">
          <div>
            <div style="background:#171717;padding:38px 44px;border-bottom:4px solid #ED572B;display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#F27F5C;font-weight:700;margin-bottom:8px;">Institutional Capability Profile</div>
                <div style="font-family:var(--font-jakarta),sans-serif;font-size:26px;font-weight:700;color:#FFFFFF;line-height:1.15;">InSocia Development Consultancy LLP</div>
                <div style="font-size:12px;color:#A3A3A3;margin-top:8px;">Social Development · Environment · Agriculture · GIS &amp; Impact Advisory</div>
              </div>
              <div style="background:#FFFFFF;padding:10px 12px;border-radius:8px;">${TREE_SVG}</div>
            </div>

            <div style="padding:28px 44px 0;">
              <div style="display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5;padding:16px 0;gap:12px;">
                ${impactStats
                  .map(
                    (s) => `
                  <div>
                    <div style="font-family:var(--font-jakarta),sans-serif;font-size:20px;font-weight:700;color:#ED572B;">${s.value}</div>
                    <div style="font-size:11px;font-weight:600;color:#171717;margin-top:2px;">${s.label}</div>
                  </div>`
                  )
                  .join('')}
              </div>

              <div style="margin-top:26px;">
                <div style="font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#ED572B;font-weight:700;margin-bottom:10px;">Core Practice Pillars</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                  ${servicePillars
                    .map(
                      (p) => `
                    <div style="background:#F7F6F3;border:1px solid #E5E5E5;border-radius:6px;padding:14px 16px;">
                      <div style="font-family:var(--font-jakarta),sans-serif;font-size:13px;font-weight:700;color:#171717;margin-bottom:6px;">
                        <span style="color:#ED572B;">${p.number}.</span> ${p.title}
                      </div>
                      <div style="font-size:10.5px;color:#404040;line-height:1.5;">${p.items.slice(0, 5).join(' · ')}</div>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>

              <div style="margin-top:26px;">
                <div style="font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#ED572B;font-weight:700;margin-bottom:10px;">Guiding Methodology — The HAVEN Framework</div>
                <div style="border-left:2px solid #ED572B;padding-left:16px;display:flex;flex-direction:column;gap:8px;">
                  ${havenFramework
                    .map(
                      (h) => `
                    <div style="font-size:11px;line-height:1.45;">
                      <strong style="color:#171717;">${h.letter} — ${h.title}:</strong>
                      <span style="color:#525252;"> ${h.description}</span>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </div>

          <div style="padding:18px 44px;border-top:1px solid #E5E5E5;display:flex;justify-content:space-between;font-size:10px;color:#737373;">
            <span>Bangalore, Karnataka · Kozhikode, Kerala</span>
            <span>info@insocia.in · www.insocia.in · Page 1 of 2</span>
          </div>
        </div>`;

      const page2 = `
        <div style="width:794px;height:1123px;background:#FFFFFF;font-family:var(--font-inter),sans-serif;color:#171717;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">
          <div>
            <div style="background:#F7F6F3;padding:28px 44px;border-bottom:1px solid #E5E5E5;display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#ED572B;font-weight:700;">Experience Ledger</div>
                <div style="font-family:var(--font-jakarta),sans-serif;font-size:21px;font-weight:700;color:#171717;margin-top:4px;">Selected Research, Evaluation &amp; DPR Portfolio</div>
              </div>
              <div style="font-size:11px;font-weight:600;color:#525252;">7 Indian States</div>
            </div>

            <div style="padding:20px 44px;">
              ${allExperiences
                .slice(0, 9)
                .map(
                  (e, idx) => `
                <div style="padding:10px 0;border-bottom:1px solid #EFEFEF;">
                  <div style="display:flex;justify-content:space-between;gap:12px;">
                    <div style="font-family:var(--font-jakarta),sans-serif;font-size:11.5px;font-weight:700;color:#171717;">${idx + 1}. ${e.assignment}</div>
                    <div style="font-size:10px;font-weight:700;color:#ED572B;white-space:nowrap;">${e.client}</div>
                  </div>
                  <div style="font-size:10px;color:#525252;margin-top:3px;line-height:1.45;">
                    <strong style="color:#171717;">${e.geography}:</strong> ${e.scope}
                  </div>
                </div>`
                )
                .join('')}

              <div style="margin-top:18px;background:#171717;color:#FFFFFF;border-radius:6px;padding:16px 20px;">
                <div style="font-size:9.5px;letter-spacing:0.14em;text-transform:uppercase;color:#F27F5C;font-weight:700;margin-bottom:6px;">Active Memorandums of Understanding (MoUs)</div>
                <div style="font-size:11px;color:#E5E5E5;line-height:1.5;">${mous.map((m) => m.name).join('  ·  ')}</div>
              </div>
            </div>
          </div>

          <div style="padding:18px 44px;border-top:1px solid #E5E5E5;display:flex;justify-content:space-between;font-size:10px;color:#737373;">
            <span>InSocia Development Consultancy LLP</span>
            <span>partnerships@insocia.in · www.insocia.in · Page 2 of 2</span>
          </div>
        </div>`;

      await exportPagesToPdf([page1, page2], 'InSocia_Capability_Profile.pdf');
    } finally {
      setGenerating(false);
    }
  };

  const baseClass =
    variant === 'primary'
      ? 'bg-primary-500 text-white hover:bg-primary-600'
      : 'border border-neutral-300 bg-white text-ink hover:border-ink';

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={generating}
      className={`inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-semibold transition-colors disabled:opacity-60 ${baseClass}`}
    >
      <FileDown className="w-4 h-4" />
      <span>{generating ? 'Generating PDF…' : 'Download Capability Profile (PDF)'}</span>
    </button>
  );
}
