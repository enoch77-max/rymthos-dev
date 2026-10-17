import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowDown, Play, MessageCircle } from 'lucide-react';
import Counter from '../ui/Counter';
import founderPhoto from '../../assets/founder.jpg';

const WORDS = ['websites', 'mobile apps', 'e-commerce stores', 'AI products', 'brands'];

// the promises we rotate through the dossier, in our own words
const TICKS = [
  '7-day speed lock guarantee',
  'Fixed quote before we start',
  '30-day free defect fixes',
  'You own 100% of the code',
];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="reveal-mask">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className="reveal-word"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [ti, setTi] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTi((i) => (i + 1) % TICKS.length), 3000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % WORDS.length), 2800);
    return () => clearInterval(t);
  }, []);

  const go = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  const word = WORDS[idx];

  return (
    <section
      id="home"
      className="grid-paper relative min-h-[100svh] w-full max-w-full overflow-hidden pt-16"
    >
      <div className="t-label absolute top-28 right-5 hidden text-mut-2 [writing-mode:vertical-rl] lg:right-10 lg:block">
        RYMTHOS<span className="text-verm">®</span>DEV · EST. 2024
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-center px-5 pt-12 pb-24 lg:px-10 lg:pt-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* ===== Left: type ===== */}
          <div className="relative z-10 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <span className="t-label bg-ink px-2.5 py-1.5 text-paper">RYMTHOS DEV</span>
              <span className="t-label text-mut">
                Web · Mobile (Flutter/RN/Kotlin) · Full-Stack Backend
              </span>
            </motion.div>

            <h1 className="t-display text-[clamp(2.1rem,9.5vw,7.4rem)] text-ink sm:text-7xl md:text-8xl xl:text-[7.4rem]">
              <span className="block">
                <Reveal delay={0.15}>We build</Reveal>
              </span>
              <span className="relative block h-[1.15em] w-full max-w-full overflow-hidden contain-paint">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={idx}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`block leading-[1.05] text-verm ${
                      word.length > 13
                        ? 'text-[clamp(1.6rem,7.2vw,7.4rem)]'
                        : word.length > 9
                          ? 'text-[clamp(1.9rem,8.5vw,7.4rem)]'
                          : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="block">
                <Reveal delay={0.4}>that perform.</Reveal>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-8 max-w-lg text-base leading-relaxed text-mut lg:text-lg"
            >
              Custom web, mobile, and full-stack products engineered from scratch for your brand.
              Fast, secure, and built to turn visitors into revenue.{' '}
              <span className="font-semibold text-ink">No recycled templates. No shortcuts.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => go('#contact')}
                className="group hard-shadow-sm flex items-center gap-3 bg-ink py-2.5 pr-2 pl-6 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-verm"
              >
                Start a project
                <span className="flex h-9 w-9 items-center justify-center bg-paper text-ink transition-transform group-hover:rotate-45">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                onClick={() => go('#projects')}
                className="group flex items-center gap-3 border-2 border-ink px-6 py-3 text-sm font-semibold tracking-wide transition-colors hover:bg-ink hover:text-paper"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                View work
              </button>
            </motion.div>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go('#contact');
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="group mt-7 inline-flex items-center gap-2.5 text-sm text-mut transition-colors hover:text-verm"
            >
              <span className="flex h-8 w-8 items-center justify-center border-2 border-line-2 transition-colors group-hover:border-verm">
                <MessageCircle className="h-3.5 w-3.5" />
              </span>
              Prefer to talk first?{' '}
              <span className="underline decoration-verm/60 decoration-2 underline-offset-4 group-hover:decoration-verm">
                Tell us your vision
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.15 }}
              className="t-label mt-5 flex items-center gap-2 text-mut"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Free 30-min strategy call. No deposit, no obligation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="mt-12 flex flex-wrap gap-x-12 gap-y-6"
            >
              {[
                { v: <Counter to={15} suffix="+" />, l: 'Projects built' },
                { v: <Counter to={30} suffix="+" />, l: 'Technologies' },
                {
                  v: (
                    <span>
                      7–10<span className="text-verm">d</span>
                    </span>
                  ),
                  l: 'Sprint staging',
                },
              ].map((s, i) => (
                <div key={i} className="border-l-2 border-ink pl-4">
                  <div className="t-display text-4xl text-ink">{s.v}</div>
                  <div className="t-label mt-1 text-mut">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ===== Right: founder dossier — a personnel file, not a poster ===== */}
          <div className="relative flex lg:col-span-5 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="hard-shadow relative flex w-full flex-col border-2 border-ink bg-card"
            >
              {/* crop marks */}
              <span
                className="absolute -top-1.5 -left-1.5 h-3 w-3 border-t-2 border-l-2 border-ink"
                aria-hidden
              />
              <span
                className="absolute -top-1.5 -right-1.5 h-3 w-3 border-t-2 border-r-2 border-ink"
                aria-hidden
              />
              <span
                className="absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b-2 border-l-2 border-ink"
                aria-hidden
              />
              <span
                className="absolute -right-1.5 -bottom-1.5 h-3 w-3 border-r-2 border-b-2 border-ink"
                aria-hidden
              />

              {/* file header */}
              <div className="flex items-center justify-between border-b-2 border-ink bg-paper-2 px-5 py-3">
                <span className="t-label text-mut">A note from the founder</span>
                <span className="t-label text-ink">
                  RYMTHOS<span className="text-verm">®</span>DEV
                </span>
              </div>

              {/* identity row: photo left, name right */}
              <div className="flex items-start gap-5 p-5 lg:gap-6 lg:p-6">
                <div className="group relative shrink-0 self-start">
                  <span
                    className="absolute inset-0 translate-x-2 translate-y-2 bg-verm"
                    aria-hidden
                  />
                  <div className="relative w-28 overflow-hidden border-2 border-ink bg-ink lg:w-36">
                    <img
                      src={founderPhoto}
                      onError={(e) => {
                        const t = e.currentTarget as HTMLImageElement;
                        if (t.src !== '/photo.jpg') t.src = '/photo.jpg';
                      }}
                      alt="Md. Billal Hossain"
                      style={{ objectPosition: '50% 18%' }}
                      className="block aspect-[4/5] w-full object-cover contrast-110 grayscale transition-all duration-700 group-hover:grayscale-0"
                    />
                  </div>
                  <span className="t-label absolute -bottom-3 left-1/2 -translate-x-1/2 bg-ink px-2 py-0.5 whitespace-nowrap text-paper">
                    Founder
                  </span>
                </div>

                <div className="flex min-w-0 flex-col justify-center">
                  <div className="t-label mb-2 flex items-center gap-2 text-mut">
                    <span className="h-px w-5 bg-verm" />
                    You'll work directly with
                  </div>
                  <h2 className="t-display mb-3 text-3xl leading-[0.95] text-ink lg:text-[2.6rem]">
                    Md. Billal
                    <br />
                    Hossain<span className="text-verm">.</span>
                  </h2>
                  <p className="text-sm leading-relaxed text-mut">
                    Design, code, security, launch. Engineering for founders worldwide, rooted in
                    Bangladesh. All handled directly with zero middlemen.
                  </p>
                </div>
              </div>

              {/* the note — first person, said nowhere else on the page */}
              <div className="space-y-4 border-t-2 border-ink px-5 py-5 lg:px-6">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="text-sm leading-relaxed text-mut lg:text-[0.95rem]"
                >
                  What we build isn't a page. It's your front door at 2 a.m., the first handshake
                  with every customer who finds you before they ever meet you. Rented land ends;{' '}
                  <span className="font-semibold text-ink underline decoration-verm decoration-2 underline-offset-4">
                    this address is permanently yours.
                  </span>
                </motion.p>
              </div>

              {/* rotating promise ticker */}
              <div className="flex items-center gap-2.5 overflow-hidden border-t-2 border-ink bg-paper-2 px-5 py-2.5 lg:px-6">
                <span className="h-1.5 w-1.5 shrink-0 bg-verm" aria-hidden />
                <div className="h-4 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ti}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="t-label block text-mut"
                    >
                      {TICKS[ti]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              {/* signature footer */}
              <div className="mt-auto flex items-end justify-between gap-4 border-t-2 border-ink bg-ink px-5 py-4 text-paper lg:px-6">
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.15, duration: 0.5 }}
                    className="t-serif text-2xl leading-none italic"
                  >
                    Billal
                  </motion.div>
                  <div className="t-label mt-1.5 text-paper/50">Founder, Rymthos Dev</div>
                </div>
                <div className="text-right">
                  <div className="mb-1.5 flex items-center justify-end gap-2">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
                    <span className="t-label text-paper/70">
                      Fastest: WhatsApp · Rapid Response
                    </span>
                  </div>
                  <div
                    className="ml-auto h-1.5 w-20"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(90deg, #f4f4f0 0 2px, transparent 2px 4px, #f4f4f0 4px 5px, transparent 5px 9px, #f4f4f0 9px 12px, transparent 12px 14px)',
                    }}
                    aria-hidden
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-5 left-5 z-10 flex items-center gap-3 lg:left-10">
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown className="h-4 w-4 text-ink" />
        </motion.div>
        <span className="t-label text-mut">Scroll to explore</span>
      </div>
    </section>
  );
}
