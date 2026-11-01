import SectionHead from '../ui/SectionHead';
import SectionTitle from '../ui/SectionTitle';
import salahPreview from '../../assets/salah-companion-preview.webp';

/**
 * SELECTED WORK
 * Two projects, each a framed visual on the left and a spec sheet on the
 * right: mono meta, title, one-line verdict, description, stack, then the
 * action links separated by hairlines. Matches the reference layout.
 */
const PROJECTS = [
  {
    n: '01',
    year: '2024',
    kind: 'Web application',
    status: 'Live product',
    title: '100ToolCrate',
    verdict: 'A useful tool should solve your problem. Not become another one.',
    body: '100+ browser-based converters, generators, and calculators in one custom-built platform.',
    stack: 'React / TypeScript / Tailwind',
    href: 'https://100toolcrate.com',
    actionLabel: 'Explore the live product',
    dark: false,
    visual: 'toolcrate' as const,
    caption: 'Interface preview · explore the live site below',
  },
  {
    n: '02',
    year: '2024',
    kind: 'Mobile application',
    status: 'Open source',
    title: 'Salah Companion',
    verdict: 'Everyday utility. Privacy by design.',
    body: 'Prayer times, Qibla, a Quran reader, and a dhikr counter in a Flutter application.',
    stack: 'Flutter / Offline-first architecture',
    href: 'https://github.com/enoch77-max/Salah_Companion',
    actionLabel: 'Inspect the source code',
    dark: true,
    visual: 'salah' as const,
    caption: 'Public app · public source',
  },
];

export default function Work() {
  return (
    <section id="work" className="sec">
      <div className="shell">
        <SectionHead index="01" label="Selected work" aside="Real products. Open to inspection." />

        <SectionTitle
          className="mt-12 mb-14"
          lead="Less promise."
          accent="More proof."
          lede="Two products you can explore for yourself. Not a wall of logos. A look at how I think, design, and build."
        />

        <div className="space-y-14 lg:space-y-20">
          {PROJECTS.map((p) => (
            <article key={p.title} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* visual */}
              <div className="lg:col-span-7">
                <div className="border border-line-3 bg-paper-2 p-4 sm:p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="t-label text-mut-2">{p.kind}</span>
                    <span className="t-label flex items-center gap-1.5 text-red">
                      {p.status}
                      <svg width="9" height="9" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M4 12L12 4" />
                      </svg>
                    </span>
                  </div>
                  {p.visual === 'toolcrate' ? <ToolCrateVisual /> : <SalahVisual />}
                  <p className="t-label mt-3 text-mut-2">{p.caption}</p>
                </div>
              </div>

              {/* spec sheet */}
              <div className="lg:col-span-5">
                <p className="t-label text-mut-2">
                  Project {p.n} &nbsp;/&nbsp; {p.year}
                </p>
                <h3 className="t-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)]">{p.title}</h3>
                <p className="mt-5 font-display text-[1.0625rem] leading-[1.4] font-semibold tracking-[-0.02em] text-ink">
                  {p.verdict}
                </p>
                <p className="t-body mt-3 text-[0.9375rem]">{p.body}</p>

                <div className="mt-7 border-t border-line pt-3">
                  <p className="t-label text-mut-2">{p.stack.toUpperCase()}</p>
                </div>

                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 pb-1.5 font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-red"
                  style={{ borderBottom: '1.5px solid currentColor' }}
                >
                  {p.actionLabel}
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                    <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
                  </svg>
                </a>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-[0.9375rem] text-mut">Read the project notes</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" className="text-ink" aria-hidden>
                    <path d="M8 3v10M4 9l4 4 4-4" />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function ToolCrateVisual() {
  const tools = [
    { name: 'JSON Formatter', note: 'Open tool' },
    { name: 'Image Tools', note: 'Open tool' },
    { name: 'Calculators', note: 'Open tool' },
    { name: 'QR Tools', note: 'Open tool' },
  ];
  return (
    <div className="border border-ink/70 bg-white">
      {/* browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-line-2 px-3 py-2">
        <span className="h-2 w-2 rounded-full border border-line-3" />
        <span className="h-2 w-2 rounded-full border border-line-3" />
        <span className="h-2 w-2 rounded-full border border-line-3" />
        <span className="ml-auto font-mono text-[9px] text-mut-2">100toolcrate.com</span>
      </div>
      <div className="px-5 pt-6 pb-7 text-center sm:px-8 sm:pb-9">
        <div className="flex items-center justify-between">
          <span className="font-display text-[11px] font-extrabold tracking-[-0.03em] text-ink">
            100ToolCrate
          </span>
          <span className="font-mono text-[7px] tracking-[0.18em] text-mut-2 uppercase">
            Made to be useful
          </span>
        </div>
        <h4 className="mt-6 font-display text-[clamp(1.15rem,2.4vw,1.7rem)] leading-[1.12] font-bold tracking-[-0.035em] text-ink">
          The utility crate for
          <br />
          modern creators.
        </h4>
        <p className="mt-2 font-mono text-[8px] tracking-[0.1em] text-mut-2 uppercase">
          100+ tools. One place. Less friction.
        </p>
        <div className="mx-auto mt-5 flex max-w-[300px] items-center justify-between border border-line-2 px-2.5 py-2">
          <span className="font-mono text-[8px] text-mut-2">Search for a tool…</span>
          <span className="font-mono text-[9px] text-mut-2">⌄</span>
        </div>
        <div className="mx-auto mt-2 grid max-w-[300px] grid-cols-2 gap-1.5">
          {tools.map((t) => (
            <div key={t.name} className="border border-line-2 px-2.5 py-2.5 text-left">
              <span className="block font-mono text-[7px] tracking-[0.14em] text-red uppercase">
                ◇
              </span>
              <span className="mt-1 block font-display text-[9px] font-semibold tracking-[-0.01em] text-ink">
                {t.name}
              </span>
              <span className="mt-0.5 block font-mono text-[6px] tracking-[0.14em] text-mut-2 uppercase">
                {t.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SalahVisual() {
  return (
    <div className="bg-ink-2 p-5 sm:p-7">
      <div className="mx-auto max-w-[250px]">
        {/* play-store sheet */}
        <div className="flex items-center gap-2 pb-3">
          <span className="font-mono text-[9px] text-paper/50">←</span>
          <span className="text-[11px] font-medium text-paper/80">Google Play</span>
          <span className="ml-auto font-mono text-[9px] text-paper/40">⋮</span>
        </div>
        <div className="flex gap-3">
          <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#1d4a40]">
            <img
              src={salahPreview}
              alt="Salah Companion app icon"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] leading-[1.3] font-semibold text-paper">
              Salah Companion: Prayer Times (Early Access)
            </p>
            <p className="mt-0.5 font-mono text-[8px] text-paper/45">Rymthos</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="font-mono text-[8px] text-paper/60">4+ ◇</span>
          <span className="font-mono text-[7px] text-paper/40">Rated for 3+</span>
        </div>
        <div className="mt-3 flex gap-2">
          <div className="flex-1 rounded-full border border-paper/25 py-1.5 text-center font-mono text-[8px] text-paper/70">
            Uninstall
          </div>
          <div className="flex-1 rounded-full bg-[#a8c7fa] py-1.5 text-center font-mono text-[8px] font-semibold text-[#062e6f]">
            Open
          </div>
        </div>
        <p className="mt-3 font-mono text-[7px] leading-[1.5] text-paper/35">
          ⓘ You&apos;ve got early access to this app. Provide your feedback so the developer can
          improve this app.
        </p>
      </div>
    </div>
  );
}
