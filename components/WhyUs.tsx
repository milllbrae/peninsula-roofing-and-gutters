import { siteConfig } from "@/lib/siteConfig";

const points = [
  {
    title: "Direct owner involvement",
    body: "You work straight with the owner from start to finish. No commissioned salespeople or middle management pushing extra add-ons.",
  },
  {
    title: "Upfront written quotes",
    body: "Clear, detailed estimates before any work starts. No surprise fees, hidden costs, or sudden price jumps mid-project.",
  },
  {
    title: "Fully licensed and insured",
    body: `Operating legally with CA License #${siteConfig.license} and full liability insurance, so your property is completely protected.`,
  },
  {
    title: "SF Peninsula locals",
    body: "We know local building codes, coastal weather, and how to build roofs that last on the Peninsula.",
  },
  {
    title: "Fast emergency response",
    body: "Active leaks and storm damage can't wait. Fast callbacks and prompt repairs during business hours to protect your home.",
  },
  {
    title: "Clean, safe job sites",
    body: "We treat your property like our own. Every job ends with a thorough magnetic sweep and clean-up so no stray nails or trash are left behind.",
  },
] as const;

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-navy py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="why-us-heading"
          className="font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl"
        >
          Why homeowners call us
        </h2>

        <ul className="mt-10 divide-y divide-white/15 border-y border-white/15 sm:mt-12">
          {points.map((point) => (
            <li
              key={point.title}
              className="grid gap-2 py-5 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] sm:gap-8 sm:py-6"
            >
              <h3 className="font-display text-xl font-bold uppercase tracking-tight text-signal sm:text-2xl">
                {point.title}
              </h3>
              <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                {point.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
