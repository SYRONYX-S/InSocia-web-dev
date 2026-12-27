'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ScrollReveal } from '@/components/common/MotionPrimitives';
import { Mail, MapPin, Calendar, CheckCircle2, Clock, Send, ArrowUpRight } from 'lucide-react';

const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || '';

const inquiryTopics = [
  'Impact Evaluation / Baseline',
  'DPR & Proposal Design',
  'NPower NGO Capacity',
  'GIS & Data Operations',
  'M&E Tech Dashboard',
  'MoU / Research Partnership',
];

const timeSlots = ['10:30 AM IST', '12:00 PM IST', '03:00 PM IST', '04:30 PM IST'];

function ContactInteractivePanel() {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState('inquiry');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [subject, setSubject] = useState(inquiryTopics[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const [callDate, setCallDate] = useState('');
  const [callSlot, setCallSlot] = useState(timeSlots[0]);
  const [callEmail, setCallEmail] = useState('');
  const [callBooked, setCallBooked] = useState(false);

  useEffect(() => {
    const scopeParam = searchParams.get('scope');
    if (scopeParam) {
      setMessage(scopeParam);
      setMode('inquiry');
    }
  }, [searchParams]);

  return (
    <div className="lg:col-span-7">
      {/* Mode Switcher */}
      <div className="flex items-center gap-6 border-b border-neutral-200 mb-8">
        <button
          type="button"
          onClick={() => setMode('inquiry')}
          className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors ${
            mode === 'inquiry'
              ? 'border-primary-500 text-ink'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          Project &amp; Advisory Inquiry
        </button>
        <button
          type="button"
          onClick={() => setMode('call')}
          id="book-call"
          className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors inline-flex items-center gap-2 ${
            mode === 'call'
              ? 'border-primary-500 text-ink'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <Calendar className="w-4 h-4 text-primary-500" />
          <span>Book a Discovery Call</span>
        </button>
      </div>

      {mode === 'inquiry' ? (
        sent ? (
          <div className="py-16 px-8 rounded-lg bg-[#F7F6F3] border border-neutral-200 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-primary-600 mx-auto" />
            <h3 className="font-heading text-2xl font-bold text-ink">Inquiry Received</h3>
            <p className="text-sm text-ink-soft max-w-md mx-auto">
              Thank you, <strong>{name}</strong>. Our advisory desk will respond to <strong>{email}</strong> regarding {subject}.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-8"
          >
            {/* Interactive Pill Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-ink-muted mb-3">
                01 / What are you looking to collaborate on?
              </label>
              <div className="flex flex-wrap gap-2">
                {inquiryTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSubject(topic)}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors ${
                      subject === topic
                        ? 'bg-ink text-white border-ink'
                        : 'bg-[#F7F6F3] text-ink-soft border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Underline Architectural Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-ink-muted mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border-0 border-b-2 border-neutral-300 bg-transparent px-0 py-2.5 text-sm text-ink focus:border-primary-500 focus:ring-0"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-ink-muted mb-2">
                  Organisation / Institution
                </label>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="NGO, CSR, University, or Agency"
                  className="w-full border-0 border-b-2 border-neutral-300 bg-transparent px-0 py-2.5 text-sm text-ink focus:border-primary-500 focus:ring-0"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-ink-muted mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organisation.org"
                className="w-full border-0 border-b-2 border-neutral-300 bg-transparent px-0 py-2.5 text-sm text-ink focus:border-primary-500 focus:ring-0"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-ink-muted mb-2">
                Scope, Geography &amp; Timeline *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your study geography, objectives, or paste your 3D Studio Scope Brief..."
                className="w-full border-0 border-b-2 border-neutral-300 bg-transparent px-0 py-2.5 text-sm text-ink focus:border-primary-500 focus:ring-0"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Submit Inquiry</span>
            </button>
          </form>
        )
      ) : (
        <div className="p-7 rounded-lg bg-[#171717] text-white space-y-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-primary-400">
              20-Minute Consultation
            </div>
            <h3 className="font-heading text-2xl font-bold text-white mt-1">
              Schedule a Discovery Call
            </h3>
          </div>

          {CALENDLY_URL ? (
            <div className="rounded-md overflow-hidden bg-white">
              <iframe
                src={CALENDLY_URL}
                title="Schedule a Discovery Call with InSocia"
                className="w-full h-[460px] border-0"
              />
            </div>
          ) : callBooked ? (
            <div className="p-5 rounded-md bg-neutral-800 border border-neutral-700 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-primary-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Call Slot Requested</span>
              </div>
              <p className="text-neutral-300 text-xs leading-relaxed">
                We’ve noted your request for <strong>{callDate}</strong> at <strong>{callSlot}</strong>. A calendar invite will be sent to {callEmail}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCallBooked(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={callDate}
                    onChange={(e) => setCallDate(e.target.value)}
                    className="w-full rounded-md border border-neutral-700 bg-neutral-800 text-sm text-white px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={callEmail}
                    onChange={(e) => setCallEmail(e.target.value)}
                    placeholder="you@organisation.org"
                    className="w-full rounded-md border border-neutral-700 bg-neutral-800 text-sm text-white px-3.5 py-2.5 placeholder:text-neutral-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                  Preferred Time Slot (IST)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setCallSlot(slot)}
                      className={`py-2.5 px-2.5 rounded text-xs font-medium border flex items-center justify-center gap-1.5 transition-colors ${
                        callSlot === slot
                          ? 'bg-primary-500 border-primary-500 text-white'
                          : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      <span>{slot}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-md bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors"
              >
                Confirm Call Slot
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Distinct Contact Hero with Direct Desk Strip */}
      <section className="bg-[#FAF9F7] border-b border-neutral-200 -mt-24 pt-32 sm:pt-36 pb-12 sm:pb-16">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <ScrollReveal className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-600">
              Contact InSocia
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
              Start a Conversation
            </h1>
            <p className="text-base sm:text-lg text-ink-soft max-w-2xl leading-relaxed">
              Reach out for impact evaluations, DPR development, NGO capacity building (NPower), or institutional partnerships.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-neutral-300/80 pt-6 lg:pt-0 lg:pl-8 text-sm">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1">
                Direct Email
              </div>
              <a href="mailto:info@insocia.in" className="font-heading font-semibold text-ink hover:text-primary-600 transition-colors">
                info@insocia.in
              </a>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-1">
                Advisory Desk
              </div>
              <a href="#book-call" className="inline-flex items-center gap-1.5 font-heading font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                <span>Book a Discovery Call</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left 5 Cols: Sticky Offices & Direct Desk */}
          <ScrollReveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="border-t-2 border-ink pt-5 space-y-5">
              <h2 className="font-heading text-2xl font-bold text-ink">Offices &amp; Direct Desk</h2>
              <div className="space-y-4 text-sm text-ink-soft">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary-600 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-ink">Bangalore Office</div>
                    <div>Bangalore, Karnataka, India</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary-600 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-ink">Kozhikode Office</div>
                    <div>Kozhikode, Kerala, India</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-6 space-y-3 text-sm">
              <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
                Direct Email Channels
              </div>
              <div className="flex items-center gap-3 text-ink-soft">
                <Mail className="w-4 h-4 text-primary-600 shrink-0" />
                <a href="mailto:info@insocia.in" className="hover:text-primary-600 font-medium">
                  info@insocia.in
                </a>
              </div>
              <div className="flex items-center gap-3 text-ink-soft">
                <Mail className="w-4 h-4 text-primary-600 shrink-0" />
                <a href="mailto:partnerships@insocia.in" className="hover:text-primary-600 font-medium">
                  partnerships@insocia.in
                </a>
              </div>
            </div>
          </ScrollReveal>

          <Suspense fallback={<div className="lg:col-span-7 py-12 text-sm text-ink-muted">Loading form…</div>}>
            <ContactInteractivePanel />
          </Suspense>
        </div>
      </section>
    </>
  );
}
