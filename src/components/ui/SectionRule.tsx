/**
 * Editorial section divider: a full-bleed hairline that fades at both ends,
 * with a centred vermilion tick. Adds pacing between major sections without
 * the heavy 2px rules the design used previously.
 */
export default function SectionRule({ className = '' }: { className?: string }) {
  return (
    <div className={`mx-auto max-w-[1440px] px-5 lg:px-10 ${className}`} aria-hidden>
      <div className="section-rule" />
    </div>
  );
}
