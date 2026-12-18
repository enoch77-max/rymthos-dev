import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, Plus, Search, X } from 'lucide-react';
import {
  allServices,
  serviceCategories,
  type ServiceAddon,
  type ServiceItem,
} from '../../data/servicesData';
import { budgetForUsd, money, SERVICE_KIND_BY_CATEGORY } from '../../data/builder';
import { LANDING_PAGES } from '../../content/landingPages';
import type { Currency } from '../../types';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { CurrencySwitch } from '../ui/Studio';
import HostingBlock from '../estimator/HostingBlock';

interface Props {
  currency: Currency;
  onCurrencyChange: (value: Currency) => void;
  onContact: (brief: FormBriefPayload) => void;
}

const TIERS: Record<string, string> = {
  'ai-workflows': 'autopilot',
  'ai-voice-agents': 'receptionist',
  'website-revamp': 'revamp',
};

function filterService(item: ServiceItem, category: string, query: string) {
  if (category !== 'All' && item.category !== category) return false;
  const text = [
    item.title,
    item.shortDesc,
    item.category,
    item.code,
    ...item.stack,
    ...item.deliverables,
    ...item.addons.flatMap((addon) => [addon.name, addon.desc, addon.code]),
  ];
  return text.some((line) => line.toLowerCase().includes(query.trim().toLowerCase()));
}

interface EntryProps {
  service: ServiceItem;
  display: (price: ServiceAddon['price']) => string;
  selection: ServiceAddon[];
  toggle: (option: ServiceAddon) => void;
}

function ServiceEntry({ service, display, selection, toggle }: EntryProps) {
  const [expanded, setExpanded] = useState(false);
  const tier = TIERS[service.id];
  const kind = SERVICE_KIND_BY_CATEGORY[service.category];
  const count = service.addons.filter((addon) => selection.includes(addon)).length;

  return (
    <article className="catalog-entry" id={`svc-${service.id}`}>
      <div className="catalog-line">
        <div className="catalog-meta mono">
          {service.category}
          <span>{service.timeline}</span>
        </div>
        <div className="catalog-body">
          <h2>{service.title}</h2>
          <p className="body-copy">{service.fullDesc}</p>
          <button
            className="catalog-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={service.id}
            onClick={() => setExpanded(!expanded)}
          >
            <Plus size={18} /> Details &amp; add-ons (
            {count ? `${count} selected` : service.addons.length})
          </button>
        </div>
        <div className="catalog-cost">
          <div>
            From <strong>{display(service.startingPrice)}</strong>
          </div>
          <Link
            className="inline-action"
            to={`/builder?kind=${kind}${tier ? `&tier=${tier}` : ''}`}
          >
            Price in builder <ArrowUpRight />
          </Link>
        </div>
      </div>
      <div className="catalog-more" id={service.id} hidden={!expanded}>
        <div>
          <h3>What&apos;s included</h3>
          <ul>
            {service.deliverables.map((line) => (
              <li key={line}>
                <Check size={16} />
                {line}
              </li>
            ))}
          </ul>
          <p>{service.stack.join(', ')}</p>
        </div>
        <div>
          <h3>Optional add-ons</h3>
          {service.addons.map((addon) => {
            const on = selection.includes(addon);
            return (
              <button
                key={addon.id}
                type="button"
                className="catalog-option"
                aria-pressed={on}
                onClick={() => toggle(addon)}
              >
                <span className="check-square">{on && <Check size={15} />}</span>
                <span>
                  <strong>{addon.name}</strong>
                  <small>{addon.desc}</small>
                  <small>{addon.deliveryTime}</small>
                </span>
                <b>+{display(addon.price)}</b>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export default function ServicesPage({ currency, onCurrencyChange, onContact }: Props) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selection, setSelection] = useState<ServiceAddon[]>([]);
  const services = allServices.filter((item) => filterService(item, category, query));
  const display = ({ usd, bdt }: ServiceAddon['price']) => money(usd, bdt, currency);
  const total = selection.reduce(
    (sum, { price }) => ({ usd: sum.usd + price.usd, bdt: sum.bdt + price.bdt }),
    { usd: 0, bdt: 0 }
  );
  const toggle = (choice: ServiceAddon) => {
    setSelection((list) =>
      list.includes(choice) ? list.filter((item) => item !== choice) : [...list, choice]
    );
  };
  const addToBrief = () => {
    const owners = allServices.filter((svc) =>
      svc.addons.some((addon) => selection.includes(addon))
    );
    const categories = new Set(owners.map((svc) => svc.category));
    const category = owners[0].category;
    const type =
      categories.size > 1
        ? 'Other'
        : category === 'Mobile Apps'
          ? 'Mobile App'
          : category === 'AI & Automation'
            ? 'AI System'
            : category === 'E-Commerce & POS'
              ? 'E-Commerce'
              : 'Website';
    const options = selection.map(
      (choice) => `${choice.name} (${choice.code}): ${display(choice.price)}`
    );
    onContact({
      type,
      budget: budgetForUsd(
        total.usd + owners.reduce((sum, item) => sum + item.startingPrice.usd, 0)
      ),
      message: `Please include these add-ons in my quote:\n${options.join('\n')}\n\nAdd-ons total: ${display(total)}.\nMy project: `,
    });
  };

  return (
    <div className="catalog">
      <header className="page-sky">
        <div className="shell">
          <Link className="back-link" to="/#services">
            <ArrowLeft /> Back to the studio
          </Link>
          <h1 className="page-title">
            Services <em className="accent-type">&amp; add-ons</em>
          </h1>
          <p className="body-copy">
            Compare starting prices, explore what&apos;s included, and add extras to your project
            brief.
          </p>
        </div>
      </header>
      <div className="shell">
        <div className="catalog-tools">
          <div className="catalog-search">
            <Search size={20} />
            <input
              type="search"
              aria-label="Search services"
              placeholder="Search services and add-ons"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery('')}>
                <X size={18} />
              </button>
            )}
          </div>
          <div className="catalog-filter">
            <select
              aria-label="Service category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {serviceCategories.map((name) => (
                <option key={name} value={name}>
                  {name === 'All' ? 'All categories' : name}
                </option>
              ))}
            </select>
            <ChevronDown size={17} />
          </div>
          <CurrencySwitch currency={currency} onChange={onCurrencyChange} />
        </div>
        <p role="status" className="sr-only">
          {services.length} services found
        </p>
        {services.map((service) => (
          <ServiceEntry key={service.id} {...{ service, display, selection, toggle }} />
        ))}
        {!services.length && (
          <div className="catalog-empty">
            <h2>No matching services</h2>
            <button
              type="button"
              className="inline-action"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
      <HostingBlock currency={currency} />
      <nav className="shell sec reading" aria-labelledby="resources">
        <h2 id="resources" className="title">
          Further <em className="accent-type">reading</em>
        </h2>
        <div>
          {LANDING_PAGES.map((page) => (
            <Link key={page.path} to={page.path}>
              {page.kind === 'case-study' ? page.title.split(':')[0] : page.eyebrow}
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </nav>
      {selection.length > 0 && (
        <div className="selection-bar">
          <div className="shell">
            <span aria-live="polite">
              {selection.length} add-on{selection.length === 1 ? '' : 's'}{' '}
              <strong>+{display(total)}</strong>
            </span>
            <button type="button" onClick={() => setSelection([])}>
              Clear
            </button>
            <button type="button" className="button button-small button-light" onClick={addToBrief}>
              Add to brief <ArrowUpRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
