import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PixelDown } from '../ui/Studio';
import Soundscape from '../fx/Soundscape';

function Meadow() {
  const [hearts, setHearts] = useState(false);

  return (
    <div className="meadow">
      <img
        className="meadow-art"
        src="/images/meadow.webp"
        alt=""
        width="2048"
        height="1408"
        fetchPriority="high"
      />
      <button
        className="crt"
        type="button"
        aria-label="Give the smiling computer heart eyes"
        aria-pressed={hearts}
        onClick={() => setHearts((on) => !on)}
      >
        <img
          className="crt-eyes"
          src="/images/eyes.webp"
          alt=""
          width="400"
          height="356"
          fetchPriority="high"
        />
        {hearts && (
          <svg
            viewBox="0 0 400 356"
            aria-hidden="true"
            className="crt-hearts"
            preserveAspectRatio="none"
          >
            <g transform="rotate(-3 187 139) skewX(-6)" fill="currentColor">
              {[105, 219].map((x) => (
                <path
                  key={x}
                  transform={`translate(${x} 105) scale(7)`}
                  d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V1h1Z"
                />
              ))}
            </g>
          </svg>
        )}
      </button>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="studio-name">
      <div className="shell hero-copy">
        <p className="availability mono">
          <span aria-hidden="true" />
          Available for new projects
        </p>
        <h1 id="studio-name">
          Rymthos <span className="pixel">Dev</span>
        </h1>
        <p className="hero-intro">
          We build the websites, apps and AI assistants your business runs on — designed for owners,
          not engineers.
        </p>
        <div className="hero-actions">
          <Link className="button" to="/builder">
            Start a project <ArrowUpRight />
          </Link>
          <Link className="button button-glass" to="/your-business">
            See yours built <ArrowDown />
          </Link>
        </div>
      </div>
      <Meadow />
      <div className="hero-bottom shell mono">
        <Link to="/#work" className="scroll-link">
          <PixelDown />
          Scroll to explore
        </Link>
        <Soundscape />
      </div>
    </section>
  );
}
