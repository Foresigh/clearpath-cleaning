export const primaryNav = [
  { href: "/commercial", label: "Commercial" },
  { href: "/residential", label: "Residential" },
  { href: "/clear-path-standard", label: "Our Standard" },
  { href: "/process", label: "Our Process" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
] as const;

export const footerNav = [
  {
    heading: "Services",
    links: [
      { href: "/commercial", label: "Commercial Cleaning" },
      { href: "/commercial#janitorial", label: "Routine Janitorial" },
      { href: "/commercial#specialized", label: "Specialized Cleaning" },
      { href: "/commercial#supply", label: "Facility Supply Management" },
      { href: "/residential", label: "Residential Cleaning" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About Clear Path" },
      { href: "/clear-path-standard", label: "The Clear Path Standard" },
      { href: "/process", label: "Our Process" },
      { href: "/service-areas", label: "Service Areas" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
] as const;
