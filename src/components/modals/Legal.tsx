import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, FileText, ShieldCheck } from 'lucide-react';
import { useBodyScrollLock, useFocusTrap } from '../../hooks';
import type { LegalDoc } from '../../types';

type Section = { t: string; intro?: string[]; bullets?: string[] };
type DocContent = { title: string; intro: string; sections: Section[]; signOff: string };

const TERMS: Section[] = [
  { t: 'Scope & written quotes', bullets: ['Every project starts with a written scope and a fixed price.', 'Anything new beyond that scope is quoted separately, first.'] },
  { t: 'Payments', intro: ['50% to start, 50% after you approve the live preview.', 'No hourly billing. Payment platforms stay in your own accounts.'] },
  { t: 'Handover', bullets: ['The full repository and provider accounts become yours after final payment.', 'Documentation and a short guide ship with the build.'] },
  { t: 'Warranty & support', bullets: ['In-scope defects are fixed free for 30 days.', 'Care plans from $20/month cover ongoing maintenance.'] },
  { t: 'Data & privacy', bullets: ['We do not see or store provider credentials after handover.', 'Analytics are minimal and disclosed.'] },
];

const PRIVACY: Section[] = [
  { t: 'What we collect', intro: ['Only what you type: name, email, project brief.', 'No tracking pixels and no third-party analytics.'] },
  { t: 'Where it lives', bullets: ['Your brief is delivered through email or WhatsApp only.', 'No visitor profile, no dashboard.'] },
  { t: 'Your choices', bullets: ['Ask for deletion by email and it happens.', 'Currency switches are local to your device.'] },
];

const DOCS: Record<LegalDoc, DocContent> = {
  terms: { title: 'Terms of Service', intro: 'How engagements work, in plain language.', sections: TERMS, signOff: 'Terms written to be read, not to surprise you.' },
  privacy: { title: 'Privacy Policy', intro: 'Minimal by design, disclosed before use.', sections: PRIVACY, signOff: 'Questions about your data? Email contact@rymthos.dev.' },
};

export default function Legal({ doc, onClose }: { doc: LegalDoc; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const { title, intro, sections, signOff } = DOCS[doc];
  const Icon = doc === 'terms' ? FileText : ShieldCheck;

  useBodyScrollLock(true);
  useFocusTrap(true, dialogRef);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="legal-dialog"
    >
      <div className="legal-bar">
        <button type="button" onClick={onClose} className="text-link" style={{ gap: 8 }}>
          <ArrowLeft size={15} /> Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="legal-bar__ic">
            <Icon size={15} aria-hidden />
          </span>
          <span className="legal-bar__title">{title}</span>
          <span className="legal-bar__meta t-label" style={{ display: 'none' }}>Updated Jan 2026</span>
        </div>
      </div>

      <div className="legal-body">
        <div style={{ maxWidth: '46rem' }}>
          <div className="t-label" style={{ color: 'var(--color-red)', marginBottom: 12 }}>
            {doc === 'terms' ? 'Commercials' : 'Data'}
          </div>
          <h1 className="t-display" style={{ margin: 0 }}>{title}</h1>
          <p className="lede" style={{ marginTop: 18, maxWidth: '34ch' }}>{intro}</p>
        </div>

        <div style={{ marginTop: 44 }}>
          {sections.map((s) => (
            <section key={s.t} className="legal-section">
              <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 650, letterSpacing: '-0.02em' }}>{s.t}</h2>
              {s.intro?.map((p) => (
                <p key={p} style={{ margin: '10px 0 0', fontSize: '0.95rem', lineHeight: 1.72, color: 'var(--color-mut)' }}>{p}</p>
              ))}
              {s.bullets && (
                <ul style={{ margin: '12px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 9 }}>
                  {s.bullets.map((b) => (
                    <li key={b} style={{ display: 'flex', gap: 10, fontSize: '0.95rem', lineHeight: 1.62, color: 'var(--tx-2)' }}>
                      <span style={{ color: 'var(--color-red)', marginTop: 4 }}>·</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="legal-signoff">
          <p style={{ margin: 0, fontSize: '0.95rem' }}>{signOff}</p>
          <a href="mailto:contact@rymthos.dev" className="text-link" style={{ marginTop: 12 }}>
            contact@rymthos.dev <ArrowUpRight size={13} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
