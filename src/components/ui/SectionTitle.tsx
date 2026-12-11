/**
 * Architectural two-part section headline paired with a concise qualifier.
 * Uses weight and tonal restraint instead of loud accent fills.
 */
export default function SectionTitle({
  lead,
  accent,
  lede,
  dark = false,
  className = '',
}: {
  lead: React.ReactNode;
  accent?: React.ReactNode;
  lede?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`mt-8 mb-12 grid items-end gap-6 md:grid-cols-12 md:gap-10 lg:mt-10 lg:mb-16 ${className}`}>
      <h2
        className={`t-h2 md:col-span-7 ${dark ? 'text-white' : 'text-[#0d0e10]'}`}
        data-reveal
      >
        <span className="block">{lead}</span>
        {accent ? (
          <span
            className={`block font-normal ${dark ? 'text-white/48' : 'text-[#727681]'}`}
          >
            {accent}
          </span>
        ) : null}
      </h2>
      {lede ? (
        <p
          className={`max-w-[38ch] text-[0.95rem] leading-[1.65] md:col-span-5 md:justify-self-end ${
            dark ? 'text-white/62' : 'text-[#52555e]'
          }`}
          data-reveal
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
