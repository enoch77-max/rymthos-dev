import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Soundscape from '../fx/Soundscape';
import Scout from '../fx/Scout';

// Use deterministic positions so the server and the hydrated sky are identical.
const motes = Array.from({ length: 23 }, (_, n) => ({
  left: `${(n * 21.7) % 100}%`,
  bottom: `${(n * 15.77) % 28}%`,
  animationDelay: `${-n * 1.1}s`,
  animationDuration: `${6 + (n % 5)}s`,
}));

export default function Hero() {
  const scene = useRef<HTMLElement>(null);
  const visible = useInView(scene, { initial: true });
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const still = paused || !!reduced;
  const { scrollYProgress } = useScroll({ target: scene, offset: ['start start', 'end start'] });
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const flightY = useTransform(scrollYProgress, [0, 1], ['0%', '-34%']);

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="studio-name"
      ref={scene}
      data-still={still || !visible}
    >
      <motion.div className="valley" aria-hidden="true" style={{ y: still ? 0 : skyY }}>
        <picture>
          <source
            media="(max-width: 720px) and (max-aspect-ratio: 4/3)"
            srcSet="/images/valley-small.webp"
          />
          <img src="/images/valley.webp" alt="" fetchPriority="high" width="2048" height="1152" />
        </picture>
        <div className="night-sky" />
      </motion.div>
      <div className="motes" aria-hidden="true">
        {motes.map((style, n) => (
          <i style={style} key={n} />
        ))}
      </div>
      <div className="shell hero-stage">
        <div className="hero-copy">
          <p className="availability">
            <span aria-hidden="true" />
            Available for new projects
          </p>
          <h1 id="studio-name">
            Rymthos<span className="dot">.</span>
            <em>dev</em>
          </h1>
          <p className="hero-intro">
            An independent software studio building websites, mobile apps, and AI tools for growing
            businesses.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/builder">
              Start a project <ArrowUpRight />
            </Link>
            <Link className="button button-glass" to="/#work">
              View our work <ArrowDown />
            </Link>
          </div>
        </div>
        <motion.div className="scout-stage" style={{ y: still ? 0 : flightY }}>
          <Scout still={still || !visible} />
        </motion.div>
      </div>
      <div className="hero-bottom shell">
        <Link to="/#work" className="scroll-link">
          <span>
            <ArrowDown size={17} />
          </span>{' '}
          Scroll to explore
        </Link>
        <div className="scene-controls">
          <Soundscape />
          <button
            type="button"
            className="motion-toggle"
            aria-label={paused ? 'Play animation' : 'Pause animation'}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </div>
    </section>
  );
}
