'use client';

import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck, RotateCcw, FileDown, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { meAssessmentCategories } from '@/data/servicesData';
import { exportPagesToPdf } from '@/utils/renderHtmlToPdf';

export default function MeAssessmentTool() {
  const [activeCat, setActiveCat] = useState(0);
  const [answers, setAnswers] = useState({});
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = meAssessmentCategories.reduce(
    (acc, cat) => acc + cat.questions.length,
    0
  );

  const yesCount = Object.values(answers).filter((v) => v === 'yes').length;
  const answeredCount = Object.keys(answers).length;
  const scorePercent = Math.round((yesCount / totalQuestions) * 100);

  const handleSelect = (catIdx, qIdx, val) => {
    setAnswers((prev) => ({ ...prev, [`${catIdx}-${qIdx}`]: val }));
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setActiveCat(0);
  };

  const getReadinessTier = () => {
    if (scorePercent >= 80) return { label: 'CSR & SSE Institutional Ready', color: 'text-emerald-700' };
    if (scorePercent >= 50) return { label: 'Developing Institutional Capacity', color: 'text-secondary-600' };
    return { label: 'Early-Stage / NPower Incubation Recommended', color: 'text-primary-600' };
  };

  const tier = getReadinessTier();
  const currentCat = meAssessmentCategories[activeCat];

  const downloadScorecardPdf = async () => {
    const gaps = [];
    const pillarRows = meAssessmentCategories
      .map((cat, catIdx) => {
        const catTotal = cat.questions.length;
        let catYes = 0;
        cat.questions.forEach((_, qIdx) => {
          if (answers[`${catIdx}-${qIdx}`] === 'yes') catYes += 1;
        });
        const pct = Math.round((catYes / catTotal) * 100);
        if (pct < 100) gaps.push({ category: cat.category, pct, catYes, catTotal });

        const barColor = pct >= 75 ? '#171717' : '#ED572B';
        return `
          <div style="padding:10px 0;border-bottom:1px solid #EFEFEF;">
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:6px;">
              <strong style="color:#171717;font-family:var(--font-jakarta),sans-serif;">${catIdx + 1}. ${cat.category}</strong>
              <span style="color:#525252;font-weight:600;">${catYes}/${catTotal} (${pct}%)</span>
            </div>
            <div style="width:100%;height:7px;background:#EFEFEF;border-radius:999px;overflow:hidden;">
              <div style="width:${pct}%;height:100%;background:${barColor};border-radius:999px;"></div>
            </div>
          </div>`;
      })
      .join('');

    const html = `
      <div style="width:794px;height:1123px;background:#FFFFFF;font-family:var(--font-inter),sans-serif;color:#171717;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;">
        <div>
          <div style="background:#171717;padding:34px 44px;border-bottom:4px solid #ED572B;">
            <div style="font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#F27F5C;font-weight:700;">NPower™ Institutional Diagnostic</div>
            <div style="font-family:var(--font-jakarta),sans-serif;font-size:24px;font-weight:700;color:#FFFFFF;margin-top:6px;">NGO Compliance &amp; SSE Readiness Scorecard</div>
            <div style="font-size:11px;color:#A3A3A3;margin-top:6px;">InSocia Development Consultancy LLP · Generated ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
          </div>

          <div style="padding:26px 44px 0;">
            <div style="background:#F7F6F3;border:1px solid #E5E5E5;border-radius:6px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#737373;font-weight:600;">Organisation</div>
                <div style="font-family:var(--font-jakarta),sans-serif;font-size:16px;font-weight:700;color:#171717;margin-top:2px;">${orgName.trim() || 'Self-Assessment Participant'}</div>
                <div style="font-size:11.5px;color:#ED572B;font-weight:600;margin-top:4px;">${tier.label}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-family:var(--font-jakarta),sans-serif;font-size:32px;font-weight:700;color:#ED572B;line-height:1;">${scorePercent}%</div>
                <div style="font-size:11px;color:#525252;margin-top:4px;">${yesCount} / ${totalQuestions} Indicators Met</div>
              </div>
            </div>

            <div style="margin-top:22px;">
              <div style="font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#ED572B;font-weight:700;margin-bottom:6px;">8-Pillar Readiness Breakdown</div>
              ${pillarRows}
            </div>

            <div style="margin-top:20px;border-left:3px solid #ED572B;padding-left:14px;">
              <div style="font-family:var(--font-jakarta),sans-serif;font-size:12px;font-weight:700;color:#171717;margin-bottom:4px;">Priority Strengthening Notes</div>
              <div style="font-size:10.5px;color:#525252;line-height:1.5;">
                ${
                  gaps.length === 0
                    ? 'All 8 institutional pillars scored 100%. Your organisation demonstrates strong readiness for CSR-1 partnerships and Social Stock Exchange (SSE) onboarding.'
                    : gaps
                        .slice(0, 3)
                        .map((g) => `• <strong>${g.category} (${g.catYes}/${g.catTotal}):</strong> Prioritize documentation and statutory compliance to meet CSR-1 &amp; SSE audit thresholds.`)
                        .join('<br/>')
                }
              </div>
            </div>
          </div>
        </div>

        <div style="padding:18px 44px;border-top:1px solid #E5E5E5;display:flex;justify-content:space-between;font-size:10px;color:#737373;">
          <span>InSocia Development Consultancy LLP · Bangalore &amp; Kozhikode</span>
          <span>info@insocia.in · www.insocia.in</span>
        </div>
      </div>`;

    const safeName = (orgName.trim() || 'Organisation').replace(/[^a-zA-Z0-9_-]/g, '_');
    await exportPagesToPdf([html], `InSocia_NPower_Scorecard_${safeName}.pdf`);
  };

  return (
    <div id="me-assessment" className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-neutral-200 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            <ClipboardCheck className="w-4 h-4" />
            <span>Interactive Diagnostic &amp; PDF Scorecard</span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ink">
            Assess Your Organisation’s M&amp;E &amp; Compliance Readiness
          </h3>
          <p className="text-sm text-ink-soft mt-1">
            Step through {meAssessmentCategories.length} institutional pillars ({totalQuestions} checks) and download a formatted NPower™ Readiness Scorecard PDF.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-[#F7F6F3] border border-neutral-200 rounded-lg px-5 py-3 shrink-0">
          <div>
            <div className="text-xs font-semibold uppercase text-ink-muted">Live Score</div>
            <div className="font-heading tabular-nums text-2xl font-bold text-ink">
              {yesCount} / {totalQuestions}{' '}
              <span className="text-sm text-ink-muted">({scorePercent}%)</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-md border border-neutral-200 bg-white text-ink-muted hover:text-ink transition-colors"
            title="Reset assessment"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Focused Split Stepper: Left Pillar Selector + Right Active Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 divide-y divide-neutral-200 border-y border-neutral-200">
          {meAssessmentCategories.map((cat, idx) => {
            const isSelected = idx === activeCat;
            const catAnswered = cat.questions.filter((_, qIdx) => answers[`${idx}-${qIdx}`]).length;
            return (
              <button
                key={cat.category}
                type="button"
                onClick={() => setActiveCat(idx)}
                className={`w-full text-left py-3 px-2 flex items-center justify-between text-sm transition-colors ${
                  isSelected ? 'text-primary-600 font-semibold' : 'text-ink-soft hover:text-ink'
                }`}
              >
                <span>
                  {idx + 1}. {cat.category}
                </span>
                <span className="text-xs tabular-nums text-ink-muted">
                  {catAnswered}/{cat.questions.length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 p-6 sm:p-8 rounded-lg bg-[#F7F6F3] border border-neutral-200 space-y-6">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
            <h4 className="font-heading text-xl font-bold text-ink">
              {activeCat + 1}. {currentCat.category}
            </h4>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCat((c) => Math.max(0, c - 1))}
                disabled={activeCat === 0}
                aria-label="Previous category"
                className="w-8 h-8 rounded border border-neutral-300 bg-white flex items-center justify-center text-ink disabled:opacity-35"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveCat((c) => Math.min(meAssessmentCategories.length - 1, c + 1))}
                disabled={activeCat === meAssessmentCategories.length - 1}
                aria-label="Next category"
                className="w-8 h-8 rounded border border-neutral-300 bg-white flex items-center justify-center text-ink disabled:opacity-35"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="divide-y divide-neutral-200">
            {currentCat.questions.map((q, qIdx) => {
              const key = `${activeCat}-${qIdx}`;
              const val = answers[key];
              return (
                <div key={key} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm">
                  <span className="text-ink-soft leading-relaxed">{q}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSelect(activeCat, qIdx, 'yes')}
                      className={`px-3.5 py-1.5 rounded text-xs font-semibold border transition-colors ${
                        val === 'yes'
                          ? 'bg-ink text-white border-ink'
                          : 'bg-white text-ink-muted border-neutral-300 hover:border-ink'
                      }`}
                    >
                      YES
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelect(activeCat, qIdx, 'no')}
                      className={`px-3.5 py-1.5 rounded text-xs font-semibold border transition-colors ${
                        val === 'no'
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'bg-white text-ink-muted border-neutral-300 hover:border-ink'
                      }`}
                    >
                      NO
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Unified Architectural Verdict, Scorecard Export & Review Strip */}
      <div className="mt-10 pt-8 border-t border-neutral-200 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 flex-1 max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-ink-muted">
              <span>Assessment Verdict</span>
              <span className="text-neutral-300">/</span>
              <span className="tabular-nums">
                {answeredCount} of {totalQuestions} Answered
              </span>
            </div>
            <h4 className={`font-heading text-2xl sm:text-[1.75rem] font-bold leading-snug ${tier.color}`}>
              {tier.label}
            </h4>
            <div className="w-full max-w-md h-[3px] bg-neutral-200/80 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-500 transition-all duration-500 ease-out rounded-full"
                style={{ width: `${Math.max(3, (answeredCount / totalQuestions) * 100)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={downloadScorecardPdf}
            className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 hover:-translate-y-0.5 active:scale-[0.98] transition-all shrink-0 self-start lg:self-end"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Scorecard (PDF)</span>
          </button>
        </div>

        <div className="pt-6 border-t border-neutral-200/70">
          {submitted ? (
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Consultation request noted for {orgName || email}.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSubmitted(true);
              }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end"
            >
              <div className="lg:col-span-4">
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  Optional: Add your organisation name (imprinted on your PDF) and email to request an NPower™ review.
                </p>
              </div>
              <div className="lg:col-span-3">
                <label htmlFor="me-org-name" className="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1">
                  Organisation Name
                </label>
                <input
                  id="me-org-name"
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="e.g. Sahyadri Trust"
                  className="w-full px-0 py-2 bg-transparent border-0 border-b border-neutral-300 text-sm text-ink placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none transition-colors"
                />
              </div>
              <div className="lg:col-span-3">
                <label htmlFor="me-org-email" className="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1">
                  Official Email
                </label>
                <input
                  id="me-org-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@ngo.org"
                  className="w-full px-0 py-2 bg-transparent border-0 border-b border-neutral-300 text-sm text-ink placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none transition-colors"
                />
              </div>
              <div className="lg:col-span-2 flex lg:justify-end">
                <button
                  type="submit"
                  className="group w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ink text-white text-xs sm:text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                >
                  <span>Request Review</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
