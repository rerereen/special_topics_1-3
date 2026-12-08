import Link from "next/link";

type NavigationItemProps = {
  href: string;
  label: string;
  current?: boolean;
};

export function NavigationItem({
  href,
  label,
  current = false
}: NavigationItemProps) {
  return (
    <Link
      aria-current={current ? "page" : undefined}
      className="navigation-item"
      href={href}
    >
      {label}
    </Link>
  );
}
