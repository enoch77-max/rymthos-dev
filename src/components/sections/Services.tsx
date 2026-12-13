import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';

const SERVICES = [
  {
    id: 'offers',
    title: 'Custom websites',
    copy: 'A launch page, a portfolio, or a full company site. We design around what your visitors need to do, from booking a table to asking for a quote.',
    href: '/services/website-development',
    link: 'Website development',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile apps',
    copy: 'We build Android and iOS apps in Flutter, including offline access, account sign-in, testing on real devices, and help with store submission.',
    href: '/services/flutter-app-development',
    link: 'Mobile development',
  },
  {
    id: 'ecommerce',
    title: 'Online stores',
    copy: 'Let customers shop, pay, and track orders. Manage inventory and fulfillment from your own dashboard, with local or international payment options.',
    href: '/services/ecommerce-development',
    link: 'E-commerce development',
  },
  {
    id: 'web-apps',
    title: 'Web apps & SaaS',
    copy: 'From a client portal to a subscription product, we start with one complete user journey. We build the interface, database, and permissions together.',
    href: '/builder?kind=webapp',
    link: 'Plan a web app',
  },
  {
    id: 'ai-studio',
    title: 'AI & automation',
    copy: 'Turn a recurring task into a workflow. An assistant can answer customer questions, book appointments, or draft follow-ups for your team to approve.',
    href: '/services/ai-automation#examples',
    link: 'See AI examples',
  },
];

export default function Services() {
  const { hash } = useLocation();
  const [open, setOpen] = useState(SERVICES[0].id);
  useEffect(() => {
    const target = hash.slice(1);
    if (SERVICES.some((service) => service.id === target)) setOpen(target);
  }, [hash]);

  return (
    <section id="services" className="services-home sec" aria-labelledby="services-title">
      <img
        className="mouse-art"
        src="/images/mouse.webp"
        alt=""
        loading="lazy"
        width="1200"
        height="900"
      />
      <div className="shell split">
        <div className="split-heading">
          <h2 className="title" id="services-title">
            Our <span className="pixel">services</span>
          </h2>
          <Link className="inline-action" to="/services">
            All services &amp; add-ons <ArrowUpRight />
          </Link>
        </div>
        <div className="folds">
          {SERVICES.map((item, index) => (
            <div className="fold" key={item.id} id={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open === item.id}
                  aria-controls={`more-${item.id}`}
                  onClick={() => setOpen(open === item.id ? '' : item.id)}
                >
                  <span className="mono">0{index + 1}</span>
                  {item.title}
                  <Plus />
                </button>
              </h3>
              <div className="fold-panel" id={`more-${item.id}`} hidden={open !== item.id}>
                <p className="body-copy">{item.copy}</p>
                <Link to={item.href} className="inline-action">
                  {item.link} <ArrowUpRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
