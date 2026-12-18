import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, LoaderCircle, X } from 'lucide-react';
import type { LegalDoc } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { BUDGET_BANDS } from '../../data/builder';
import { WA_NUMBER, EMAIL } from '../../lib/lead';
import { deliverBrief } from '../../lib/sendBrief';
import { Reveal } from '../ui/Studio';

const TYPES = ['Website', 'AI System', 'E-Commerce', 'Mobile App', 'Web App', 'Other'];
const BLANK = { type: 'Website', budget: 'Not sure yet', message: '' };

function EmailAddress() {
  const address = useRef<HTMLAnchorElement>(null);
  const [label, setLabel] = useState('Copy email');
  useEffect(() => {
    if (label === 'Copy email') return;
    const reset = window.setTimeout(() => setLabel('Copy email'), 2400);
    return () => window.clearTimeout(reset);
  }, [label]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel('Copied');
    } catch {
      // Embedded previews can restrict clipboard access. Leave a manual selection ready.
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setLabel('Copy selected email');
    }
  };

  return (
    <div className="email-row">
      <a href={`mailto:${EMAIL}`} ref={address} className="inline-action">
        {EMAIL}
      </a>
      <button
        type="button"
        className="copy-email"
        aria-label="Copy email address"
        onClick={copy}
        data-active={label !== 'Copy email'}
      >
        {label === 'Copied' ? <Check /> : <Copy />}
        <span role="status">{label}</span>
      </button>
    </div>
  );
}

interface ContactProps {
  onOpenLegal: (doc: LegalDoc) => void;
  initialBrief: FormBriefPayload | null;
  onClearBrief: () => void;
}

export default function Contact({ onOpenLegal, initialBrief, onClearBrief }: ContactProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === 'sent' || status === 'fallback') {
      result.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [status]);
  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    type: initialBrief?.type || BLANK.type,
    budget: initialBrief?.budget || BLANK.budget,
    message: initialBrief?.message || '',
  }));
  const sending = status === 'sending';
  const text = [
    'Hello Rymthos team,',
    '',
    form.name && `Name: ${form.name}`,
    form.email && `Email: ${form.email}`,
    `Project: ${form.type}`,
    `Budget: ${form.budget}`,
    '',
    form.message,
  ].join('\n');
  const whatsapp = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const email = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry: ${form.type}`)}&body=${encodeURIComponent(text)}`;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending || new FormData(event.currentTarget).get('company')) return;
    setStatus('sending');
    const sent = await deliverBrief(form);
    if (sent) onClearBrief();
    setStatus(sent ? 'sent' : 'fallback');
  };

  const clear = () => {
    onClearBrief();
    setForm((old) => ({ ...old, ...BLANK }));
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell split">
        <Reveal className="split-heading">
          <h2 id="contact-title" className="page-title">
            Let&apos;s <em className="accent-type">talk</em>
          </h2>
          <p>Tell us what you have in mind. We&apos;ll get back to you within one business day.</p>
          <EmailAddress />
        </Reveal>
        {status === 'sent' || status === 'fallback' ? (
          <div className="contact-result" ref={result} role="status">
            {status === 'sent' ? (
              <>
                <h3>
                  <Check /> Brief received
                </h3>
                <p>
                  Thanks, {form.name}. We&apos;ll reply to {form.email} within one business day.
                </p>
                <button
                  type="button"
                  className="inline-action"
                  onClick={() => {
                    clear();
                    setStatus('idle');
                  }}
                >
                  Write another message
                </button>
              </>
            ) : (
              <>
                <h3>Send your brief directly</h3>
                <p>
                  We couldn&apos;t deliver your message. Your details are ready to send by email or
                  WhatsApp.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <a className="button button-light button-small" href={email}>
                    Email <ArrowUpRight />
                  </a>
                  <a className="inline-action" href={whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp <ArrowUpRight />
                  </a>
                  <button type="button" className="inline-action" onClick={() => setStatus('idle')}>
                    Edit brief
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit} aria-busy={sending}>
            {initialBrief && (
              <div className="prefill-note">
                <span>Project details added</span>
                <button type="button" onClick={clear}>
                  Clear <X size={14} />
                </button>
              </div>
            )}
            <div className="contact-pair contact-names">
              <label>
                Name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <div className="contact-pair">
              <label>
                Project type
                <select
                  name="type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  {TYPES.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label>
                Budget (USD)
                <select
                  name="budget"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                >
                  {BUDGET_BANDS.map((band) => (
                    <option key={band}>{band}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Project details
              <textarea
                name="message"
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What do you want to build?"
              />
            </label>
            <div className="hp-field" aria-hidden="true">
              <label>
                Company
                <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div>
              <div className="contact-actions">
                <button type="submit" disabled={sending} className="button button-light">
                  {sending ? (
                    <>
                      Sending... <LoaderCircle className="animate-spin" />
                    </>
                  ) : (
                    <>
                      Send brief <ArrowUpRight />
                    </>
                  )}
                </button>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-action">
                  WhatsApp <ArrowUpRight />
                </a>
              </div>
              <p className="form-terms">
                By sending, you accept our{' '}
                <button type="button" onClick={() => onOpenLegal('terms')}>
                  terms
                </button>{' '}
                and{' '}
                <button type="button" onClick={() => onOpenLegal('privacy')}>
                  privacy policy
                </button>
                .
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
