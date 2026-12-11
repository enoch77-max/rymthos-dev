import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, FileText, KeyRound, Mail, MessageCircle, Wallet } from 'lucide-react';
import type { LegalDoc } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { WA_NUMBER, EMAIL } from '../../lib/lead';
import { deliverBrief } from '../../lib/sendBrief';

const TYPES = ['Website', 'AI System', 'E-Commerce', 'Mobile App', 'Web App', 'Other'];
const BUDGETS = ['Not sure yet', 'Under $200', '$200–$500', '$500–$1,000', '$1,000–$2,500', '$2,500+'];

export default function Contact({
  onOpenLegal,
  initialBrief,
  onClearBrief,
  onOpenCalculator,
}: {
  onOpenLegal: (doc: LegalDoc) => void;
  initialBrief?: FormBriefPayload | null;
  onClearBrief?: () => void;
  onOpenCalculator?: () => void;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'delivered' | 'fallback'>('idle');
  const [hp, setHp] = useState('');
  const [form, setForm] = useState({ name: '', email: '', type: 'Website', budget: 'Not sure yet', message: '' });

  useEffect(() => {
    if (!initialBrief) return;
    setForm((current) => ({
      ...current,
      type: initialBrief.type || current.type,
      budget: initialBrief.budget || current.budget,
      message: initialBrief.message || current.message,
    }));
    setStatus('idle');
  }, [initialBrief]);

  const briefText = () =>
    [
      'Hello Rymthos team,',
      '',
      `Name: ${form.name || 'Not provided'}`,
      `Email: ${form.email || 'Not provided'}`,
      `Project: ${form.type}`,
      `Budget: ${form.budget}`,
      '',
      form.message,
    ].join('\n');

  const openWhatsApp = () =>
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(briefText())}`, '_blank', 'noopener,noreferrer');

  const openEmail = () => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry: ${form.type}`)}&body=${encodeURIComponent(briefText())}`;
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (hp) {
      setStatus('delivered');
      return;
    }
    setStatus('sending');
    const delivered = await deliverBrief(form);
    if (delivered) setStatus('delivered');
    else {
      openWhatsApp();
      setStatus('fallback');
    }
  };

  const done = status === 'delivered' || status === 'fallback';

  return (
    <section id="contact" className="contact">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="sec-head__left">09 / Contact</span>
          <span className="sec-head__right">Rough description is fine</span>
        </div>

        <div className="contact__panel" data-reveal="fade">
          <div className="shell contact__grid">
            <div className="contact__intro">
              <h2 className="t-h2">
                Have something in mind? <em>Let’s make it real.</em>
              </h2>
              <p className="lede">
                A rough description is enough. You’ll get a practical scope and a fixed quote within
                one business day.
              </p>
              <ul className="contact-promises">
                <li>
                  <FileText size={17} aria-hidden /> Scope and price in writing
                </li>
                <li>
                  <Wallet size={17} aria-hidden /> 50% to start, 50% after preview
                </li>
                <li>
                  <KeyRound size={17} aria-hidden /> 100% yours when it’s done
                </li>
              </ul>
              <div className="contact-direct">
                <span>Or reach out directly</span>
                <a href={`mailto:${EMAIL}`}>
                  <Mail size={18} aria-hidden /> {EMAIL}
                </a>
                <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={18} aria-hidden /> WhatsApp <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </div>

            <div className="form-card" data-reveal style={{ '--d': '.1s' } as React.CSSProperties}>
              {done ? (
                <div className="form-success" role="status">
                  <span>
                    <Check size={24} aria-hidden />
                  </span>
                  <h3>{status === 'delivered' ? 'Brief received.' : 'Your brief is ready.'}</h3>
                  <p>
                    {status === 'delivered'
                      ? 'Your note is in our inbox — reply within one business day.'
                      : 'WhatsApp opened with your details. Tap send there to deliver it.'}
                  </p>
                  {status === 'fallback' && (
                    <button type="button" className="btn btn--accent btn-small" onClick={openWhatsApp}>
                      Open WhatsApp again <ArrowUpRight size={14} aria-hidden />
                    </button>
                  )}
                  <div>
                    <button type="button" className="text-link" onClick={openEmail}>
                      Send by email instead
                    </button>
                    <button type="button" className="text-link" onClick={() => setStatus('idle')}>
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="contact-form">
                  {initialBrief && (
                    <div className="loaded-brief">
                      <span>
                        <Check size={14} aria-hidden />
                        {initialBrief.estimate
                          ? `${initialBrief.estimate.planName} · ${initialBrief.estimate.buildTotalFormatted}`
                          : `${initialBrief.type} package loaded`}
                      </span>
                      <div>
                        {onOpenCalculator && <button type="button" onClick={onOpenCalculator}>Open builder</button>}
                        {onClearBrief && <button type="button" onClick={() => { onClearBrief(); setForm((c) => ({ ...c, message: '' })); }}>Clear</button>}
                      </div>
                    </div>
                  )}

                  <div className="form-row">
                    <label>
                      Name
                      <input required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                    </label>
                    <label>
                      Email
                      <input required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
                    </label>
                  </div>

                  <fieldset>
                    <legend>What are you building?</legend>
                    <div className="type-chips" role="radiogroup" aria-label="Project type">
                      {TYPES.map((type) => (
                        <button key={type} type="button" role="radio" aria-checked={form.type === type} onClick={() => setForm({ ...form, type })}>
                          {type}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label>
                    Budget <span>(optional)</span>
                    <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                      {BUDGETS.map((budget) => (
                        <option key={budget}>{budget}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Tell us about it
                    <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="The problem, the goal, and any deadline you have." />
                  </label>

                  <div className="hp" aria-hidden="true">
                    <label>
                      Company
                      <input type="text" name="company" value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  <div className="form-submit">
                    <button type="submit" disabled={status === 'sending'} className="btn btn-primary">
                      {status === 'sending' ? 'Sending…' : 'Send project brief'}
                      <ArrowUpRight size={16} aria-hidden />
                    </button>
                    <button type="button" onClick={openWhatsApp} className="text-link">
                      Use WhatsApp instead <ArrowUpRight size={14} aria-hidden />
                    </button>
                  </div>
                  <p className="form-terms">
                    By sending this form you accept the{' '}
                    <button type="button" onClick={() => onOpenLegal('terms')}>terms</button> &amp;{' '}
                    <button type="button" onClick={() => onOpenLegal('privacy')}>privacy policy</button>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
