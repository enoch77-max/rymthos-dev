import { useId, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { Currency } from '../../types';

export function Wordmark() {
  return (
    <span className="wordmark" aria-hidden="true">
      <svg viewBox="0 0 44 40" fill="currentColor">
        <path d="M24 13l5-9" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="30" cy="4" r="3.95" className="signal" />
        <path d="M0 22a3 3 0 0 1 3-3v12a3 3 0 0 1-3-3zm44 0a3 3 0 0 0-3-3v12a3 3 0 0 0 3-3z" />
        <path
          fillRule="evenodd"
          d="M22 10C9.4 10 5 13 5 24.3 5 35.1 9.8 38 22 38s17-2.9 17-13.7C39 13 34.6 10 22 10ZM13.5 22a2.55 2.55 0 1 1 5.1 0v5.25a2.55 2.55 0 1 1-5.1 0zm11.9 0a2.55 2.55 0 1 1 5.1 0v5.25a2.55 2.55 0 1 1-5.1 0z"
        />
      </svg>
      Rymthos
    </span>
  );
}

export function CurrencySwitch({
  currency,
  onChange,
}: {
  currency: Currency;
  onChange: (value: Currency) => void;
}) {
  const id = useId();
  return (
    <div className="currency" role="group" aria-label="Display prices in">
      {(['USD', 'BDT'] as const).map((value) => (
        <button
          type="button"
          key={value}
          aria-pressed={currency === value}
          onClick={() => onChange(value)}
        >
          {currency === value && (
            <motion.span
              aria-hidden="true"
              layoutId={id}
              className="currency-highlight"
              transition={{ type: 'spring', stiffness: 440, damping: 34 }}
            />
          )}
          {value}
        </button>
      ))}
    </div>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '0px 0px 24px 0px' }}
    >
      {children}
    </motion.div>
  );
}
