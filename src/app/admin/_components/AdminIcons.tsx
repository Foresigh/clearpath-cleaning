import type { SVGProps } from "react";

/** Line icons for the admin, drawn on the same 24px grid and 1.5 stroke as the site's icons. */
export type AdminIconName =
  | "overview"
  | "jobs"
  | "applications"
  | "estimates"
  | "website"
  | "signout"
  | "plus"
  | "download"
  | "arrow"
  | "lock"
  | "play"
  | "pause";

const paths: Record<AdminIconName, React.ReactNode> = {
  overview: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" />
      <rect x="13.5" y="3.5" width="7" height="4.5" />
      <rect x="13.5" y="11" width="7" height="9.5" />
      <rect x="3.5" y="13.5" width="7" height="7" />
    </>
  ),
  jobs: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" />
      <path d="M8.5 7.5V4.5h7v3M3.5 12.5h17" />
    </>
  ),
  applications: (
    <>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 7.4M18.5 14.8c1.8.7 2.8 2.4 3 5.2" />
    </>
  ),
  estimates: (
    <>
      <path d="M6 3.5h9l4 4v13H6z" />
      <path d="M14.5 3.5v4.5h4.5M9 12h7M9 15.5h7M9 19h4" />
    </>
  ),
  website: (
    <>
      <path d="M13.5 4.5h6v6M19.5 4.5 11 13" />
      <path d="M17.5 14v6.5h-13v-13H11" />
    </>
  ),
  signout: (
    <>
      <path d="M14 4.5H5v15h9" />
      <path d="M10.5 12h10M17 8.5l3.5 3.5-3.5 3.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  download: <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  play: <path d="M8 5.5v13l10-6.5z" />,
  pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
};

export function AdminIcon({ name, ...props }: { name: AdminIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
