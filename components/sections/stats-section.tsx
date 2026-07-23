import { AnimatedCounter } from "@/components/motion/animated-counter";
import { RevealStagger, RevealItem } from "@/components/motion/reveal";
import { stats } from "@/data/site";

/** Statistics with numbers that count up on scroll. */
export function StatsSection() {
  return (
    <section
      aria-label="By the numbers"
      className="border-y border-soft/10 bg-warmwhite py-24 sm:py-28"
    >
      <div className="container">
        <RevealStagger className="grid grid-cols-2 gap-x-6 gap-y-12 text-center md:grid-cols-5">
          {stats.map((stat) => (
            <RevealItem key={stat.label}>
              <div className="flex flex-col items-center">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-5xl tracking-tightest text-soft sm:text-6xl"
                />
                <span className="mt-3 font-body text-xs uppercase tracking-widerlux text-muted">
                  {stat.label}
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
