import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Dumbbell,
  MessageCircle,
  Scissors,
  Send,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  BUSINESSES,
  cleanName,
  fill,
  getBusiness,
  NAME_LIMIT,
  type BusinessId,
  type BusinessProfile,
} from '../../data/businesses';
import { money } from '../../data/builder';
import type { Currency } from '../../types';
import { Reveal } from '../ui/Studio';

const ICONS: Record<BusinessId, typeof UtensilsCrossed> = {
  restaurant: UtensilsCrossed,
  salon: Scissors,
  clinic: Stethoscope,
  boutique: ShoppingBag,
  fitness: Dumbbell,
  consultancy: Briefcase,
};

interface Booking {
  who: string;
  what: string;
  status: string;
}

function slugify(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 24) || 'yourbusiness'
  );
}

/* ---------------------------------------------------------------------------
   Controls: pick a business type, type a name
--------------------------------------------------------------------------- */

function Controls({
  business,
  typedName,
  onType,
  onName,
  compact,
}: {
  business: BusinessProfile;
  typedName: string;
  onType: (id: BusinessId) => void;
  onName: (value: string) => void;
  compact?: boolean;
}) {
  return (
    <div className="bz-controls">
      {compact ? (
        <label className="bz-name">
          <span>Business type</span>
          <span className="bz-name-field">
            <select
              value={business.id}
              onChange={(event) => onType(event.target.value as BusinessId)}
            >
              {BUSINESSES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden="true" />
          </span>
        </label>
      ) : (
        <div className="bz-types" role="group" aria-label="Choose your type of business">
          {BUSINESSES.map((item) => {
            const Icon = ICONS[item.id];
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={business.id === item.id}
                onClick={() => onType(item.id)}
              >
                <Icon aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
      <label className="bz-name">
        <span>Your business name</span>
        <span className="bz-name-field">
          <input
            aria-label="Your business name"
            value={typedName}
            maxLength={NAME_LIMIT}
            onChange={(event) => onName(cleanName(event.target.value))}
            placeholder={business.defaultName}
            autoComplete="organization"
          />
          {typedName && (
            <button type="button" aria-label="Clear name" onClick={() => onName('')}>
              <X aria-hidden="true" />
            </button>
          )}
        </span>
      </label>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Piece 1: the website
--------------------------------------------------------------------------- */

function Website({
  business,
  name,
  onBook,
}: {
  business: BusinessProfile;
  name: string;
  onBook: () => void;
}) {
  const { web } = business;
  return (
    <div className="bz-site" key={business.id}>
      <div className="bz-site-nav">
        <strong className={business.serif ? 'is-serif' : ''} title={name}>
          {name}
        </strong>
        <button type="button" className="bz-site-navcta" onClick={onBook}>
          {web.cta}
        </button>
      </div>
      <div className="bz-site-hero">
        <img
          src={business.photo}
          alt={business.photoAlt}
          width="1600"
          height="1000"
          loading="lazy"
        />
        <div className="bz-site-copy">
          <p className="bz-site-hours">
            <Clock aria-hidden="true" /> {web.hours}
          </p>
          <h4 className={business.serif ? 'is-serif' : ''}>{web.headline}</h4>
          <p>{web.sub}</p>
          <div className="bz-site-actions">
            <button type="button" className="bz-site-cta" onClick={onBook}>
              {web.cta} <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <ul className="bz-site-strip">
        {web.highlights.map((item) => (
          <li key={item}>
            <Check aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Piece 2: the customers' app
--------------------------------------------------------------------------- */

function App({
  business,
  name,
  onConfirm,
  reset,
}: {
  business: BusinessProfile;
  name: string;
  onConfirm: (booking: Booking) => void;
  reset: number;
}) {
  const { app } = business;
  const [item, setItem] = useState(0);
  const [slot, setSlot] = useState(1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setItem(0);
    setSlot(1);
    setDone(false);
  }, [reset]);

  const confirm = () => {
    setDone(true);
    onConfirm({
      who: 'You',
      what: `${app.items[item].name} · ${app.slots[slot]}`,
      status: 'Just now',
    });
  };

  return (
    <div className="bz-phone">
      <div
        className="bz-phone-screen"
        style={
          {
            '--bz-accent': business.palette.accent,
            '--bz-accent-ink': business.palette.accentInk,
          } as CSSProperties
        }
      >
        <div className="bz-phone-bar">
          <span>9:41</span>
          <i aria-hidden="true" />
        </div>
        <header className="bz-phone-head">
          <strong className={business.serif ? 'is-serif' : ''} title={name}>
            {name}
          </strong>
          <span>
            <Bell aria-hidden="true" />
          </span>
        </header>
        {done ? (
          <div className="bz-phone-done">
            <span>
              <Check aria-hidden="true" />
            </span>
            <h5>{app.confirmed}</h5>
            <p className="bz-phone-summary">
              {app.items[item].name}
              <br />
              {app.whenLabel}, {app.slots[slot]}
            </p>
            <p>{app.reminder}</p>
            <button type="button" onClick={() => setDone(false)}>
              Book another
            </button>
          </div>
        ) : (
          <div className="bz-phone-body">
            <h5>{app.title}</h5>
            <p className="bz-phone-label">{app.itemsLabel}</p>
            <ul className="bz-phone-items">
              {app.items.map((option, index) => (
                <li key={option.name}>
                  <button
                    type="button"
                    aria-pressed={item === index}
                    onClick={() => setItem(index)}
                  >
                    <span>
                      <b>{option.name}</b>
                      <small>{option.detail}</small>
                    </span>
                    <em>{option.price}</em>
                  </button>
                </li>
              ))}
            </ul>
            <p className="bz-phone-label">{app.whenLabel}</p>
            <div className="bz-phone-slots" role="group" aria-label={app.whenLabel}>
              {app.slots.map((time, index) => (
                <button
                  key={time}
                  type="button"
                  aria-pressed={slot === index}
                  onClick={() => setSlot(index)}
                >
                  {time}
                </button>
              ))}
            </div>
            <button type="button" className="bz-phone-cta" onClick={confirm}>
              {app.confirm} <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Piece 3: the AI assistant
--------------------------------------------------------------------------- */

function Assistant({
  business,
  name,
  reset,
}: {
  business: BusinessProfile;
  name: string;
  reset: number;
}) {
  const { assistant } = business;
  const [active, setActive] = useState(0);
  const [thinking, setThinking] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setActive(0);
    setThinking(false);
  }, [reset]);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    []
  );

  const ask = (index: number) => {
    if (index === active && !thinking) return;
    if (timer.current) window.clearTimeout(timer.current);
    setActive(index);
    setThinking(true);
    timer.current = window.setTimeout(() => setThinking(false), 650);
  };

  const current = assistant.questions[active];

  return (
    <div className="bz-chat">
      <header className="bz-chat-head">
        <span className="bz-chat-avatar" aria-hidden="true">
          {name.slice(0, 1)}
        </span>
        <div>
          <strong>{name}</strong>
          <small>
            <i aria-hidden="true" /> Replies in seconds, 24 hours a day
          </small>
        </div>
      </header>
      <div className="bz-chat-thread" aria-live="polite">
        <div className="bz-chat-msg bz-chat-msg--customer">
          <span className="bz-chat-who" aria-hidden="true">
            {assistant.customer.slice(0, 1)}
          </span>
          <p>{current.ask}</p>
        </div>
        <div className="bz-chat-msg bz-chat-msg--reply">
          <span className="bz-chat-who bz-chat-who--brand" aria-hidden="true">
            <Sparkles />
          </span>
          {thinking ? (
            <p className="bz-chat-typing" aria-label="Assistant is replying">
              <i />
              <i />
              <i />
            </p>
          ) : (
            <div>
              <p>{fill(current.reply, name)}</p>
              <small>
                <CheckCircle2 aria-hidden="true" /> {current.outcome}
              </small>
            </div>
          )}
        </div>
      </div>
      <div className="bz-chat-suggest">
        <span>Try another question</span>
        <div>
          {assistant.questions.map((question, index) => (
            <button
              key={question.ask}
              type="button"
              aria-pressed={active === index}
              onClick={() => ask(index)}
            >
              {question.ask.length > 44 ? `${question.ask.slice(0, 42).trim()}…` : question.ask}
            </button>
          ))}
        </div>
      </div>
      <div className="bz-chat-input" aria-hidden="true">
        <span>Message {name}…</span>
        <i>
          <Send />
        </i>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Piece 4: the owner's dashboard
--------------------------------------------------------------------------- */

function Dashboard({
  business,
  name,
  bookings,
}: {
  business: BusinessProfile;
  name: string;
  bookings: Booking[];
}) {
  const { dash } = business;
  const [range, setRange] = useState<'today' | 'week'>('today');
  const rows = [
    ...bookings.map(
      (booking) => [booking.who, booking.what, booking.status] as [string, string, string]
    ),
    ...dash.rows,
  ].slice(0, 5);

  return (
    <div className="bz-dash">
      <header className="bz-dash-head">
        <div>
          <p>{fill(dash.greeting, name)}</p>
          <h5>{range === 'today' ? 'Everything is on track.' : 'A strong week so far.'}</h5>
        </div>
        <div className="bz-dash-range" role="group" aria-label="Time range">
          <button type="button" aria-pressed={range === 'today'} onClick={() => setRange('today')}>
            Today
          </button>
          <button type="button" aria-pressed={range === 'week'} onClick={() => setRange('week')}>
            This week
          </button>
        </div>
      </header>
      <div className="bz-dash-metrics">
        {dash.metrics[range].map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="bz-dash-grid">
        <section aria-label={dash.listTitle}>
          <h6>{dash.listTitle}</h6>
          <ul>
            {rows.map(([who, what, status], index) => (
              <li key={`${who}-${what}`} className={index === 0 && bookings.length ? 'is-new' : ''}>
                <span className="bz-dash-dot" aria-hidden="true" />
                <span>
                  <b>{who}</b>
                  <small>{what}</small>
                </span>
                <em>{status}</em>
              </li>
            ))}
          </ul>
          {bookings.length > 0 && (
            <p className="bz-dash-note">
              <CheckCircle2 aria-hidden="true" /> The booking you just made in the app has landed
              here.
            </p>
          )}
        </section>
        <aside className="bz-dash-assistant">
          <span>
            <MessageCircle aria-hidden="true" />
          </span>
          <h6>Your assistant today</h6>
          <p>{dash.assistantLine}</p>
        </aside>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   The studio: shared state, URL sync, layout
--------------------------------------------------------------------------- */

export default function BusinessStudio({
  compact = false,
  currency = 'USD',
}: {
  compact?: boolean;
  currency?: Currency;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [initial] = useState(() => new URLSearchParams(location.search));
  const [ready, setReady] = useState(false);
  const [typeId, setTypeId] = useState<BusinessId>(BUSINESSES[0].id);
  const [typedName, setTypedName] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reset, setReset] = useState(0);
  const appRef = useRef<HTMLDivElement>(null);

  const business = getBusiness(typeId);
  const name = typedName.trim() || business.defaultName;

  useEffect(() => {
    setTypeId(getBusiness(initial.get('type')).id);
    setTypedName(cleanName(initial.get('name') ?? ''));
    setReady(true);
  }, [initial]);

  // Keep the page URL shareable, without polluting history.
  useEffect(() => {
    if (compact || !ready) return;
    const next = new URLSearchParams();
    if (typeId !== BUSINESSES[0].id) next.set('type', typeId);
    if (typedName.trim()) next.set('name', typedName.trim());
    const search = next.toString() ? `?${next}` : '';
    if (search !== location.search) {
      navigate({ pathname: location.pathname, search, hash: location.hash }, { replace: true });
    }
  }, [
    compact,
    ready,
    typeId,
    typedName,
    location.pathname,
    location.search,
    location.hash,
    navigate,
  ]);

  const chooseType = (id: BusinessId) => {
    if (id === typeId) return;
    setTypeId(id);
    setBookings([]);
    setReset((value) => value + 1);
  };

  const style = {
    '--bz-ink': business.palette.ink,
    '--bz-accent': business.palette.accent,
    '--bz-accent-ink': business.palette.accentInk,
    '--bz-soft': business.palette.soft,
    '--bz-paper': business.palette.paper,
  } as CSSProperties;

  const query = `?type=${typeId}${typedName.trim() ? `&name=${encodeURIComponent(typedName.trim())}` : ''}`;
  const builderLink = `/builder?kind=${business.kind}`;

  const scrollToApp = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    appRef.current?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
  };

  if (compact) {
    return (
      <div className="bz bz--compact" style={style}>
        <div className="yb-head">
          <Reveal>
            <h2 id="yb-title" className="title">
              See yours <em className="accent-type">built</em>
            </h2>
            <p className="body-copy">
              Enter your business name to preview a website, then try the app, AI assistant, and
              dashboard.
            </p>
          </Reveal>
          <Controls
            compact
            business={business}
            typedName={typedName}
            onType={chooseType}
            onName={setTypedName}
          />
        </div>
        <Reveal className="bz-frame">
          <div className="bz-frame-bar">
            <span className="bz-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="bz-url">{slugify(name)}.com</span>
          </div>
          <Website
            business={business}
            name={name}
            onBook={() => navigate(`/your-business${query}#app`)}
          />
        </Reveal>
        <Link className="button" to={`/your-business${query}`}>
          Try the full demo <ArrowUpRight />
        </Link>
      </div>
    );
  }

  return (
    <div className="bz" style={style}>
      <div className="bz-sticky">
        <div className="shell">
          <Controls
            business={business}
            typedName={typedName}
            onType={chooseType}
            onName={setTypedName}
          />
        </div>
      </div>

      <section className="bz-piece" id="website" aria-labelledby="bz-website-title">
        <div className="shell">
          <header className="bz-piece-head">
            <span className="bz-step">1</span>
            <div>
              <h3 id="bz-website-title">Your website</h3>
              <p>
                The first thing customers see. It should make the next step obvious:{' '}
                {business.web.cta.toLowerCase()}.
              </p>
            </div>
          </header>
          <div className="bz-frame">
            <div className="bz-frame-bar">
              <span className="bz-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="bz-url">{slugify(name)}.com</span>
              <span className="bz-live">
                <i aria-hidden="true" /> Live preview
              </span>
            </div>
            <Website business={business} name={name} onBook={scrollToApp} />
          </div>
        </div>
      </section>

      <section className="bz-piece bz-piece--pair" id="app" aria-labelledby="bz-app-title">
        <div className="shell">
          <div className="bz-pair">
            <div ref={appRef} className="bz-app-pane">
              <header className="bz-piece-head">
                <span className="bz-step">2</span>
                <div>
                  <h3 id="bz-app-title">Your customers’ app</h3>
                  <p>
                    No phone calls, no waiting for a reply. Make a booking here and watch it appear
                    on your dashboard below.
                  </p>
                </div>
              </header>
              <App
                business={business}
                name={name}
                reset={reset}
                onConfirm={(booking) => setBookings((list) => [booking, ...list].slice(0, 2))}
              />
            </div>
            <div id="assistant">
              <header className="bz-piece-head">
                <span className="bz-step">3</span>
                <div>
                  <h3 id="bz-assistant-title">Your AI assistant</h3>
                  <p>
                    It knows your hours, prices and policies, and it never leaves a customer waiting
                    overnight.
                  </p>
                </div>
              </header>
              <Assistant business={business} name={name} reset={reset} />
            </div>
          </div>
        </div>
      </section>

      <section className="bz-piece" id="dashboard" aria-labelledby="bz-dash-title">
        <div className="shell">
          <header className="bz-piece-head">
            <span className="bz-step">4</span>
            <div>
              <h3 id="bz-dash-title">Your dashboard</h3>
              <p>
                What you open in the morning. Everything above feeds into it, so you always know
                where things stand.
              </p>
            </div>
          </header>
          <div className="bz-frame bz-frame--dash">
            <div className="bz-frame-bar">
              <span className="bz-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="bz-url">manage.{slugify(name)}.com</span>
              <span className="bz-live">
                <i aria-hidden="true" /> Owner view
              </span>
            </div>
            <Dashboard business={business} name={name} bookings={bookings} />
          </div>
        </div>
      </section>

      <section className="bz-summary" aria-labelledby="bz-summary-title">
        <div className="shell">
          <div className="bz-summary-grid">
            <div>
              <h3 id="bz-summary-title">
                For a {business.label.toLowerCase()} like {name}, we would start here.
              </h3>
              <p>
                Most {business.label.toLowerCase()} owners begin with one piece and add the rest as
                the business grows. Everything is built to fit together, so nothing you buy now is
                wasted later.
              </p>
            </div>
            <ul className="bz-summary-list">
              <li>
                <span>Start with</span>
                <b>
                  {business.kind === 'store'
                    ? 'Your online store'
                    : business.kind === 'mobile'
                      ? 'Your booking app'
                      : business.kind === 'webapp'
                        ? 'Your portal and dashboard'
                        : 'Your website'}
                </b>
                <em>from {money(business.from.usd, business.from.bdt, currency)}</em>
              </li>
              <li>
                <span>Add when ready</span>
                <b>Your AI assistant</b>
                <em>from {money(200, 23000, currency)}</em>
              </li>
              <li>
                <span>Always included</span>
                <b>
                  A fixed price in writing, a live preview before the balance, and full ownership
                </b>
              </li>
            </ul>
          </div>
          <div className="bz-summary-actions">
            <Link className="button" to={builderLink}>
              Get a price for {name} <ArrowUpRight />
            </Link>
            <Link className="inline-action" to="/#contact">
              Or just tell us about your business <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
