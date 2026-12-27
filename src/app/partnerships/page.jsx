'use client';

import React, { useState } from 'react';
import { partnerCategories, partnerLogos } from '@/data/partnersData';
import { mous } from '@/data/siteContent';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function PartnershipsPage() {
  const [roleType, setRoleType] = useState('NGO / Civil Society');
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState('Education & Skills Development');
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* Distinct Partnerships Hero with Dual-Track Callout */}
      <section className="bg-[#FAF9F7] border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-14 sm:pb-16">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <ScrollReveal className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Partnerships &amp; Impact Pool
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
              Co-Creating Impact Across Institutions, NGOs &amp; Academia
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-2xl leading-relaxed">
              We collaborate with governments, multilateral agencies, universities, CSR foundations, and grassroots practitioners—and offer an open Impact Pool for sector co-connection.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-4 border-l-2 border-primary-500 pl-5 space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-primary-600">
              Open Ecosystem
            </div>
            <p className="text-sm text-ink leading-relaxed">
              Join our curated Impact Pool to connect for joint research proposals, CSR implementation, and academic MoUs.
            </p>
            <a
              href="#impact-pool"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-600 hover:text-primary-700 transition-colors pt-1"
            >
              <span>Enlist in Impact Pool</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* 01 / Partner Ecosystem — Spacious Architectural Directory */}
      <section className="bg-white border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24 space-y-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                01 / Collaboration Ecosystem
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink">
                Who We Partner With
              </h2>
            </div>
            <p className="text-sm text-ink-soft max-w-md leading-relaxed">
              Structured engagements tailored to statutory mandates, grassroots delivery realities, and academic rigor.
            </p>
          </ScrollReveal>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {partnerCategories.map((cat, idx) => (
              <ScrollReveal
                key={cat.title}
                delay={idx * 0.04}
                className="py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start group"
              >
                <div className="lg:col-span-5 flex items-baseline gap-4">
                  <span className="font-heading tabular-nums text-sm font-bold text-primary-600 shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-ink group-hover:text-primary-600 transition-colors">
                    {cat.title}
                  </h3>
                </div>

                <p className="lg:col-span-4 text-sm sm:text-base text-ink-soft leading-relaxed">
                  {cat.description}
                </p>

                <div className="lg:col-span-3 text-xs sm:text-sm text-ink-muted leading-relaxed">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink mb-1">
                    Key Collaborations
                  </span>
                  {cat.examples.join(' · ')}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / Institutional MoUs & Partner Network */}
      <section className="bg-[#FAF9F7] border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24 space-y-16">
          <div className="space-y-10">
            <ScrollReveal className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
                02 / Formal Agreements &amp; Network
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink">
                Memorandums of Understanding (MoUs)
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-2">
              {mous.map((mou, idx) => (
                <ScrollReveal
                  key={mou.name}
                  delay={idx * 0.05}
                  className="border-t-2 border-ink pt-6 space-y-2.5"
                >
                  <span className="block font-heading tabular-nums text-xs font-bold tracking-widest text-primary-600">
                    MOU 0{idx + 1}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-ink leading-snug">
                    {mou.name}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed">
                    {mou.scope}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal className="pt-10 border-t border-neutral-200 space-y-6">
            <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Selected Partner &amp; Client Institutions
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-6 items-center">
              {partnerLogos.map((partner) => (
                <div
                  key={partner.name}
                  className="h-14 overflow-hidden flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity"
                  title={partner.name}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-10 w-auto max-w-[120px] object-contain"
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 03 / Impact Pool Enlistment — Clean Architectural Split */}
      <section id="impact-pool" className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              03 / InSocia Impact Pool
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Enlist Your Organisation or Practice
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              Built on our practitioner-led research model, the Impact Pool connects NGOs, universities, and independent researchers across India for sector-specific collaborations, MoUs, and field assignments.
            </p>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200 text-sm text-ink-soft">
              <li className="py-3 flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                <span>NGOs can co-connect with peer teams in matching sectors</span>
              </li>
              <li className="py-3 flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                <span>Universities gain access to collaborative field research networks</span>
              </li>
              <li className="py-3 flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                <span>Multilingual researchers can enlist for upcoming studies</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-neutral-200 lg:pl-12">
            {submitted ? (
              <div className="py-12 px-6 rounded-2xl bg-[#FAF9F7] border border-neutral-200 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-primary-600 mx-auto" />
                <h3 className="font-heading text-2xl font-bold text-ink">Enlistment Received</h3>
                <p className="text-sm text-ink-soft max-w-md mx-auto">
                  Thank you, <strong>{orgName}</strong> ({roleType}). Our partnerships desk at{' '}
                  <span>partnerships@insocia.in</span> will review your profile for the {sector} network.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-8"
              >
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-3">
                    Entity Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'NGO / Civil Society',
                      'University / Academic Institution',
                      'Independent Practitioner / Researcher',
                      'CSR / Foundation',
                    ].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setRoleType(type)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                          roleType === type
                            ? 'bg-ink text-white border-ink'
                            : 'bg-[#FAF9F7] text-ink-soft border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-3">
                    Primary Sector
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Education & Skills Development',
                      'Sustainable Livelihoods',
                      'Gender Equality & Inclusion',
                      'Environmental Sustainability & ESG',
                      'Rural Development & Agriculture',
                      'Health & Wellbeing',
                    ].map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setSector(sec)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                          sector === sec
                            ? 'bg-primary-500 text-white border-primary-500'
                            : 'bg-[#FAF9F7] text-ink-soft border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        {sec}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1.5">
                      Organisation / Practitioner Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g. Grama Vikas Trust"
                      className="w-full border-0 border-b border-neutral-300 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@organisation.org"
                      className="w-full border-0 border-b border-neutral-300 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1.5">
                    Languages, Geography &amp; Collaboration Focus
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share your working states, languages spoken, or MoU / research collaboration interest..."
                    className="w-full border-0 border-b border-neutral-300 bg-transparent px-0 py-2.5 text-sm text-ink placeholder:text-neutral-400 focus:border-primary-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  <span>Submit to Impact Pool</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
