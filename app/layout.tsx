import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteTemplate } from "@/components/templates/site-template";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Pangasinan Heritage Showcase",
    template: "%s | Pangasinan Heritage"
  },
  description:
    "A student prototype for a careful, mobile-first Pangasinan heritage showcase."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteTemplate>{children}</SiteTemplate>
      </body>
    </html>
  );
}
