import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import type { LegalDoc } from '../../types';

import {
  WEB3FORMS_KEY,
  WA_NUMBER,
  EMAIL,
  API_ENDPOINT,
  SA_PHONE_NUMBER,
  SA_PHONE_RAW,
  BD_PHONE_DISPLAY,
  ALT_WA_NUMBER,
} from '../../lib/lead';

const methods = [
  {
    label: 'Phone · active line',
    value: SA_PHONE_NUMBER,
    href: `tel:+${SA_PHONE_RAW}`,
  },
  {
    label: 'WhatsApp · primary',
    value: BD_PHONE_DISPLAY,
    href: `https://wa.me/${WA_NUMBER}`,
  },
  {
    label: 'WhatsApp · alternative',
    value: SA_PHONE_NUMBER,
    href: `https://wa.me/${ALT_WA_NUMBER}`,
  },
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    label: 'Facebook',
    value: 'Rymthos Dev',
    href: 'https://www.facebook.com/share/1KpGGzTiwS/',
  },
];

export default function Contact({ onOpenLegal }: { onOpenLegal: (d: LegalDoc) => void }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [via, setVia] = useState<'inbox' | 'whatsapp'>('inbox');
  const [agree, setAgree] = useState(false);
  const [hp, setHp] = useState(''); // honeypot: humans never see or fill this
  const [form, setForm] = useState({
    name: '',
    email: '',
    type: 'Website',
    budget: '$200–$500',
    message: '',
  });

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const custom = e as CustomEvent<{ message?: string; type?: string }>;
      if (custom.detail) {
        setForm((prev) => ({
          ...prev,
          message: custom.detail.message || prev.message,
          type: custom.detail.type || prev.type,
        }));
      }
    };
    window.addEventListener('prefill-brief', onPrefill);
    return () => window.removeEventListener('prefill-brief', onPrefill);
  }, []);

  // WhatsApp reads like the client typing from their own phone — chatty, first person.
  const waBrief = () =>
    [
      `Hi Rymthos Dev,`,
      ``,
      `My name is ${form.name} (${form.email}).`,
      ``,
      `I'd like to build: ${form.type}`,
      `My budget range: ${form.budget}`,
      ``,
      `Here's my vision:`,
      form.message,
      ``,
      `Looking forward to hearing from you.`,
    ].join('\n');

  // Email is more formal — proper subject, signature, and contact details.
  const emailBrief = () => ({
    subject: `Project inquiry: ${form.type} — ${form.name}`,
    body: [
      `Hi Rymthos Dev,`,
      ``,
      `I'm ${form.name}, reaching out about a ${form.type.toLowerCase()} project.`,
      ``,
      `Budget range: ${form.budget}`,
      ``,
      `My vision:`,
      form.message,
      ``,
      `You can reach me at ${form.email}.`,
      ``,
      `Best,`,
      form.name,
    ].join('\n'),
  });

  const openWhatsApp = () =>
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waBrief())}`, '_blank');

  const openEmail = () => {
    const { subject, body } = emailBrief();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Bot filled the hidden field — silently "succeed" without sending anything.
    if (hp) {
      setVia('inbox');
      setStatus('sent');
      return;
    }
    setStatus('sending');

    // Every channel is tried independently; the lead is never lost.
    let delivered = false;

    // 1) Your backend pipeline (DB + AI + Telegram + client ack) when deployed.
    if (API_ENDPOINT) {
      try {
        const res = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, kind: 'project' }),
        });
        if (res.ok) delivered = true;
      } catch {
        /* offline host or backend down: keep going */
      }
    }

    // 2) Web3Forms inbox copy, regardless of backend state.
    if (WEB3FORMS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Project inquiry: ${form.type} (${form.name})`,
            from_name: form.name,
            email: form.email,
            project_type: form.type,
            budget: form.budget,
            message: form.message,
          }),
        });
        if (res.ok) delivered = true;
      } catch {
        /* same: keep going */
      }
    }

    if (delivered) {
      setVia('inbox');
    } else {
      // 3) Last resort, always available: the composed brief in WhatsApp.
      openWhatsApp();
      setVia('whatsapp');
    }
    setStatus('sent');
  };

  const fieldCls =
    'w-full bg-white border border-line-2 px-3.5 py-3 text-ink text-[0.9375rem] outline-none transition-colors placeholder:text-mut-2 focus:border-ink';
  const labelCls = 't-label mb-2 block text-ink';

  return (
    <section id="contact" className="border-t border-line bg-paper pt-16 lg:pt-24">
      <div className="shell">
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <span className="t-label text-red">01 / Contact</span>
          <span className="t-label hidden text-mut-2 sm:block">Tell me what you&apos;re building.</span>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* left: statement + direct channels */}
          <div className="lg:col-span-5">
            <h2 className="t-display text-[clamp(2.6rem,5.6vw,4.25rem)]">
              Let&apos;s <span className="text-red">talk.</span>
            </h2>
            <p className="t-body mt-6 max-w-[36ch] text-[0.9375rem]">
              Whether you have a fully scoped brief or just a rough idea, send the details below. I
              read every message myself and reply within one business day.
            </p>

            <div className="mt-10 border-t border-line pt-6">
              <p className="t-label text-mut-2">Direct</p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-2 block font-display text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-red"
              >
                {EMAIL}
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-2 pb-1 font-semibold text-ink transition-colors hover:text-red"
                style={{ borderBottom: '1.5px solid currentColor' }}
              >
                WhatsApp
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                  <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                </svg>
              </a>
            </div>

            <div className="mt-10 space-y-3 border-t border-line pt-6">
              {methods.slice(0, 3).map((m, i) => (
                <a
                  key={i}
                  href={m.href}
                  target={m.href.startsWith('http') ? '_blank' : undefined}
                  rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-baseline justify-between gap-4 border-b border-line pb-2"
                >
                  <span className="t-label text-mut-2">{m.label}</span>
                  <span className="text-[0.9375rem] text-ink transition-colors group-hover:text-red">
                    {m.value}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-red pl-4">
              <p className="t-label text-mut-2">What happens next</p>
              <p className="t-body mt-1.5 text-[0.875rem]">
                Scope and a fixed quote within 48 hours. Currently booking the next sprint.
              </p>
            </div>
          </div>

          {/* right: the form, framed like the reference */}
          <div className="lg:col-span-7">
            <div className="relative">
              <span aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 bg-ink" />
              <div className="relative border border-ink bg-white p-6 sm:p-8 lg:p-10">
                {status === 'sent' ? (
                  <div className="py-8 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center border border-ink bg-red text-white">
                      <Check className="h-6 w-6" strokeWidth={2.5} />
                    </span>
                    <h3 className="t-display mt-6 text-[1.75rem]">Brief delivered.</h3>
                    <p className="t-body mx-auto mt-3 max-w-sm text-[0.9375rem]">
                      {via === 'inbox'
                        ? 'It\u2019s on its way to my inbox now. Expect a reply within 24 hours, usually much sooner.'
                        : 'Your message just opened in WhatsApp, composed and ready to send. Expect a reply within 24 hours.'}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
                      <button onClick={openEmail} className="btn-ghost">
                        Prefer email? Send it there
                      </button>
                      <button
                        onClick={() => setStatus('idle')}
                        className="t-label text-mut transition-colors hover:text-ink"
                      >
                        Write another
                      </button>
                    </div>
                  </div>
                ) : status === 'error' ? (
                  <div className="py-8 text-center">
                    <h3 className="t-display text-[1.75rem]">Couldn&apos;t send.</h3>
                    <p className="t-body mx-auto mt-3 max-w-sm text-[0.9375rem]">
                      No worries. Send the same brief directly:
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
                      <button onClick={openWhatsApp} className="btn-primary">
                        Send via WhatsApp
                        <span className="btn-primary__arrow">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" aria-hidden>
                            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                          </svg>
                        </span>
                      </button>
                      <button onClick={openEmail} className="btn-ghost">
                        Send via Email
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className={labelCls}>
                        Name
                      </label>
                      <input
                        id="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={fieldCls}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelCls}>
                        Email
                      </label>
                      <input
                        id="email"
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={fieldCls}
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="project-type" className={labelCls}>
                          Project type
                        </label>
                        <select
                          id="project-type"
                          value={form.type}
                          onChange={(e) => setForm({ ...form, type: e.target.value })}
                          className={`${fieldCls} cursor-pointer appearance-none`}
                        >
                          {['Website', 'E-Commerce', 'Mobile App', 'Web App', 'AI System', 'Other'].map(
                            (o) => (
                              <option key={o}>{o}</option>
                            )
                          )}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className={labelCls}>
                          Budget
                        </label>
                        <select
                          id="budget"
                          value={form.budget}
                          onChange={(e) => setForm({ ...form, budget: e.target.value })}
                          className={`${fieldCls} cursor-pointer appearance-none`}
                        >
                          {['Under $200', '$200–$500', '$500–$1,000', '$1,000–$2,500', '$2,500+'].map(
                            (o) => (
                              <option key={o}>{o}</option>
                            )
                          )}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className={labelCls}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`${fieldCls} resize-none`}
                        placeholder="Tell me about your project, your goal, and your timeline."
                      />
                    </div>

                    {/* honeypot — invisible to people, irresistible to bots */}
                    <input
                      type="text"
                      name="company"
                      value={hp}
                      onChange={(e) => setHp(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    <label className="group flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        required
                        checked={agree}
                        onChange={(e) => setAgree(e.target.checked)}
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                          agree ? 'border-red bg-red' : 'border-line-3 group-hover:border-ink'
                        }`}
                      >
                        {agree && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                      </span>
                      <span className="text-[0.8125rem] leading-relaxed text-mut">
                        I&apos;ve read and agree to the{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('terms')}
                          className="link-red text-ink"
                        >
                          Terms &amp; Conditions
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal('privacy')}
                          className="link-red text-ink"
                        >
                          Privacy Policy
                        </button>
                        .
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center gap-6 pt-1">
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn-primary disabled:opacity-60"
                      >
                        {status === 'sending' ? 'Sending…' : 'Send message'}
                        <span className="btn-primary__arrow">
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" aria-hidden>
                            <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                          </svg>
                        </span>
                      </button>
                      <span className="t-label text-mut-2 normal-case">
                        Or{' '}
                        <button
                          type="button"
                          onClick={openEmail}
                          className="link-red text-ink"
                        >
                          email directly
                        </button>
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
