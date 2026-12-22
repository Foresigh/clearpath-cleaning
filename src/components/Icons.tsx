import type { ReactNode, SVGProps } from "react";

/**
 * Line icons at a single 1.75 stroke weight, round caps. Deliberately plain —
 * no badges, no ribbons, no seals. They read as marks, not clip-art.
 */

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export type IconName =
  | "license"
  | "bond"
  | "insured"
  | "vetted"
  | "guarantee"
  | "home"
  | "building"
  | "medical"
  | "retail"
  | "keys"
  | "calendar"
  | "clipboard"
  | "arrow"
  | "pin"
  | "phone"
  | "check"
  | "play"
  | "pause"
  | "church"
  | "fitness"
  | "apartment"
  | "bank"
  | "salon"
  | "cart"
  | "eye"
  | "refresh"
  | "alert"
  | "mail";

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  const paths: Record<IconName, ReactNode> = {
    license: <path d="M12 3 4 6v6c0 4.2 3.2 7.6 8 9 4.8-1.4 8-4.8 8-9V6l-8-3Z" />,
    bond: (
      <>
        <rect x="4" y="10" width="16" height="10" rx="1" />
        <path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3" />
      </>
    ),
    insured: (
      <>
        <path d="M3 12a9 9 0 0 1 18 0Z" />
        <path d="M12 12v6a2 2 0 0 0 4 0" />
      </>
    ),
    vetted: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.9-3.4 3.6-5.2 7-5.2 1.2 0 2.3.2 3.2.6" />
        <path d="m15.5 18.5 1.8 1.8 3.2-3.6" />
      </>
    ),
    guarantee: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12.3 2.4 2.4 4.6-5" />
      </>
    ),
    home: <path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4v-9.5Z" />,
    building: (
      <>
        <path d="M4 20V5.5h9V20" />
        <path d="M13 10h7v10" />
        <path d="M7 9h3M7 13h3M7 17h3M16 13h1.5M16 17h1.5" />
      </>
    ),
    medical: (
      <>
        <rect x="4" y="7" width="16" height="13" rx="1" />
        <path d="M9 7V5h6v2" />
        <path d="M12 11v5M9.5 13.5h5" />
      </>
    ),
    retail: (
      <>
        <path d="M4 9h16l-1 11H5L4 9Z" />
        <path d="M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9" />
      </>
    ),
    keys: (
      <>
        <circle cx="8" cy="13" r="3.5" />
        <path d="m11 11 8-4M17.5 8.2l1.2 2M14.8 9.5l1.2 2" />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5.5" width="16" height="14.5" rx="1" />
        <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
      </>
    ),
    clipboard: (
      <>
        <rect x="5" y="5" width="14" height="15" rx="1" />
        <path d="M9 5V3.5h6V5" />
        <path d="M8.5 11h7M8.5 15h4.5" />
      </>
    ),
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    pin: (
      <>
        <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.5" />
      </>
    ),
    phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    play: <path d="M8 5.5v13l10-6.5Z" fill="currentColor" />,
    pause: <path d="M9 5.5v13M15 5.5v13" />,
    church: <path d="M12 3v4M10 5h4M6 21v-8l6-4 6 4v8M10 21v-4h4v4" />,
    fitness: <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />,
    apartment: <path d="M4 21V4h10v17M14 9h6v12M7 8h2M7 12h2M7 16h2M17 13h.01M17 17h.01" />,
    bank: <path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18" />,
    salon: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
      </>
    ),
    cart: <path d="M3 4h2l2.4 11h10.8L20 8H6.2M9 20h.01M17 20h.01" />,
    eye: (
      <>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="2.75" />
      </>
    ),
    refresh: <path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6" />,
    alert: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5v5.5M12 16.5h.01" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  };

  return (
    <svg {...base} {...props}>
      {paths[name]}
    </svg>
  );
}
