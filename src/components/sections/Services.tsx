import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ServiceField from '../fx/ServiceField';
import Fold from '../ui/Fold';
import { Reveal } from '../ui/Studio';

const SERVICES = [
  {
    id: 'offers',
    figure: 'globe',
    title: 'Custom websites',
    copy: 'A launch page, a portfolio, or a full company site. We design around what your visitors need to do, from booking a table to asking for a quote.',
    href: '/services/website-development',
    link: 'Website development',
  },
  {
    id: 'mobile-apps',
    figure: 'phone',
    title: 'Mobile apps',
    copy: 'We build Android and iOS apps in Flutter, including offline access, account sign-in, testing on real devices, and help with store submission.',
    href: '/services/flutter-app-development',
    link: 'Mobile development',
  },
  {
    id: 'ecommerce',
    figure: 'bag',
    title: 'Online stores',
    copy: 'Let customers shop, pay, and track orders. Manage inventory and fulfillment from your own dashboard, with local or international payment options.',
    href: '/services/ecommerce-development',
    link: 'E-commerce development',
  },
  {
    id: 'web-apps',
    figure: 'layers',
    title: 'Web apps & SaaS',
    copy: 'From a client portal to a subscription product, we start with one complete user journey. We build the interface, database, and permissions together.',
    href: '/builder?kind=webapp',
    link: 'Plan a web app',
  },
  {
    id: 'ai-studio',
    figure: 'knot',
    title: 'AI & automation',
    copy: 'Turn a recurring task into a workflow. An assistant can answer customer questions, book appointments, or draft follow-ups for your team to approve.',
    href: '/services/ai-automation#examples',
    link: 'See AI examples',
  },
] as const;

export default function Services() {
  const { hash } = useLocation();
  const [open, setOpen] = useState<string>(SERVICES[0].id);
  const selected = SERVICES.find((item) => item.id === open);
  useEffect(() => {
    const target = hash.slice(1);
    if (SERVICES.some((service) => service.id === target)) setOpen(target);
  }, [hash]);

  return (
    <section id="services" className="services-home sec" aria-labelledby="services-title">
      <div className="shell split">
        <div className="split-heading">
          <Reveal>
            <h2 className="title" id="services-title">
              Our <em className="accent-type">services</em>
            </h2>
            <Link className="inline-action" to="/services">
              All services &amp; add-ons <ArrowUpRight />
            </Link>
          </Reveal>
          <ServiceField figure={selected?.figure || 'globe'} />
        </div>
        <div className="folds">
          {SERVICES.map((item, index) => (
            <Fold
              key={item.id}
              id={item.id}
              number={index + 1}
              title={item.title}
              open={open === item.id}
              onToggle={() => setOpen(open === item.id ? '' : item.id)}
            >
              <p className="body-copy">{item.copy}</p>
              <Link to={item.href} className="inline-action">
                {item.link} <ArrowUpRight />
              </Link>
            </Fold>
          ))}
        </div>
      </div>
    </section>
  );
}
