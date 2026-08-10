import { navLinks, siteConfig } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="bg-navy-deep pb-[calc(var(--mobile-bar-h)+1.5rem)] pt-14 text-white sm:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-display text-2xl font-bold uppercase tracking-tight">
            {siteConfig.name}
          </p>
          <p className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.16em] text-signal">
            {siteConfig.tagline}
          </p>
          <p className="mt-4 text-sm text-white/70">
            CA License #{siteConfig.license} · Owner-operated
          </p>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white/50">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {siteConfig.phones.map((phone) => (
              <li key={phone.href}>
                <a
                  href={phone.href}
                  className="font-semibold transition-colors hover:text-signal"
                >
                  {phone.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-signal"
              >
                {siteConfig.email}
              </a>
            </li>
            <li className="text-white/70">
              {siteConfig.hours.weekdays}
              <br />
              {siteConfig.hours.sunday}
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white/50">
            On this page
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-signal"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#service-area"
                className="transition-colors hover:text-signal"
              >
                Service area
              </a>
            </li>
          </ul>
          <p className="mt-6 text-sm text-white/60">
            SF Peninsula ({siteConfig.serviceAreaKnown.join(", ")}, and nearby)
          </p>
        </div>
      </div>
    </footer>
  );
}
