'use client';

import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, Search, Award } from 'lucide-react';
import { certificateRegistry } from '@/data/resourcesData';

export default function CertificateVerifier() {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    const normalized = certId.trim().toUpperCase();
    if (!normalized) return;

    const record = certificateRegistry[normalized];
    if (record) {
      setResult({ found: true, id: normalized, ...record });
    } else {
      setResult({ found: false, id: normalized });
    }
  };

  return (
    <div
      id="verify-certificate"
      className="bg-white border border-neutral-200 rounded-xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Left 6 Cols: Input & Controls */}
      <div className="lg:col-span-6 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
            Certificate Verification Portal
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink mb-2">
            Verify an InSocia Certificate
          </h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Employers, academic institutions, and participants can verify the authenticity of certificates issued by InSocia. Try sample ID{' '}
            <button
              type="button"
              onClick={() => setCertId('INS-2026-001')}
              className="font-semibold text-primary-600 bg-primary-50 px-2 py-0.5 rounded border border-primary-200 hover:bg-primary-100 transition-colors"
            >
              INS-2026-001
            </button>
            .
          </p>
        </div>

        <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="Enter Certificate Number (e.g. INS-2026-001)"
            className="flex-1 px-4 py-3 rounded-lg border border-neutral-300 bg-[#F7F6F3] text-sm text-ink focus:border-primary-500 focus:ring-primary-500"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-ink text-white text-sm font-semibold hover:bg-primary-600 active:scale-[0.98] transition-all"
          >
            <Search className="w-4 h-4" />
            <span>Verify</span>
          </button>
        </form>
      </div>

      {/* Right 6 Cols: Live Verification Output / Authenticity Panel */}
      <div className="lg:col-span-6">
        {result && result.found ? (
          <div className="p-6 rounded-lg bg-emerald-50 border border-emerald-200 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
              <ShieldCheck className="w-5 h-5" />
              <span>CERTIFICATE VERIFIED</span>
            </div>
            <p className="text-sm text-ink-soft">
              This certificate is authentic and has been issued by{' '}
              <strong>Institute for Social Impact and Advocacy — InSocia</strong>.
            </p>
            <div className="pt-3 border-t border-emerald-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-ink-soft">
              <div>
                <span className="uppercase text-ink-muted block">Recipient</span>
                <strong className="text-ink">{result.recipient}</strong>
              </div>
              <div>
                <span className="uppercase text-ink-muted block">Program</span>
                <strong className="text-ink">{result.program}</strong>
              </div>
              <div>
                <span className="uppercase text-ink-muted block">Issued On</span>
                <strong className="text-ink">{result.issuedOn}</strong>
              </div>
            </div>
          </div>
        ) : result && !result.found ? (
          <div className="p-6 rounded-lg bg-primary-50 border border-primary-200 flex items-start gap-3 text-sm text-primary-800">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <strong>No matching record found for “{result.id}”.</strong> Please verify the certificate ID or write to{' '}
              <a href="mailto:info@insocia.in" className="underline">info@insocia.in</a>.
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-lg bg-[#F7F6F3] border border-neutral-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-primary-500" />
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink">
                Instant Credential Check
              </div>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                Verified records display the recipient’s full name, fellowship or NPower training program, and official issue date directly from InSocia’s registry.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
