import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Currency } from '../../types';
import {
  DIRECT_DEPLOY_FEE_BDT,
  DIRECT_DEPLOY_FEE_USD,
  HOSTINGER_AFFILIATE_URL,
  HOSTINGER_VPS_PARTNER_ACTIVE,
  HOSTINGER_WEB_PARTNER_ACTIVE,
  HOSTINGER_VPS_URL,
  INFRA_PLANS,
  MANAGED_SERVICE_FEE_BDT,
  MANAGED_SERVICE_FEE_USD,
  money,
  money2,
  type InfraKind,
} from '../../data/estimate';

export default function HostingBlock({ currency }: { currency: Currency }) {
  const [kind, setKind] = useState<InfraKind>('shared');
  const shared = kind === 'shared';
  const partner = shared ? HOSTINGER_WEB_PARTNER_ACTIVE : HOSTINGER_VPS_PARTNER_ACTIVE;
  return (
    <section className="hosting sec" id="hosting">
      <div className="shell">
        <div className="intro-row">
          <h2 className="title">
            Hosting <em className="accent-type">options</em>
          </h2>
          <a
            className="inline-action"
            href={shared ? HOSTINGER_AFFILIATE_URL : HOSTINGER_VPS_URL}
            target="_blank"
            rel={partner ? 'sponsored noreferrer' : 'noreferrer'}
          >
            Visit Hostinger <ArrowUpRight />
          </a>
        </div>
        <div className="tabs" role="group" aria-label="Server type">
          <button type="button" aria-pressed={shared} onClick={() => setKind('shared')}>
            Web hosting
          </button>
          <button type="button" aria-pressed={!shared} onClick={() => setKind('vps')}>
            Cloud VPS
          </button>
        </div>
        {INFRA_PLANS.filter((p) => p.kind === kind).map((plan) => (
          <div className="host-line" key={plan.id}>
            <div>
              <h3>{plan.name}</h3>
              <p>{plan.bestFor}</p>
            </div>
            <p>{plan.specs.join(' / ')}</p>
            <div>
              <strong>{money2(plan.monthlyUsd, plan.monthlyBdt, currency)}/mo</strong>
              <p>{money(plan.monthlyUsd * 12, plan.monthlyBdt * 12, currency)} billed annually</p>
            </div>
            <Link
              to={`/builder?host=${plan.id}`}
              className="circle"
              aria-label={`Configure ${plan.name}`}
            >
              <ArrowUpRight />
            </Link>
          </div>
        ))}
        <div className="hosting-notes">
          <p>
            We can arrange hosting at the provider rate and manage setup and renewals for a one-time{' '}
            {money(MANAGED_SERVICE_FEE_USD[kind], MANAGED_SERVICE_FEE_BDT[kind], currency)}.
          </p>
          <p>
            Prefer to buy directly? We can deploy to your account for{' '}
            {money(DIRECT_DEPLOY_FEE_USD[kind], DIRECT_DEPLOY_FEE_BDT[kind], currency)}.
            {partner && ' We may earn a referral commission at no extra cost to you.'}
          </p>
        </div>
      </div>
    </section>
  );
}
