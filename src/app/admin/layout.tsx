import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s — Clear Path Admin" },
  robots: { index: false, follow: false, nocache: true },
};

/** Admin shell root. No marketing header/footer here. */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-ground-deep font-sans text-ink">{children}</div>;
}
