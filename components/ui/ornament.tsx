import { cn } from "@/lib/utils";

/**
 * A slim, gold, centered divider used to separate chapters — a small
 * editorial flourish that reads as "end of a page in an album".
 */
export function Ornament({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3", className)}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="text-gold/80 text-xs tracking-widerlux">✦</span>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}

/** A small uppercase eyebrow label used above chapter titles. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-body text-xs uppercase tracking-widerlux text-gold",
        className,
      )}
    >
      {children}
    </span>
  );
}
