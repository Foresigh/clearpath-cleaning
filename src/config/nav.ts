export const primaryNav = [
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Our Process" },
  { href: "/about", label: "About" },
] as const;

export const footerNav = [
  {
    heading: "Services",
    links: [
      { href: "/services#recurring", label: "Recurring Housekeeping" },
      { href: "/services#deep", label: "Deep Clean" },
      { href: "/services#move", label: "Move-In / Move-Out" },
      { href: "/services#post-construction", label: "Post-Construction" },
      { href: "/services#janitorial", label: "Janitorial" },
      { href: "/services#floor-care", label: "Floor Care" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/process", label: "Our Process" },
      { href: "/residential", label: "For Your Home" },
      { href: "/commercial", label: "For Your Business" },
      { href: "/contact", label: "Request a Quote" },
    ],
  },
] as const;
