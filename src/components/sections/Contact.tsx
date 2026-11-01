import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  Globe,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import founderPhoto from '../../assets/founder.webp';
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
    icon: Phone,
    label: 'Direct Phone Call · Active Line',
    value: SA_PHONE_NUMBER,
    href: `tel:+${SA_PHONE_RAW}`,
  },
  {
    icon: MessageCircle,
    label: 'Direct WhatsApp · Primary Chat',
    value: BD_PHONE_DISPLAY,
    href: `https://wa.me/${WA_NUMBER}`,
  },
  {
    icon: MessageCircle,
    label: 'Alternative WhatsApp',
    value: SA_PHONE_NUMBER,
    href: `https://wa.me/${ALT_WA_NUMBER}`,
  },
  {
    icon: Mail,
    label: 'Direct Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: Globe,
    label: 'Official Facebook',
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

  const field =
    'w-full bg-transparent border-b-2 border-line-2 focus:border-verm py-3 text-ink text-base outline-none transition-colors placeholder:text-mut-2';
  const label = 't-label text-mut block mb-2';

  return (
    <section
      id="contact"
      className="relative w-full max-w-full overflow-hidden border-t-2 border-ink bg-paper-2 py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="t-serif text-2xl leading-none text-verm/40">12</span>
            <span className="eyebrow">CONTACT</span>
          </div>
          <h2 className="t-display text-4xl text-ink sm:text-6xl lg:text-9xl">
            Let's make
            <br />
            something <span className="t-accent-serif text-verm">worth shipping.</span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* form */}
          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="hard-shadow border-2 border-ink bg-card p-12 text-center"
              >
                <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-emerald-600" />
                <h3 className="t-display mb-2 text-4xl text-ink">Brief delivered.</h3>
                <p className="mx-auto mb-6 max-w-sm leading-relaxed text-mut">
                  {via === 'inbox'
                    ? 'It\u2019s on its way to our inbox right now. Expect a reply within 24 hours, usually much sooner.'
                    : 'Your message just opened in WhatsApp, composed and ready to send. Expect a reply within 24 hours.'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={openEmail}
                    className="text-sm font-semibold text-ink underline decoration-verm decoration-2 underline-offset-4 transition-colors hover:text-verm"
                  >
                    Prefer email? Send it there instead
                  </button>
                  <button
                    onClick={() => setStatus('idle')}
                    className="t-label border border-line px-3 py-2 text-mut transition-colors hover:border-ink hover:text-ink"
                  >
                    Write another
                  </button>
                </div>
              </motion.div>
            ) : status === 'error' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="hard-shadow border-2 border-ink bg-card p-12 text-center"
              >
                <h3 className="t-display mb-2 text-3xl text-ink">Couldn't send.</h3>
                <p className="mx-auto mb-6 max-w-sm text-mut">
                  No worries. Send the same brief directly:
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={openWhatsApp}
                    className="bg-[#25D366] px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink"
                  >
                    Send via WhatsApp
                  </button>
                  <button
                    onClick={openEmail}
                    className="border-2 border-ink px-5 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
                  >
                    Send via Email
                  </button>
                </div>
                <button
                  onClick={() => setStatus('idle')}
                  className="t-label mx-auto mt-5 block text-mut transition-colors hover:text-ink"
                >
                  Back to form
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={submit}
                className="hard-shadow space-y-7 border-2 border-ink bg-card p-8 lg:p-10"
              >
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={label}>
                      Your name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={field}
                      placeholder="Jane Founder"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={label}>
                      Email
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={field}
                      placeholder="jane@brand.com"
                    />
                  </div>
                </div>
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="project-type" className={label}>
                      Project type
                    </label>
                    <select
                      id="project-type"
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className={`${field} cursor-pointer appearance-none`}
                    >
                      {['Website', 'E-Commerce', 'Mobile App', 'Web App', 'Branding', 'Other'].map(
                        (o) => (
                          <option key={o}>{o}</option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className={label}>
                      Budget
                    </label>
                    <select
                      id="budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className={`${field} cursor-pointer appearance-none`}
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
                  <label htmlFor="message" className={label}>
                    The vision
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${field} resize-none`}
                    placeholder="Goals, timeline, references. Anything that helps us quote accurately."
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
                <label className="group flex cursor-pointer items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    required
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="sr-only"
                  />
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors ${
                      agree ? 'border-verm bg-verm' : 'border-mut-2 group-hover:border-ink'
                    }`}
                  >
                    {agree && <Check className="h-3 w-3 text-paper" strokeWidth={3} />}
                  </span>
                  <span className="text-xs leading-relaxed text-mut">
                    I’ve read and agree to the{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('terms')}
                      className="text-ink underline decoration-verm decoration-2 underline-offset-2 transition-colors hover:text-verm"
                    >
                      Terms &amp; Conditions
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacy')}
                      className="text-ink underline decoration-verm decoration-2 underline-offset-2 transition-colors hover:text-verm"
                    >
                      Privacy Policy
                    </button>
                    .
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group hard-shadow-sm flex items-center gap-3 bg-ink py-2.5 pr-2 pl-7 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-verm disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send the brief'}
                    <span className="flex h-9 w-9 items-center justify-center bg-paper text-ink transition-transform group-hover:rotate-45">
                      <Send className="h-4 w-4" />
                    </span>
                  </button>
                  <span className="t-label text-mut">
                    {API_ENDPOINT || WEB3FORMS_KEY
                      ? 'Sent straight to our inbox'
                      : 'Delivered via WhatsApp'}{' '}
                    or{' '}
                    <button
                      type="button"
                      onClick={openEmail}
                      className="text-ink underline decoration-verm decoration-2 underline-offset-2 transition-colors hover:text-verm"
                    >
                      email
                    </button>
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* who answers — identity at the moment of commitment */}
            <div className="flex items-center gap-4 bg-ink p-4 text-paper">
              <img
                src={founderPhoto}
                onError={(e) => {
                  const t = e.currentTarget as HTMLImageElement;
                  if (t.src !== '/photo.jpg') t.src = '/photo.jpg';
                }}
                alt="Md. Billal Hossain"
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: '50% 18%' }}
                className="h-12 w-12 border-2 border-paper/20 object-cover grayscale"
              />
              <div>
                <div className="text-sm font-semibold">
                  A real human answers. Never a ticket queue.
                </div>
                <div className="t-label mt-1 text-paper/50">Real replies · within 24h</div>
              </div>
            </div>

            {methods.map((m, i) => {
              const isExternal = m.href.startsWith('http');
              return (
                <a
                  key={i}
                  href={m.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group hard-shadow-sm flex items-center gap-5 border-2 border-ink bg-card p-5 transition-colors hover:bg-ink hover:text-paper"
                >
                  <span className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-paper-2 transition-colors group-hover:border-verm group-hover:bg-verm">
                    <m.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="t-label text-mut group-hover:text-paper/50">{m.label}</div>
                    <div className="truncate font-semibold">{m.value}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              );
            })}

            <div className="border-2 border-ink bg-ink p-6 text-paper">
              <div className="t-label mb-3 text-paper/50">What happens next</div>
              <p className="text-sm leading-relaxed text-paper/80">
                Scope and fixed quote within{' '}
                <span className="font-semibold text-lime">48 hours</span>. Currently booking the
                next sprint.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
