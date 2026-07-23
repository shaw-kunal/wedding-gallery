"use client";

import { useActiveSection } from "@/hooks/use-active-section";
import { timeline } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Sticky chapter navigation.
 *
 * Desktop  → a fixed vertical timeline on the right, dots that fill as their
 *            chapter becomes active.
 * Mobile   → a horizontal scrollable pill bar pinned to the bottom.
 *
 * Both share one scroll-spy source of truth (useActiveSection). Anchor clicks
 * are intercepted by SmoothScrollProvider for a smooth glide.
 */
export function TimelineNav() {
  const ids = timeline.map((t) => t.id);
  const active = useActiveSection(ids);

  return (
    <>
      {/* Desktop: vertical timeline */}
      <nav
        aria-label="Chapter navigation"
        className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
      >
        <ul className="flex flex-col gap-1">
          {timeline.map((item) => {
            const isActive = item.id === active;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center justify-end gap-3 py-1.5"
                >
                  <span
                    className={cn(
                      "font-body text-xs tracking-wide transition-all duration-300 ease-smooth",
                      isActive
                        ? "text-soft opacity-100"
                        : "text-muted opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0",
                    )}
                  >
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "relative flex h-2.5 w-2.5 items-center justify-center rounded-full border transition-all duration-300 ease-smooth",
                      isActive
                        ? "border-gold bg-gold scale-110"
                        : "border-soft/30 bg-transparent group-hover:border-gold/70",
                    )}
                  >
                    {isActive && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/40" />
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile: horizontal pill bar */}
      <nav
        aria-label="Chapter navigation"
        className="fixed inset-x-0 bottom-0 z-40 lg:hidden"
      >
        <div className="mx-auto max-w-full overflow-x-auto border-t border-soft/10 bg-warmwhite/85 px-4 py-3 backdrop-blur-md [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max items-center gap-2">
            {timeline.map((item) => {
              const isActive = item.id === active;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "inline-flex whitespace-nowrap rounded-full px-4 py-1.5 font-body text-xs transition-all duration-300 ease-smooth",
                      isActive
                        ? "bg-soft text-warmwhite"
                        : "bg-soft/5 text-muted",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
