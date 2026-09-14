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
} from 'lucide-react';
import { BD_WA_NUMBER, BD_PHONE_DISPLAY } from '../lib/lead';

interface SmallBusinessProps {
  currency?: 'USD' | 'BDT';
  onContact?: (inquiryContext?: string) => void;
}

const drawbacks = [
  {
    issue: 'ইনবক্স জটলা ও কাস্টমার ড্রপ',
    desc: 'মেসেঞ্জারে "দাম কত" আর "ইনবক্সে ছবি পাঠাচ্ছি" করতে করতে ৬০% ক্রেতা বিরক্ত হয়ে অর্ডার না করেই চলে যায়।',
  },
  {
    issue: 'ম্যানুয়াল অর্ডার ও ভুল ডেলিভারির যন্ত্রণা',
    desc: 'খাতা-কলমে বা এক্সেলে কাস্টমারের নাম, ফোন, ঠিকানা তুলতে গিয়ে ভুল ডেলিভারি ও পার্সেল রিটার্নের অতিরিক্ত ক্ষতি।',
  },
  {
    issue: 'ফেক অর্ডার ও রিটার্ন চার্জের ক্ষতি',
    desc: 'অগ্রিম ডেলিভারি চার্জ নেওয়ার অটোমেটিক সিস্টেম না থাকায় অসাধু ক্রেতারা পার্সেল রিসিভ না করে ফেরত পাঠায়।',
  },
  {
    issue: 'ফেসবুক পেইজ ও অ্যাড অ্যাকাউন্ট ব্যানের ঝুঁকি',
    desc: 'ফেসবুকের অ্যালগরিদম চেঞ্জ, পেইজ রেস্ট্রিকশন বা অ্যাড অ্যাকাউন্ট বন্ধ হলে পুরো ব্যবসাই রাতারাতি গায়েব।',
  },
];

const websiteAdvantages = [
  {
    benefit: '১-ক্লিকে অটোমেটিক কাস্টমার চেকআউট',
    desc: 'ক্রেতা সাইটে এসে সাইজ/কালার সিলেক্ট করে ১ মিনিটে অর্ডার প্লেস করবে। কোনো ইনবক্সের অপেক্ষা নেই।',
  },
  {
    benefit: 'বিকাশ, নগদ ও শর্তযুক্ত ক্যাশ অন ডেলিভারি',
    desc: 'বিকাশ ও নগদ দিয়ে সরাসরি পেমেন্ট অথবা অগ্রিম ডেলিভারি চার্জ নিয়ে কনফার্ম অর্ডারের ফুলপ্রুফ ব্যবস্থা।',
  },
  {
    benefit: 'কুরিয়ার অটোমেশন (Steadfast / Pathao / RedX)',
    desc: 'সাইট থেকেই ১-ক্লিকে কুরিয়ারে পার্সেল এন্ট্রি, চালান প্রিন্ট এবং কাস্টমারের ফোনে ট্র্যাকিং লিংক সেন্ড।',
  },
  {
    benefit: '২৪/৭ অটো সেলস মেশিন (আপনি ঘুমালেও বিক্রি)',
    desc: 'রাত ৩টাতেও যদি কাস্টমার ভিজিট করে, ওয়েবসাইট স্বয়ংক্রিয়ভাবে অর্ডার প্রসেস করবে এবং স্টক ম্যানেজ রাখবে।',
  },
];

const includedFeatures = [
  'মোবাইল-ফার্স্ট সুপারফাস্ট ওয়েবসাইট (০.৮ সেকেন্ডে লোড হয়)',
  'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারি (COD) পেমেন্ট সেটআপ',
  'আনলিমিটেড প্রোডাক্ট ও ক্যাটাগরি আপলোডের সহজ অ্যাডমিন প্যানেল',
  'কুরিয়ার এপিআই ইন্টিগ্রেশন (Steadfast / Pathao / RedX)',
  'কাস্টমারের ফোনে অটো SMS ও WhatsApp অর্ডার ট্র্যাকিং অ্যালার্ট',
  'ফেসবুক পিক্সেল ও কনভার্সন এপিআই (Meta CAPI) সেটআপ',
  '১০০% ফুল সোর্স কোড ও ওয়েবসাইট ওনারশিপ (কোনো মাসিক প্ল্যাটফর্ম ফি নেই)',
  '৬০ দিন সম্পূর্ণ ফ্রি ডেডিকেটেড টেকনিক্যাল সাপোর্ট ও গাইডেন্স',
];

export default function SmallBusiness({
  currency = 'USD',
  onContact,
}: SmallBusinessProps) {
  const [activeTab, setActiveTab] = useState<'comparison' | 'features'>('comparison');

  // ONLY show this section when BDT is active or targeted for Bangladesh businesses
  if (currency !== 'BDT') {
    return null;
  }

  const handleClaim = () => {
    const note =
      'হ্যালো বিল্লাল ভাই, আমি ফেসবুক পেইজের জন্য ৫,০০০ টাকা থেকে শুরু হওয়া ই-কমার্স ওয়েবসাইট ও ৬০ দিনের ফ্রি সাপোর্ট অফারটি বুক করতে চাই।';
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
    'হ্যালো বিল্লাল ভাই, আমি ফেসবুক পেইজের জন্য ৫,০০০ টাকার ই-কমার্স ওয়েবসাইট অফারটি নিয়ে কথা বলতে চাই।'
  )}`;

  return (
    <section id="offer" className="relative py-28 lg:py-36 overflow-hidden bg-paper-2 border-y-2 border-ink">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        {/* Top Eyebrow Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-ink">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-verm pulse-dot" />
            <span className="t-mono text-xs font-bold text-verm uppercase tracking-widest">
              (08) · BANGLADESH F-COMMERCE TRANSFORMATION SPECIAL
            </span>
          </div>
          <span className="t-mono text-xs bg-lime text-ink px-3 py-1 font-bold border border-ink">
            সীমিত সময়ের বিশেষ লঞ্চ অফার · মাত্র ৫টি স্লট
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14">
          {/* Left Column: The Problem & Pitch */}
          <div className="lg:col-span-7">
            <div className="t-label text-mut mb-3 uppercase">
              ফেসবুক পেইজ নির্ভর ব্যবসা আর নয় · ডিজিটাল রূপান্তর
            </div>
            
            <h2 className="t-bangla-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-ink mb-6">
              ইনবক্সের জটলা ছেড়ে,
              <br />
              <span className="text-verm">নিজস্ব ই-কমার্স ওয়েবসাইটে</span>
              <br />
              <span className="bg-lime px-3 inline-block -rotate-1 text-ink mt-1">
                ব্যবসা বড় করুন।
              </span>
            </h2>

            <p className="t-bangla-body text-base sm:text-lg text-mut leading-relaxed max-w-2xl mb-8">
              মেসেঞ্জারে সারাদিন <strong className="text-ink">"Price in Inbox"</strong> বলতে বলতে কাস্টমার হারানো বন্ধ করুন।
              খাতা-কলমে অর্ডার লিখে ডেলিভারি মিস হওয়া বা ফেসবুক পেইজ ব্যানের ঝুঁকি এড়িয়ে এবার আপনার ব্র্যান্ডের জন্য লাইভ করুন
              একটি ফুললি অটোমেটিক ই-কমার্স ওয়েবসাইট।
              <strong className="text-ink"> মাত্র ৫,০০০ টাকা থেকে শুরু এবং সঙ্গে পাচ্ছেন ৬০ দিন সম্পূর্ণ ফ্রি ডেডিকেটেড টেকনিক্যাল সাপোর্ট!</strong>
            </p>

            {/* View Switcher Tabs */}
            <div className="inline-flex border-2 border-ink bg-card mb-8">
              <button
                onClick={() => setActiveTab('comparison')}
                className={`t-bangla-display text-xs sm:text-sm px-5 py-2.5 transition-colors font-bold ${
                  activeTab === 'comparison' ? 'bg-ink text-paper' : 'text-mut hover:text-ink'
                }`}
              >
                ফেসবুক পেইজ বনাম ওয়েবসাইট
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`t-bangla-display text-xs sm:text-sm px-5 py-2.5 transition-colors font-bold ${
                  activeTab === 'features' ? 'bg-ink text-paper' : 'text-mut hover:text-ink'
                }`}
              >
                যা যা পাচ্ছেন (Features)
              </button>
            </div>

            {/* TAB 1: Comparison Matrix */}
            {activeTab === 'comparison' && (
              <div className="space-y-4 mb-8">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Drawbacks of Facebook Page */}
                  <div className="border-2 border-ink bg-card p-5 hard-shadow-sm">
                    <div className="flex items-center gap-2 text-verm font-bold text-xs uppercase mb-3 pb-2 border-b border-line">
                      <XCircle className="w-4 h-4 text-verm" />
                      <span>ফেসবুক পেইজে বিক্রির যন্ত্রণা</span>
                    </div>
                    <ul className="space-y-3">
                      {drawbacks.map((d) => (
                        <li key={d.issue} className="text-xs">
                          <strong className="t-bangla-display text-ink block text-sm font-semibold mb-0.5">
                            ✕ {d.issue}
                          </strong>
                          <span className="t-bangla-body text-mut leading-relaxed">
                            {d.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Advantages of Own Website */}
                  <div className="border-2 border-ink bg-card p-5 hard-shadow-sm">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase mb-3 pb-2 border-b border-line">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>লাইভ ওয়েবসাইটের সুপার পাওয়ার</span>
                    </div>
                    <ul className="space-y-3">
                      {websiteAdvantages.map((a) => (
                        <li key={a.benefit} className="text-xs">
                          <strong className="t-bangla-display text-ink block text-sm font-semibold mb-0.5">
                            ✓ {a.benefit}
                          </strong>
                          <span className="t-bangla-body text-mut leading-relaxed">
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
              <div className="border-2 border-ink bg-card p-6 hard-shadow-sm mb-8">
                <div className="t-label text-verm mb-3">সবকিছু এক প্যাকেজে সাজানো</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {includedFeatures.map((f) => (
                    <div key={f} className="flex items-start gap-2.5 text-xs text-ink">
                      <span className="w-5 h-5 bg-ink text-lime flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="t-bangla-body font-medium leading-tight">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleClaim}
                className="group flex items-center gap-3 bg-verm text-paper pl-7 pr-2 py-3 text-sm font-bold tracking-wide hover:bg-ink transition-colors hard-shadow-sm"
              >
                <span>অফারটি গ্রহণ করুন</span>
                <span className="w-9 h-9 bg-paper text-ink flex items-center justify-center group-hover:rotate-45 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 border-2 border-ink bg-card px-5 py-3 text-sm font-bold text-ink hover:bg-ink hover:text-paper transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                <span>হোয়াটসঅ্যাপে কথা বলুন ({BD_PHONE_DISPLAY})</span>
              </a>
            </div>
          </div>

          {/* Right Column: Limited Time Ticket Box */}
          <div className="lg:col-span-5">
            <div className="relative bg-ink text-paper border-2 border-ink p-6 sm:p-8 lg:p-10 hard-shadow-verm">
              {/* perforation styling */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-paper-2 border-2 border-ink" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-6 h-6 rounded-full bg-paper-2 border-2 border-ink" />

              <div className="flex items-center justify-between mb-4">
                <span className="t-mono text-[11px] text-lime font-bold tracking-wider uppercase">
                  LIMITED TIME LAUNCH TICKET
                </span>
                <span className="t-mono text-[11px] text-paper/50">NO. 002 / 05</span>
              </div>

              {/* Price Banner */}
              <div className="mb-2">
                <div className="t-mono text-xs text-paper/60 uppercase mb-1">
                  লোকাল বিজনেস স্পেশাল ইনভেস্টমেন্ট
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="t-bangla-display text-4xl sm:text-5xl lg:text-6xl text-lime font-extrabold tracking-tight">
                    Starts with ৳5,000
                  </span>
                  <span className="t-mono text-paper/40 line-through text-lg">
                    ৳25,000
                  </span>
                </div>
              </div>

              <div className="text-xs text-paper/70 t-bangla-body mb-6">
                ৫০% অগ্রিম (৳২,৫০০) দিয়ে কাজ শুরু · বাকি ৫০% সাইট লাইভ ও সন্তুষ্ট হওয়ার পর।
              </div>

              {/* 60-Day Free Support Spotlight Box */}
              <div className="bg-paper/10 border-2 border-lime/40 p-4 mb-6 relative overflow-hidden">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-lime text-ink flex items-center justify-center shrink-0 font-bold text-base">
                    60
                  </div>
                  <div>
                    <div className="t-bangla-display font-bold text-lime text-sm sm:text-base">
                      ৬০ দিন সম্পূর্ণ ফ্রি ডেডিকেটেড সাপোর্ট
                    </div>
                    <p className="t-bangla-body text-xs text-paper/80 leading-relaxed mt-0.5">
                      সাইট হ্যান্ডওভারের পর ৬০ দিন যেকোনো প্রোডাক্ট আপলোড, ব্যানার চেঞ্জ বা টেকনিক্যাল সমস্যার দায়িত্ব আমাদের। কোনো অতিরিক্ত চার্জ নেই!
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Commitments list */}
              <div className="border-t border-dashed border-paper/25 pt-5 space-y-3 mb-6">
                {[
                  ['ডেলিভারি টাইম', '৫–৭ কার্যদিবসে ফুল লাইভ'],
                  ['পেমেন্ট অপশন', 'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারি (COD)'],
                  ['কুরিয়ার এপিআই', 'Steadfast, Pathao ১-ক্লিকে রেডি'],
                  ['মালিকানা', '১০০% সোর্স কোড ও ওয়েবসাইট চিরদিনের জন্য আপনার'],
                  ['হিডেন চার্জ', 'কোনো মাসিক প্ল্যাটফর্ম বা পার্সেন্টেজ ফি নেই'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs sm:text-sm">
                    <span className="t-bangla-body text-paper/60">{k}</span>
                    <span className="t-bangla-body text-paper font-semibold text-right">{v}</span>
                  </div>
                ))}
              </div>

              {/* Ticket Footnote */}
              <div className="border-t border-paper/15 pt-4 flex flex-col gap-2">
                <button
                  onClick={handleClaim}
                  className="w-full py-3 bg-lime text-ink font-bold text-xs uppercase tracking-wider hover:bg-verm hover:text-paper transition-colors flex items-center justify-center gap-2"
                >
                  <span>এখনই কোটা বুক করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="t-mono text-[10px] text-paper/40 text-center tracking-widest mt-1">
                  OFFER VALID FOR FIRST 5 BUSINESSES THIS MONTH
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Micro Trust Bar */}
        <div className="grid sm:grid-cols-3 gap-px bg-line border-2 border-ink hard-shadow-sm">
          <div className="bg-card p-4 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-verm shrink-0" />
            <div className="text-xs">
              <strong className="t-bangla-display text-ink block text-sm">১০০% কোড সার্বভৌমত্ব</strong>
              <span className="t-bangla-body text-mut">কোনো সাবস্ক্রিপশন ট্র্যাপ নেই, ওয়েবসাইট আপনার।</span>
            </div>
          </div>
          <div className="bg-card p-4 flex items-center gap-3">
            <Clock className="w-5 h-5 text-verm shrink-0" />
            <div className="text-xs">
              <strong className="t-bangla-display text-ink block text-sm">৫-৭ দিনে সুপারফাস্ট ডেলিভারি</strong>
              <span className="t-bangla-body text-mut">সময়মতো স্ট্যাজিং লিংক হ্যান্ডওভার গ্যারান্টি।</span>
            </div>
          </div>
          <div className="bg-card p-4 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-verm shrink-0" />
            <div className="text-xs">
              <strong className="t-bangla-display text-ink block text-sm">৬০ দিন ফ্রি ফুল সাপোর্ট</strong>
              <span className="t-bangla-body text-mut">ব্যবসা শুরু করতে যাবতীয় টেকনিক্যাল সাহায্য ফ্রি।</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
