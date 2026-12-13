import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Currency } from '../../types';
import { services } from '../../data/aiExamples';
import { AI_STUDIO_TO_TIER, money } from '../../data/builder';

export default function AiStudio({ currency }: { currency: Currency }) {
  const [service, setService] = useState(services[0]);
  const [example, setExample] = useState(0);
  const result = service.examples[example];
  const price = money(service.usd, service.bdt, currency);

  return (
    <section className="ai-example" id="examples" aria-labelledby="examples-title">
      <h2 id="examples-title">Example workflows</h2>
      <div className="tabs" role="group" aria-label="AI service">
        {services.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={service === item}
            onClick={() => {
              setService(item);
              setExample(0);
            }}
          >
            {item.short}
          </button>
        ))}
      </div>
      <div className="ai-example-content" key={service.id}>
        <h3>{service.name}</h3>
        <p>{service.summary}</p>
        <div className="example-picker" role="group" aria-label="Scenario">
          {service.examples.map(({ tab }, i) => (
            <button
              key={tab}
              type="button"
              aria-pressed={example === i}
              onClick={() => setExample(i)}
            >
              {tab}
            </button>
          ))}
        </div>
        <dl aria-live="polite">
          <dt className="mono">Input</dt>
          <dd>{result.input}</dd>
          <dt className="mono">Output</dt>
          <dd>{result.output}</dd>
        </dl>
        <small>{result.result}. Illustrative example only.</small>
        <Link
          className="inline-action"
          to={`/builder?kind=ai&tier=${AI_STUDIO_TO_TIER[service.id]}`}
        >
          Plan this workflow from {price} <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
