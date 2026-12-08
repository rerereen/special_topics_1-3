import Link from "next/link";
import { NavigationItem } from "@/components/molecules/navigation-item";

export function HeaderNavigation() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link aria-label="Pangasinan Heritage home" className="brand" href="/">
          <span aria-hidden="true" className="brand__mark">
            P
          </span>
          <span className="brand__name">
            <strong>Pangasinan</strong>
            <span>Heritage showcase</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="site-nav">
          <NavigationItem href="/#heritage-sites" label="Destinations" />
          <NavigationItem href="/components/" label="Components" />
          <NavigationItem href="/manual/" label="Manual" />
          <NavigationItem href="/report/" label="Framework report" />
        </nav>
      </div>
    </header>
  );
}
