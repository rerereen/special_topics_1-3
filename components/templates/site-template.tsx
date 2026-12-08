import type { ReactNode } from "react";
import { HeaderNavigation } from "@/components/organisms/header-navigation";
import { SiteFooter } from "@/components/organisms/site-footer";

export function SiteTemplate({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <HeaderNavigation />
      {children}
      <SiteFooter />
    </>
  );
}
