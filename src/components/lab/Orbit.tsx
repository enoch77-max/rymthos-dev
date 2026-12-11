import { useState, type FormEvent } from 'react';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronRight,
  CreditCard,
  Eye,
  EyeOff,
  LayoutGrid,
  ListFilter,
  Plus,
  Snowflake,
} from 'lucide-react';
import { AppMark, PhoneSheet } from './Device';

type Transaction = {
  id: number;
  name: string;
  note: string;
  cents: number;
  mark: 'spotify' | 'income' | 'figma' | 'send';
};
const initialActivity: Transaction[] = [
  { id: 3, name: 'Spotify', note: 'Subscription', cents: -1099, mark: 'spotify' },
  { id: 2, name: 'Studio payout', note: 'Incoming transfer', cents: 124000, mark: 'income' },
  { id: 1, name: 'Figma', note: 'Subscription', cents: -1500, mark: 'figma' },
];
const money = (cents: number) =>
  (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

function CardArtwork({ muted }: { muted: boolean }) {
  return (
    <div className={`or-bank-card ${muted ? 'or-card-locked' : ''}`}>
      <svg
        className="or-engraving"
        viewBox="0 0 300 170"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 58 }, (_, i) => (
          <path
            key={i}
            d={`M${90 + i * 3.5} -12 C${80 + i * 3.2} ${15 + i * 0.25},${310 + i * 1.2} ${18 + i * 0.25},${237 + i * 1.6} ${75 + i * 0.8} S${124 + i * 1.2} ${118 + i * 0.4},${106 + i * 3.6} 186`}
            fill="none"
            stroke={i % 3 === 0 ? '#f3edff' : '#786396'}
            opacity={i % 3 === 0 ? '.8' : '.51'}
            strokeWidth=".85"
          />
        ))}
      </svg>
      <div className="or-card-top">
        <span>
          orbit<span className="or-card-dot">.</span>
        </span>
        <span className="or-contactless">
          <svg
            viewBox="0 0 22 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 9q2 2 0 4m4-7q4 5 0 10m4-13q6 8 0 16m4-18q8 10 0 20" />
          </svg>
        </span>
      </div>
      <svg className="or-chip" viewBox="0 0 32 24" aria-hidden="true">
        <rect x=".6" y=".6" width="30.8" height="22.8" rx="5" fill="#d8cfdf" stroke="#81778a" />
        <path
          d="M0 7h10l3 4v4l-3 3H0m32-11H22l-3 4v4l3 3h10M10 0v7m12-7v7M10 18v6m12-6v6M13 11h6m-6 4h6"
          fill="none"
          stroke="#978a9d"
          strokeWidth=".85"
        />
      </svg>
      <div className="or-card-bottom">
        <span>{muted ? 'CARD FROZEN' : '••••  4829'}</span>
        <b>VISA</b>
      </div>
    </div>
  );
}

function TransactionIcon({ mark }: { mark: Transaction['mark'] }) {
  return (
    <span className={`or-txn-icon or-txn-${mark}`} aria-hidden="true">
      {mark === 'spotify' ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M4 8.5c6-2.2 11-1.5 16 1.4" strokeWidth="2.6" />
          <path d="M5.3 12.2c5-1.5 9.4-1.1 13.3 1.2" strokeWidth="2.1" />
          <path d="M6.4 15.6c3.7-1.2 7.3-.8 10.5 1" strokeWidth="1.8" />
        </svg>
      ) : mark === 'figma' ? (
        <svg viewBox="0 0 18 26">
          <path d="M5 1h4v8H5a4 4 0 1 1 0-8Z" fill="#f47153" />
          <path d="M9 1h4a4 4 0 0 1 0 8H9Z" fill="#ff9f93" />
          <path d="M5 9h4v8H5a4 4 0 1 1 0-8Z" fill="#b38dfe" />
          <circle cx="13" cy="13" r="4" fill="#51b8ec" />
          <path d="M5 17h4v4a4 4 0 1 1-4-4Z" fill="#6dd6a7" />
        </svg>
      ) : mark === 'send' ? (
        <ArrowUpRight />
      ) : (
        <ArrowDownLeft />
      )}
    </span>
  );
}

export default function Orbit() {
  const [balance, setBalance] = useState(2468050);
  const [activity, setActivity] = useState(initialActivity);
  const [page, setPage] = useState<'overview' | 'activity' | 'card'>('overview');
  const [sheet, setSheet] = useState<'send' | 'add' | 'done' | 'receipt' | null>(null);
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('Alex Morgan');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<Transaction>(initialActivity[0]);
  const [hidden, setHidden] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'in' | 'out'>('all');
  const [details, setDetails] = useState(false);
  const openAction = (kind: 'send' | 'add') => {
    setAmount('');
    setError('');
    setSheet(kind);
  };
  const transact = (e: FormEvent) => {
    e.preventDefault();
    const cents = Math.round(Number(amount) * 100);
    if (!Number.isSafeInteger(cents) || cents <= 0 || cents > 1000000) {
      setError('Enter an amount from $0.01 to $10,000.');
      return;
    }
    if (sheet === 'send' && (frozen || cents > balance)) {
      setError(frozen ? 'Unfreeze your card before sending.' : 'Not enough demo funds.');
      return;
    }
    const sending = sheet === 'send';
    const item: Transaction = {
      id: Date.now(),
      name: sending ? recipient : 'Demo deposit',
      note: sending ? 'Sent just now' : 'Added just now',
      cents: sending ? -cents : cents,
      mark: sending ? 'send' : 'income',
    };
    setBalance((v) => v + item.cents);
    setActivity((a) => [item, ...a]);
    setReceipt(item);
    setSheet('done');
  };
  const rows = (items: Transaction[]) => (
    <div className="or-transactions">
      {items.map((t) => (
        <button
          key={t.id}
          className="or-transaction"
          onClick={() => {
            setReceipt(t);
            setSheet('receipt');
          }}
        >
          <TransactionIcon mark={t.mark} />
          <span className="or-txn-name">
            <strong>{t.name}</strong>
            <small>{t.note}</small>
          </span>
          <b className={t.cents > 0 ? 'or-positive' : ''}>
            {t.cents > 0 ? '+' : '-'}
            {money(Math.abs(t.cents))}
          </b>
        </button>
      ))}
    </div>
  );
  return (
    <div className="or-app">
      <div className="or-layout" inert={sheet ? true : undefined}>
        <div className="or-head">
          <span className="il-app-wordmark">
            <AppMark app="orbit" />
            Orbit
          </span>
          <button
            className="or-bell il-app-icon"
            aria-label="View recent financial activity"
            onClick={() => setPage('activity')}
          >
            <Bell />
            <i />
          </button>
        </div>
        <div className="or-main" key={page}>
          {page === 'overview' && (
            <>
              <div className="or-balance">
                <div>
                  <span>Total balance</span>
                  <button
                    aria-label={hidden ? 'Show balance' : 'Hide balance'}
                    aria-pressed={hidden}
                    onClick={() => setHidden(!hidden)}
                  >
                    {hidden ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                <strong>
                  {hidden ? '••,•••' : money(balance).split('.')[0]}
                  <small>{hidden ? '.••' : '.' + money(balance).split('.')[1]}</small>
                </strong>
              </div>
              <button
                className="or-open-card"
                aria-label="Open Orbit card details"
                onClick={() => setPage('card')}
              >
                <CardArtwork muted={frozen} />
              </button>
              <div className="or-actions">
                <button onClick={() => openAction('send')}>
                  <ArrowUpRight />
                  Send
                </button>
                <button onClick={() => openAction('add')}>
                  <Plus />
                  Add money
                </button>
              </div>
              <div className="or-list-heading">
                <h3>Recent activity</h3>
                <button aria-label="See all transactions" onClick={() => setPage('activity')}>
                  <ArrowRight />
                </button>
              </div>
              {rows(activity.slice(0, 3))}
            </>
          )}
          {page === 'activity' && (
            <div className="or-page il-screen-enter">
              <span className="il-app-label">YOUR WALLET</span>
              <h2>Activity</h2>
              <div className="or-filters">
                {(['all', 'in', 'out'] as const).map((v) => (
                  <button aria-pressed={filter === v} key={v} onClick={() => setFilter(v)}>
                    {v === 'all' ? 'All' : v === 'in' ? 'Money in' : 'Money out'}
                  </button>
                ))}
              </div>
              {rows(
                activity.filter(
                  (t) => filter === 'all' || (filter === 'in' ? t.cents > 0 : t.cents < 0)
                )
              )}
            </div>
          )}
          {page === 'card' && (
            <div className="or-page il-screen-enter">
              <span className="il-app-label">VIRTUAL DEBIT</span>
              <h2>Your card</h2>
              <CardArtwork muted={frozen} />
              <div className="or-card-settings">
                <button onClick={() => setFrozen(!frozen)}>
                  <Snowflake />
                  <span>{frozen ? 'Unfreeze card' : 'Freeze card'}</span>
                  <i className={`or-switch ${frozen ? 'on' : ''}`} />
                </button>
                <button aria-expanded={details} onClick={() => setDetails(!details)}>
                  <CreditCard />
                  <span>Card details</span>
                  <ChevronRight />
                </button>
              </div>
              {details && (
                <dl className="or-receipt">
                  <div>
                    <dt>Type</dt>
                    <dd>Demo debit</dd>
                  </div>
                  <div>
                    <dt>Last four</dt>
                    <dd>4829</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{frozen ? 'Frozen' : 'Active'}</dd>
                  </div>
                </dl>
              )}
              <p className="or-demo-note">A concept card. No real accounts or payments.</p>
            </div>
          )}
        </div>
        <nav className="or-nav" aria-label="Orbit navigation">
          {(
            [
              { id: 'overview', label: 'Overview', Icon: LayoutGrid },
              { id: 'activity', label: 'Activity', Icon: ListFilter },
              { id: 'card', label: 'Cards', Icon: CreditCard },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              aria-current={page === id ? 'page' : undefined}
              onClick={() => setPage(id)}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
      {sheet && (
        <PhoneSheet
          title={
            sheet === 'send'
              ? 'Send money'
              : sheet === 'add'
                ? 'Add money'
                : sheet === 'done'
                  ? 'Transfer complete'
                  : 'Transaction details'
          }
          label="ORBIT / DEMO WALLET"
          onClose={() => setSheet(null)}
        >
          {sheet === 'send' || sheet === 'add' ? (
            <form className="or-form" onSubmit={transact}>
              {sheet === 'send' && (
                <label>
                  Recipient
                  <select value={recipient} onChange={(e) => setRecipient(e.target.value)}>
                    <option>Alex Morgan</option>
                    <option>Jamie Chen</option>
                    <option>Studio account</option>
                  </select>
                </label>
              )}
              <label>
                Amount in USD
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0.01"
                  max="10000"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setError('');
                  }}
                />
              </label>
              <div className="or-quick-amounts">
                {[10, 25, 50].map((n) => (
                  <button type="button" key={n} onClick={() => setAmount(String(n))}>
                    ${n}
                  </button>
                ))}
              </div>
              {error && (
                <p role="alert" className="or-form-error">
                  {error}
                </p>
              )}
              <p className="or-demo-note">Demo funds only. Nothing leaves this screen.</p>
              <button className="or-confirm" type="submit">
                {sheet === 'send' ? 'Send demo funds' : 'Add demo funds'}
                <ArrowRight />
              </button>
            </form>
          ) : (
            <div className="or-result">
              {sheet === 'done' ? (
                <span className="or-success">
                  <Check />
                </span>
              ) : (
                <TransactionIcon mark={receipt.mark} />
              )}
              <strong>
                {receipt.cents > 0 ? '+' : '-'}
                {money(Math.abs(receipt.cents))}
              </strong>
              <p>{receipt.name}</p>
              <dl className="or-receipt">
                <div>
                  <dt>Status</dt>
                  <dd>Completed</dd>
                </div>
                <div>
                  <dt>Account</dt>
                  <dd>Orbit / 4829</dd>
                </div>
              </dl>
              <button className="or-confirm" onClick={() => setSheet(null)}>
                Done <Check />
              </button>
            </div>
          )}
        </PhoneSheet>
      )}
    </div>
  );
}
