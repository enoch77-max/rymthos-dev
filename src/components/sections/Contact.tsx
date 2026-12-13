import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { LegalDoc } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { BUDGET_BANDS } from '../../data/builder';
import { WA_NUMBER, EMAIL } from '../../lib/lead';
import { deliverBrief } from '../../lib/sendBrief';

const TYPES = ['Website', 'AI System', 'E-Commerce', 'Mobile App', 'Web App', 'Other'];
const BLANK = { type: 'Website', budget: 'Not sure yet', message: '' };

interface ContactProps {
  onOpenLegal: (doc: LegalDoc) => void;
  initialBrief: FormBriefPayload | null;
  onClearBrief: () => void;
}

export default function Contact({ onOpenLegal, initialBrief, onClearBrief }: ContactProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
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
      <img
        src="/images/dusk.webp"
        width="2048"
        height="1152"
        loading="lazy"
        alt=""
        className="contact-dusk"
      />
      <div className="shell split">
        <div className="split-heading">
          <h2 id="contact-title" className="page-title">
            Let&apos;s <span className="pixel">talk</span>
          </h2>
          <p>Tell us what you have in mind. We&apos;ll get back to you within one business day.</p>
          <a href={`mailto:${EMAIL}`} className="inline-action">
            {EMAIL} <ArrowUpRight />
          </a>
        </div>
        {status === 'sent' || status === 'fallback' ? (
          <div className="contact-result" role="status">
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
                  <a className="button button-lime button-small" href={email}>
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
          <form className="contact-form" onSubmit={submit}>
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
                <button type="submit" disabled={sending} className="button button-lime">
                  {sending ? 'Sending...' : 'Send brief'} <ArrowUpRight />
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
