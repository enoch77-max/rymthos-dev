import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Plus } from 'lucide-react';
import type { Currency } from '../../types';
import type { LandingPage } from '../../content/landingPages';
import type { FormBriefPayload } from '../../utils/calculatorBrief';
import { budgetForUsd, money } from '../../data/builder';
import { PROJECTS } from '../../data/projects';
import { CurrencySwitch } from '../ui/Studio';
import AiStudio from '../sections/AiStudio';
import Offers from '../sections/Offers';
import ToolPreview from '../sections/ToolPreview';

const TOPICS = {
  website: { name: 'Website', art: '/images/mouse.webp' },
  mobile: { name: 'Mobile App', art: '/images/phone.webp' },
  ai: { name: 'AI System', art: '/images/robot.webp' },
  store: { name: 'E-Commerce', art: '/images/shop.webp' },
};

interface Props {
  page: LandingPage;
  currency: Currency;
  onCurrencyChange: (value: Currency) => void;
  onContact: (brief: FormBriefPayload) => void;
}

export default function LandingPageView({ page, currency, onCurrencyChange, onContact }: Props) {
  const project = PROJECTS.find((item) => item.path === page.path);
  const kind =
    page.path.includes('flutter') || page.path.endsWith('salah-companion')
      ? 'mobile'
      : page.formType === 'AI System'
        ? 'ai'
        : page.formType === 'E-Commerce'
          ? 'store'
          : 'website';
  const { price } = page;
  const cost = price && money(price.usd, price.bdt, currency);
  const guide = page.kind === 'guide';
  const label = guide ? (kind === 'mobile' ? 'Flutter app costs' : 'Website costs') : page.eyebrow;
  const words = label.split(' ');
  const name = project?.title ?? label;
  const enquire = () =>
    onContact({
      type: project && kind === 'website' ? 'Web App' : TOPICS[kind].name,
      budget: price ? budgetForUsd(price.usd) : 'Not sure yet',
      message: project
        ? `I read the ${name} case study and would like to discuss a similar project. My goal is: `
        : `I'm interested in ${name.toLowerCase()}${price ? `, starting with the ${price.label} package` : ''}. My project is: `,
    });

  return (
    <article className="article">
      <header className={`article-header topic-${kind} ${project ? 'case-cover' : ''}`}>
        <img
          className="article-art"
          src={project?.cover ?? TOPICS[kind].art}
          alt={project?.alt ?? ''}
          width="1200"
          height="900"
        />
        <div className="shell">
          <Link className="back-link" to={project ? '/#work' : '/services'}>
            <ArrowLeft /> {project ? 'Selected work' : 'All services'}
          </Link>
          <h1 className="page-title">
            {project ? (
              project.title
            ) : (
              <>
                {words.slice(0, -1).join(' ')}{' '}
                <em className="accent-type">{words[words.length - 1]}</em>
              </>
            )}
          </h1>
          <p>{project?.summary ?? page.intro}</p>
          <div className="article-actions">
            {project ? (
              page.external?.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={index ? 'inline-action' : 'button button-small'}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} <ArrowUpRight />
                </a>
              ))
            ) : (
              <>
                <Link to={`/builder?kind=${kind}`} className="button button-small">
                  Get an estimate <ArrowUpRight />
                </Link>
                <button type="button" className="inline-action" onClick={enquire}>
                  Discuss your project <ArrowUpRight />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="shell article-grid">
        <div className="article-body">
          {project && <p className="article-intro">{page.intro}</p>}
          {page.path === '/services/website-development' && <Offers currency={currency} />}
          {page.path === '/services/ai-automation' && <AiStudio currency={currency} />}
          {page.path === '/work/100toolcrate' && <ToolPreview />}
          {page.sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`section-${index}`}>
              <h2 id={`section-${index}`}>{section.title}</h2>
              {section.paragraphs?.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {section.bullets && (
                <ul className="article-points">
                  {section.bullets.map((item) => (
                    <li key={item}>
                      <Check size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div
                  className="table-region"
                  tabIndex={0}
                  role="region"
                  aria-label={`${section.title} table`}
                >
                  <table>
                    <thead>
                      <tr>
                        {section.table.head.map((heading) => (
                          <th scope="col" key={heading}>
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((value, i) => (
                            <td key={i}>{value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
          <section className="faq">
            <h2>Common questions</h2>
            <div className="folds">
              {page.faqs.map(([question, answer]) => (
                <details key={question} className="fold" name="topic-questions">
                  <summary>
                    {question}
                    <Plus />
                  </summary>
                  <p className="fold-panel">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <aside className="article-info">
          <h2 className="mono">
            {project ? 'Project details' : guide ? 'Quick reference' : 'Starting package'}
          </h2>
          <dl>
            {page.facts.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{key === 'From' && cost ? cost : value}</dd>
              </div>
            ))}
          </dl>
          {price && (
            <>
              <p>
                <strong>{price.label}.</strong> {price.note}
              </p>
              <CurrencySwitch currency={currency} onChange={onCurrencyChange} />
            </>
          )}
          {page.path === '/work/salah-companion' && (
            <img
              src="/salah-companion-preview.png"
              width="600"
              height="617"
              loading="lazy"
              alt="Salah Companion's Google Play listing"
            />
          )}
          <nav aria-label="Related pages" className="related">
            <h2 className="mono">Related reading</h2>
            {page.related.map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
                <ArrowUpRight />
              </Link>
            ))}
          </nav>
        </aside>
      </div>
      <footer className="shell article-end">
        <div className="flex items-center gap-4">
          <img
            className="size-14 rounded-full object-cover"
            loading="lazy"
            src="/photo.jpg"
            alt=""
            width="64"
            height="64"
          />
          <div>
            <strong>Md. Billal Hossain</strong>
            <p>Founder &amp; Lead Engineer</p>
          </div>
        </div>
        <button className="button button-small" type="button" onClick={enquire}>
          Discuss your project <ArrowUpRight />
        </button>
      </footer>
    </article>
  );
}
