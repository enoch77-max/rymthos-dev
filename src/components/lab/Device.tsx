import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Wifi, X } from 'lucide-react';

export function StudioMark() {
  return (
    <svg className="il-studio-mark" viewBox="0 0 37 36" fill="none" aria-hidden="true">
      <path d="M2 26 15.5 3h8L10 26H2Z" fill="#baa6ff" />
      <path d="m13.5 26 7-12h8l-7 12h-8Z" fill="#a88bf7" />
      <path d="m21 27 4.2-7.2L34 34h-9l-4-7Z" fill="#d4c6ff" />
    </svg>
  );
}

export function AppMark({ app }: { app: 'roam' | 'orbit' | 'sona' }) {
  if (app === 'roam')
    return (
      <svg viewBox="0 0 30 25" fill="none" aria-hidden="true">
        <path
          d="m2 20 7.2-12 4.7 7.8L21 3l7 17H2Z"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="m17.5 9.6 3.4 2.3 2-3.7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (app === 'orbit')
    return (
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <ellipse
          cx="14"
          cy="14"
          rx="7"
          ry="13"
          transform="rotate(43 14 14)"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <ellipse
          cx="14"
          cy="14"
          rx="7"
          ry="13"
          transform="rotate(-37 14 14)"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
    );
  return (
    <svg
      viewBox="0 0 28 25"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 10v5m5-9v14m5-18v21m5-16v12m5-10v7" />
    </svg>
  );
}

export function Device({ app, children }: { app: string; children: ReactNode }) {
  return (
    <div className={`il-device il-device-${app}`} role="group" aria-label={`${app} mobile prototype`}>
      <span className="il-hardware-button il-hardware-left" aria-hidden="true" />
      <span className="il-hardware-button il-hardware-right" aria-hidden="true" />
      <div className="il-display">
        {children}
        <div className="il-status" aria-hidden="true">
          <b>9:41</b>
          <span className="il-status-icons">
            <svg viewBox="0 0 19 13" fill="currentColor">
              <rect y="9" width="3.3" height="4" rx=".8" />
              <rect x="5" y="6" width="3.3" height="7" rx=".8" />
              <rect x="10" y="3" width="3.3" height="10" rx=".8" />
              <rect x="15" width="3.3" height="13" rx=".8" />
            </svg>
            <Wifi strokeWidth={2.8} />
            <svg className="il-battery" viewBox="0 0 25 13" fill="none">
              <rect
                x=".7"
                y="1.5"
                width="20.5"
                height="10"
                rx="2.6"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <rect x="2.8" y="3.5" width="16.3" height="6" rx="1" fill="currentColor" />
              <path d="M23 4.9v3.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </div>
        <span className="il-island" aria-hidden="true" />
        <span className="il-home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}

export function PhoneSheet({
  title,
  children,
  onClose,
  label,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  label?: string;
}) {
  const id = useId();
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    close.current?.focus({ preventScroll: true });
    return () => {
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <div
      className="il-phone-overlay"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          onClose();
        }
      }}
    >
      <button
        className="il-sheet-backdrop"
        aria-label="Dismiss panel"
        onClick={onClose}
        tabIndex={-1}
      />
      <section className="il-phone-sheet" role="dialog" aria-labelledby={id}>
        <span className="il-sheet-grip" aria-hidden="true" />
        <div className="il-sheet-heading">
          <div>
            {label && <span className="il-app-label">{label}</span>}
            <h3 id={id}>{title}</h3>
          </div>
          <button ref={close} className="il-app-icon" aria-label="Close panel" onClick={onClose}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
