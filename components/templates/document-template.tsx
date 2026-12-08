import type { ReactNode } from "react";

type DocumentTemplateProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export function DocumentTemplate({
  eyebrow,
  title,
  intro,
  children
}: DocumentTemplateProps) {
  return (
    <main className="document-shell" id="main-content">
      <header className="document-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="document-heading__intro">{intro}</p>
      </header>
      {children}
    </main>
  );
}
