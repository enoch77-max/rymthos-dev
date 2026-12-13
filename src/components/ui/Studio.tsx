import type { Currency } from '../../types';

export function Wordmark() {
  return (
    <span className="wordmark" aria-hidden="true">
      <svg viewBox="0 0 22 20" fill="currentColor" fillRule="evenodd">
        <path d="M3 0h16v1h1v1h1v12h-1v1h-1v1h-5v2h4v2H4v-2h4v-2H3v-1H2v-1H1V2h1V1h1Z M7 4h2v4H7zm6 0h2v4h-2zM5 9h2v1h1v1h6v-1h1V9h2v2h-1v1h-2v1H8v-1H6v-1H5Z" />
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
  return (
    <div className="currency" role="group" aria-label="Display prices in">
      {(['USD', 'BDT'] as const).map((value) => (
        <button
          type="button"
          key={value}
          aria-pressed={currency === value}
          onClick={() => onChange(value)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

export function PixelDown() {
  return (
    <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
      <path d="M7 0h2v13h1v-2h2V9h2V7h2v3h-2v2h-2v2h-2v2H9v1H7v-1H6v-2H4v-2H2v-2H0V7h2v2h2v2h2v2h1V0Z" />
    </svg>
  );
}
