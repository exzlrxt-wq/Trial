import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "EXZLR — Innovative SaaS Solutions & Web Services",
    template: "%s — EXZLR",
  },
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
