import { site } from "@/data/site";

/** Minimal footer: initials, date, and a signature line. */
export function Footer() {
  return (
    <footer className="border-t border-soft/10 bg-warmwhite py-16">
      <div className="container flex flex-col items-center gap-4 text-center">
        <span className="font-display text-3xl tracking-tight text-soft">
          {site.couple.initials}
        </span>
        <span className="font-body text-xs uppercase tracking-widerlux text-muted">
          {site.date.display}
        </span>
        <span className="mt-2 font-body text-xs text-muted/70">
          {site.footer.tagline}
        </span>
      </div>
    </footer>
  );
}
