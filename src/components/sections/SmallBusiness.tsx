import { useState } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircle,
  ShieldCheck,
  Clock,
  Sparkles,
  XCircle,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { BD_WA_NUMBER, BD_PHONE_DISPLAY } from '../../lib/lead';
import type { Currency } from '../../types';

interface SmallBusinessProps {
  currency?: Currency;
  onContact?: (inquiryContext?: string) => void;
}

const drawbacks = [
  {
    issue: 'মেসেঞ্জারে কাস্টমার হারিয়ে যাওয়া',
    desc: 'মেসেঞ্জারে কাস্টমার দাম জানতে চেয়ে রিপ্লাই পেতে দেরি হলে অন্য কোনো পেইজ থেকে কেনাকাটা সেরে ফেলে।',
  },
  {
    issue: 'খাতা বা এক্সেলে ভুল অর্ডারের লোকসান',
    desc: 'হাতে লিখে নাম ও ঠিকানা তুলতে গিয়ে ভুল পার্সেল চলে যায়, যার কারণে বাড়তি রিটার্ন চার্জ গুণতে হয়।',
  },
  {
    issue: 'ফেক অর্ডার এবং কুরিয়ার রিটার্নের ক্ষতি',
    desc: 'অগ্রিম ডেলিভারি চার্জ নেওয়ার অটোমেটিক ব্যবস্থা না থাকায় অনেকে পার্সেল রিসিভ করে না, ফলে কুরিয়ার চার্জ আপনার পকেট থেকে যায়।',
  },
  {
    issue: 'পেইজ রেস্ট্রিকশন কিংবা অ্যাকাউন্ট ব্যানের ভয়',
    desc: 'ফেসবুকের হঠাৎ পলিসি পরিবর্তন বা পেইজে কোনো সমস্যা দেখা দিলে পুরো ব্যবসাই রাতারাতি বন্ধ হয়ে যাওয়ার ঝুঁকি থাকে।',
  },
];

const websiteAdvantages = [
  {
    benefit: '১ ক্লিকে সহজ কাস্টমার অর্ডার',
    desc: 'ক্রেতা সরাসরি ওয়েবসাইটে এসে পছন্দের প্রোডাক্ট সিলেক্ট করে নাম, ঠিকানা ও ফোন নম্বর দিয়ে ১ মিনিটে অর্ডার সম্পন্ন করতে পারবে।',
  },
  {
    benefit: 'বিকাশ, নগদ এবং ক্যাশ অন ডেলিভারি',
    desc: 'বিকাশ অথবা নগদে পুরো পেমেন্ট কিংবা শুধু ডেলিভারি চার্জ অগ্রিম নিয়ে অর্ডার কনফার্ম করার নিরাপদ ব্যবস্থা।',
  },
  {
    benefit: '১ ক্লিকে কুরিয়ার পার্সেল বুকিং',
    desc: 'ওয়েবসাইট থেকেই সরাসরি Steadfast এবং Pathao কুরিয়ারে পার্সেল বুকিং হবে এবং কাস্টমার এসএমএসে ট্র্যাকিং লিংক পেয়ে যাবে।',
  },
  {
    benefit: '২৪ ঘণ্টা স্বয়ংক্রিয় অর্ডার গ্রহণ',
    desc: 'রাত ৩টা বাজেও যদি কাস্টমার সাইটে আসে, ওয়েবসাইট নিজে থেকেই অর্ডার গ্রহণ করে স্টক স্বয়ংক্রিয়ভাবে আপডেট রাখবে।',
  },
];

const includedFeatures = [
  'মোবাইল ফ্রেন্ডলি সুপারফাস্ট ওয়েবসাইট (১ সেকেন্ডে লোড হয়)',
  'বিকাশ, নগদ এবং ক্যাশ অন ডেলিভারি (COD) পেমেন্ট সেটআপ',
  'সহজ ও শক্তিশালী অ্যাডমিন ড্যাশবোর্ড (মোবাইল বা কম্পিউটার থেকে প্রোডাক্ট ও অর্ডার নিয়ন্ত্রণ)',
  'অটো কুরিয়ার এপিআই বুকিং (Steadfast এবং Pathao ইন্টিগ্রেশন)',
  'কাস্টমারের ফোনে অটো SMS এবং WhatsApp ট্র্যাকিং লিংক অ্যালার্ট',
  'ফেসবুক পিক্সেল ও কনভার্সন এপিআই (Meta CAPI) সম্পূর্ণ সেটআপ',
  'আনলিমিটেড প্রোডাক্ট ও ক্যাটাগরি সাজানোর সহজ ব্যবস্থা',
  '৬০ দিন সম্পূর্ণ ফ্রি ডেডিকেটেড টেকনিক্যাল সাপোর্ট এবং গাইডেন্স',
];

export default function SmallBusiness({ currency = 'USD', onContact }: SmallBusinessProps) {
  const [activeTab, setActiveTab] = useState<'comparison' | 'features'>('comparison');

  // ONLY show this section when BDT is active or targeted for Bangladesh businesses
  if (currency !== 'BDT') {
    return null;
  }

  const handleClaim = () => {
    const note =
      'হ্যালো বিল্লাল ভাই, আমি ফেসবুক পেইজের জন্য ৫,০০০ টাকা থেকে শুরু হওয়া ওয়েবসাইট ডেভেলপমেন্ট এবং ১ বছরের ডোমেইন ও হোস্টিংয়ের অফারটি বুক করতে চাই।';
    if (onContact) {
      onContact(note);
    } else {
      const el = document.querySelector('#contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const textarea = document.querySelector<HTMLTextAreaElement>('#contact textarea');
          if (textarea) {
            textarea.value = note;
          }
        }, 150);
      }
    }
  };

  const waUrl = `https://wa.me/${BD_WA_NUMBER}?text=${encodeURIComponent(
    'হ্যালো বিল্লাল ভাই, আমি ফেসবুক পেইজের জন্য ৫,০০০ টাকার ওয়েবসাইট ডেভেলপমেন্ট এবং ১ বছরের ডোমেইন ও হোস্টিংয়ের অফারটি নিয়ে কথা বলতে চাই।'
  )}`;

  return (
    <section
      id="offer"
      className="surface-paper relative w-full max-w-full overflow-hidden border-y border-line-2 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Top Eyebrow Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-verm" />
            <span className="t-mono text-xs font-bold tracking-widest text-verm uppercase">
              (08) · BANGLADESH F-COMMERCE TRANSFORMATION SPECIAL
            </span>
          </div>
          <span className="t-bangla-display border border-ink bg-lime px-3 py-1 text-xs font-bold text-ink">
            সীমিত সময়ের বিশেষ অফার · এই মাসে মাত্র ৫টি স্লট
          </span>
        </div>

        <div className="mb-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: The Problem & Pitch */}
          <div className="lg:col-span-7">
            <div className="t-bangla-display mb-3 text-xs font-semibold tracking-normal text-mut">
              ফেসবুক পেইজ নির্ভর ব্যবসা আর নয় · ডিজিটাল রূপান্তর
            </div>

            <h2 className="t-bangla-display mb-6 text-3xl leading-tight font-bold text-ink sm:text-4xl lg:text-5xl xl:text-6xl">
              মেসেঞ্জারে ইনবক্সের ঝামেলা বাদ দিয়ে,
              <br />
              <span className="text-verm">নিজের ব্র্যান্ডের ই-কমার্স ওয়েবসাইটে</span>
              <br />
              <span className="mt-2 inline-block -rotate-1 bg-lime px-3 text-ink">
                অর্ডার বাড়ান।
              </span>
            </h2>

            <p className="t-bangla-body mb-8 max-w-2xl text-base leading-relaxed text-mut sm:text-lg">
              সারাদিন মেসেঞ্জারে <strong className="text-ink">"Price in Inbox"</strong> বলতে বলতে
              কাস্টমার হারানো বন্ধ করুন। খাতা-কলমে অর্ডার লিখে ভুল ডেলিভারি করা কিংবা ফেসবুক পেইজ
              রেস্ট্রিকশনের ভয় এড়িয়ে এবার আপনার ব্র্যান্ডের জন্য লাইভ করুন একটি ফুল অটোমেটিক
              ই-কমার্স ওয়েবসাইট।
              <strong className="text-ink">
                {' '}
                ওয়েবসাইট তৈরি শুরু মাত্র ৫,০০০ টাকা থেকে। এর সাথে ১ বছরের ডোমেইন ও ক্লাউড হোস্টিং
                চার্জ মাত্র ৩,০০০ টাকা, যা ক্লায়েন্ট সরাসরি প্রোভাইডার খরচে বহন করবেন। এছাড়া পুরো ২
                মাস (৬০ দিন) যেকোনো টেকনিক্যাল সাহায্যে পাবেন সম্পূর্ণ ফ্রি সাপোর্ট!
              </strong>
            </p>

            {/* View Switcher Tabs */}
            <div className="mb-8 inline-flex border-2 border-ink bg-card">
              <button
                onClick={() => setActiveTab('comparison')}
                className={`t-bangla-display px-5 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  activeTab === 'comparison' ? 'bg-ink text-paper' : 'text-mut hover:text-ink'
                }`}
              >
                ফেসবুক পেইজ বনাম ওয়েবসাইট
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`t-bangla-display px-5 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  activeTab === 'features' ? 'bg-ink text-paper' : 'text-mut hover:text-ink'
                }`}
              >
                প্যাকেজে যা যা পাচ্ছেন (Features)
              </button>
            </div>

            {/* TAB 1: Comparison Matrix */}
            {activeTab === 'comparison' && (
              <div className="mb-8 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Drawbacks of Facebook Page */}
                  <div className="hard-shadow-sm border-2 border-ink bg-card p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-2 border-b border-line pb-2 text-xs font-bold text-verm uppercase">
                      <XCircle className="h-4 w-4 shrink-0 text-verm" />
                      <span className="t-bangla-display">ফেসবুক পেইজে অর্ডার নেওয়ার ঝামেলা</span>
                    </div>
                    <ul className="space-y-4">
                      {drawbacks.map((d) => (
                        <li key={d.issue} className="text-xs sm:text-[13px]">
                          <strong className="t-bangla-display mb-1 block text-sm font-bold text-ink sm:text-base">
                            ✕ {d.issue}
                          </strong>
                          <span className="t-bangla-body block leading-relaxed text-mut">
                            {d.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Advantages of Own Website */}
                  <div className="hard-shadow-sm border-2 border-ink bg-card p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-2 border-b border-line pb-2 text-xs font-bold text-emerald-700 uppercase">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span className="t-bangla-display">লাইভ ওয়েবসাইটের সুপার পাওয়ার</span>
                    </div>
                    <ul className="space-y-4">
                      {websiteAdvantages.map((a) => (
                        <li key={a.benefit} className="text-xs sm:text-[13px]">
                          <strong className="t-bangla-display mb-1 block text-sm font-bold text-emerald-800 sm:text-base">
                            ✓ {a.benefit}
                          </strong>
                          <span className="t-bangla-body block leading-relaxed text-mut">
                            {a.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Included Features Checklist */}
            {activeTab === 'features' && (
              <div className="hard-shadow-sm mb-8 border-2 border-ink bg-card p-6">
                <div className="t-bangla-display mb-3 text-xs font-bold text-verm">
                  সবকিছু এক প্যাকেজে সাজানো
                </div>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {includedFeatures.map((f) => (
                    <div
                      key={f}
                      className="flex items-start gap-2.5 text-xs text-ink sm:text-[13px]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-ink bg-ink text-lime">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="t-bangla-body leading-relaxed font-medium">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleClaim}
                className="group hard-shadow-sm flex items-center gap-3 bg-verm py-3 pr-2 pl-7 text-sm font-bold tracking-wide text-paper transition-colors hover:bg-ink"
              >
                <span className="t-bangla-display font-bold">অফারটি বুক করুন</span>
                <span className="flex h-9 w-9 items-center justify-center bg-paper text-ink transition-transform group-hover:rotate-45">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 border-2 border-ink bg-card px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span className="t-bangla-display font-bold">
                  হোয়াটসঅ্যাপে কথা বলুন ({BD_PHONE_DISPLAY})
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Limited Time Ticket Box */}
          <div className="lg:col-span-5">
            <div className="hard-shadow-verm relative border-2 border-ink bg-ink p-6 text-paper sm:p-8 lg:p-9">
              {/* perforation styling */}
              <div className="absolute top-1/2 left-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper-2" />
              <div className="absolute top-1/2 right-0 h-6 w-6 translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper-2" />

              <div className="mb-4 flex items-center justify-between">
                <span className="t-mono text-[11px] font-bold tracking-wider text-lime uppercase">
                  LIMITED TIME LAUNCH TICKET
                </span>
                <span className="t-mono text-[11px] text-paper/50">NO. 002 / 05</span>
              </div>

              {/* Price Banner */}
              <div className="mb-4">
                <div className="t-bangla-display mb-1 text-xs font-semibold text-paper/70">
                  ওয়েবসাইট ডেভেলপমেন্ট ফি
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="t-bangla-display text-3xl font-extrabold tracking-tight text-lime sm:text-4xl lg:text-5xl xl:text-6xl">
                    Starts with ৳5,000
                  </span>
                  <span className="t-mono text-lg text-paper/60 line-through">৳25,000</span>
                </div>
                <div className="t-bangla-body mt-2 text-xs leading-relaxed text-paper/75 sm:text-[13px]">
                  কাজের শুরুতে ৫০% অগ্রিম (৳২,৫০০) এবং ওয়েবসাইট পুরোপুরি লাইভ হওয়ার পর সন্তুষ্ট হয়ে
                  বাকি ৫০% পরিশোধ করবেন।
                </div>
              </div>

              {/* Domain & Hosting Notice Card */}
              <div className="mb-5 border-2 border-line/30 bg-paper/10 p-4">
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  <div className="t-bangla-body text-xs leading-relaxed text-paper/90 sm:text-[13px]">
                    <strong className="font-bold text-lime">ডোমেইন ও হোস্টিং চার্জ: </strong>১ বছরের
                    জন্য .com ডোমেইন এবং সুপারফাস্ট ক্লাউড হোস্টিংয়ের খরচ মাত্র{' '}
                    <strong>৩,০০০ টাকা</strong>, যা ক্লায়েন্ট সরাসরি বহন করবেন।
                  </div>
                </div>
              </div>

              {/* 60-Day Free Support Spotlight Box */}
              <div className="relative mb-6 overflow-hidden border-2 border-lime/40 bg-paper/10 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-base font-bold text-ink">
                    60
                  </div>
                  <div>
                    <div className="t-bangla-display text-sm font-bold text-lime sm:text-base">
                      ৬০ দিন সম্পূর্ণ ফ্রি ডেডিকেটেড সাপোর্ট
                    </div>
                    <p className="t-bangla-body mt-0.5 text-xs leading-relaxed text-paper/80 sm:text-[13px]">
                      ওয়েবসাইট হ্যান্ডওভার করার পর টানা ৬০ দিন প্রোডাক্ট আপলোড, ব্যানার পরিবর্তন বা
                      যেকোনো টেকনিক্যাল সমস্যা সমাধানে আমরা পাশে থাকব। এর জন্য কোনো বাড়তি ফি লাগবে
                      না।
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Commitments list */}
              <div className="mb-6 space-y-3 border-t border-dashed border-paper/25 pt-5">
                {[
                  ['ওয়েবসাইট ডেভেলপমেন্ট', 'শুরু মাত্র ৳৫,০০০ (৫০% শুরুতে এবং বাকি ৫০% কাজ শেষে)'],
                  [
                    'ডোমেইন ও ক্লাউড হোস্টিং',
                    '১ বছরের জন্য ৩,০০০ টাকা (ক্লায়েন্ট সরাসরি বহন করবেন)',
                  ],
                  [
                    'অ্যাডমিন ড্যাশবোর্ড',
                    'মোবাইল এবং কম্পিউটার থেকে প্রোডাক্ট, স্টক ও অর্ডার নিয়ন্ত্রণ',
                  ],
                  ['পেমেন্ট অপশন', 'বিকাশ, নগদ এবং ক্যাশ অন ডেলিভারি (COD)'],
                  ['কুরিয়ার সিস্টেম', 'Steadfast এবং Pathao অটোমেটিক পার্সেল বুকিং'],
                  [
                    'ফ্রি টেকনিক্যাল সাপোর্ট',
                    '৬০ দিন যেকোনো প্রয়োজনে সম্পূর্ণ ফ্রি টেকনিক্যাল সাপোর্ট',
                  ],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between gap-2 text-xs sm:text-[13px]"
                  >
                    <span className="t-bangla-body shrink-0 text-paper/70">{k}</span>
                    <span className="t-bangla-body text-right font-semibold text-paper">{v}</span>
                  </div>
                ))}
              </div>

              {/* Ticket Footnote */}
              <div className="flex flex-col gap-2 border-t border-paper/15 pt-4">
                <button
                  onClick={handleClaim}
                  className="flex w-full items-center justify-center gap-2 bg-lime py-3 text-xs font-bold tracking-wider text-ink uppercase transition-colors hover:bg-verm hover:text-paper"
                >
                  <span className="t-bangla-display font-bold">এখনই অফারটি বুক করুন</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="t-mono mt-1 text-center text-[10px] tracking-widest text-paper/60">
                  OFFER VALID FOR FIRST 5 BUSINESSES THIS MONTH
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Micro Trust Bar */}
        <div className="hard-shadow-sm grid gap-px border-2 border-ink bg-line sm:grid-cols-3">
          <div className="flex items-center gap-3.5 bg-card p-4 sm:p-5">
            <ShieldCheck className="h-6 w-6 shrink-0 text-verm" />
            <div>
              <strong className="t-bangla-display block text-sm font-bold text-ink sm:text-base">
                সহজ অ্যাডমিন ড্যাশবোর্ড
              </strong>
              <span className="t-bangla-body text-xs leading-snug text-mut sm:text-[13px]">
                নিজের মোবাইল অথবা কম্পিউটার থেকেই সব প্রোডাক্ট ও স্টক সহজে পরিচালনা করুন।
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3.5 bg-card p-4 sm:p-5">
            <Clock className="h-6 w-6 shrink-0 text-verm" />
            <div>
              <strong className="t-bangla-display block text-sm font-bold text-ink sm:text-base">
                ৫ থেকে ৭ দিনে লাইভ ওয়েবসাইট
              </strong>
              <span className="t-bangla-body text-xs leading-snug text-mut sm:text-[13px]">
                নির্ধারিত সময়ের মধ্যেই স্ট্যাজিং লিংক ও সম্পূর্ণ তৈরি অনলাইন শপ পেয়ে যাবেন।
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3.5 bg-card p-4 sm:p-5">
            <Sparkles className="h-6 w-6 shrink-0 text-verm" />
            <div>
              <strong className="t-bangla-display block text-sm font-bold text-ink sm:text-base">
                ৬০ দিন সম্পূর্ণ ফ্রি সাপোর্ট
              </strong>
              <span className="t-bangla-body text-xs leading-snug text-mut sm:text-[13px]">
                অনলাইন ব্যবসা শুরুর প্রথম দুই মাস যেকোনো টেকনিক্যাল সহায়তায় পাশে থাকব।
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
