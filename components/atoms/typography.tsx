import { createElement, type HTMLAttributes, type ReactNode } from "react";

type TextProps = HTMLAttributes<HTMLElement> & {
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4";
  children: ReactNode;
};

export function Text({
  as = "p",
  children,
  className = "",
  ...props
}: TextProps) {
  return createElement(as, { className, ...props }, children);
}
