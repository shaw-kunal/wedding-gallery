import { cn } from "@/lib/utils";

/**
 * A delicate botanical sprig used as a decorative accent on the portraits
 * spread — echoes the pressed-leaf flourishes in a printed wedding album.
 * Inherits color via currentColor; set it with a text-* class.
 */
export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 190"
      fill="none"
      aria-hidden="true"
      className={cn("text-champagne", className)}
    >
      <path
        d="M62 188 C 56 140, 60 96, 60 8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      {[
        [60, 26, -38],
        [60, 26, 38],
        [59, 52, -34],
        [61, 52, 34],
        [59, 80, -32],
        [61, 80, 32],
        [59, 108, -30],
        [61, 108, 30],
        [60, 134, -26],
        [60, 134, 26],
        [60, 158, -20],
        [60, 158, 20],
      ].map(([cx, cy, rot], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="7"
          ry="17"
          fill="currentColor"
          opacity="0.6"
          transform={`rotate(${rot} ${cx} ${cy}) translate(${rot < 0 ? -12 : 12} 0)`}
        />
      ))}
    </svg>
  );
}
