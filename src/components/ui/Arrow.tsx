import type { CSSProperties } from 'react';

export default function Arrow({
  size = 14,
  className = '',
  style,
  up = true,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
  up?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden
    >
      {up ? <path d="M4 12L12 4M12 4H5.5M12 4v6.5" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
    </svg>
  );
}
