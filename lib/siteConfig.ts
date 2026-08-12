export const siteConfig = {
  name: "Peninsula Roofing and Gutters Systems",
  tagline: "All About Roofs",
  license: "1063727",
  email: "peninsularoofing76@icloud.com",
  phones: [
    { label: "(415) 756-9033", href: "tel:+14157569033", primary: true },
    { label: "(650) 642-1481", href: "tel:+16506421481", primary: false },
  ],
  hours: {
    weekdays: "Mon–Sat 7:30 AM–7:30 PM",
    sunday: "Closed Sunday",
    schema: ["Mo-Sa 07:30-19:30"],
  },
  serviceAreaKnown: ["Belmont", "Millbrae", "San Francisco"],
} as const;

export const primaryPhone = siteConfig.phones.find((p) => p.primary)!;

/** Google Maps embed for the SF Peninsula service area. No street address on file. */
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  "San Francisco Peninsula, CA"
)}&z=10&output=embed`;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Estimate", href: "#estimate" },
  { label: "Hours", href: "#hours" },
] as const;

export const services = [
  {
    name: "Full roof replacement",
    description:
      "Tear-off and new roof install for homes on the Peninsula.",
  },
  {
    name: "Metal roofing",
    description:
      "Metal roof systems for homeowners who want that option on the table.",
  },
  {
    name: "Gutter install and maintenance",
    description:
      "New gutters and ongoing maintenance so water leaves the house the way it should.",
  },
  {
    name: "Skylight installation",
    description:
      "Skylight install as part of a roof job or as a standalone project.",
  },
  {
    name: "Emergency repair",
    description:
      "Leak and storm-damage repair. Call during open hours for the fastest callback.",
  },
] as const;

export const serviceOptions = [
  "Full roof replacement",
  "Metal roofing",
  "Gutters",
  "Skylight",
  "Emergency repair",
  "Not sure",
] as const;
