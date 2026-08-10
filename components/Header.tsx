import { navLinks, primaryPhone, siteConfig } from "@/lib/siteConfig";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy-soft/50 bg-navy text-white">
      <div className="mx-auto flex h-[var(--header-h)] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="min-w-0 shrink">
          <span className="block font-display text-lg font-bold uppercase leading-none tracking-wide sm:text-xl">
            Peninsula Roofing
          </span>
          <span className="mt-0.5 block truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-xs">
            and Gutters Systems
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-signal">
            {siteConfig.tagline}
          </p>
          <nav aria-label="Primary">
            <ul className="flex items-center gap-5 text-sm font-semibold text-white/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <a
          href={primaryPhone.href}
          className="inline-flex shrink-0 items-center justify-center bg-signal px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-signal-deep sm:px-4"
          aria-label={`Call ${primaryPhone.label}`}
        >
          <span className="sm:hidden">Call now</span>
          <span className="hidden sm:inline">{primaryPhone.label}</span>
        </a>
      </div>
    </header>
  );
}
