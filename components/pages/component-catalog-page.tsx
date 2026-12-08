"use client";

import Link from "next/link";
import { Button } from "@/components/atoms/button";
import { ColorTokenList } from "@/components/atoms/color-token-list";
import { HeritageImage } from "@/components/atoms/heritage-image";
import { Icon } from "@/components/atoms/icon";
import { Text } from "@/components/atoms/typography";
import { HeritageCard } from "@/components/molecules/heritage-card";
import { NavigationItem } from "@/components/molecules/navigation-item";
import { SearchForm } from "@/components/molecules/search-form";
import { HeaderNavigation } from "@/components/organisms/header-navigation";
import { HeritageGrid } from "@/components/organisms/heritage-grid";
import { heritageSites } from "@/data/heritage-sites";

export function ComponentCatalogPage() {
  return (
    <main className="catalog-shell" id="main-content">
      <header className="catalog-heading">
        <p className="eyebrow">The building blocks</p>
        <h1>Component library</h1>
        <p>
          Reusable, accessible examples arranged from small interface atoms to
          full page compositions. Destination text is sample content; supplied
          image details and permissions require verification.
        </p>
      </header>

      <section aria-labelledby="atoms-heading" className="catalog-section">
        <h2 id="atoms-heading">Atoms</h2>
        <div className="preview-grid">
          <article className="preview-card">
            <h3>Button</h3>
            <p>Clear actions with keyboard focus and three visual priorities.</p>
            <div className="preview-row">
              <Button>Primary action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="quiet">Quiet</Button>
            </div>
            <code>components/atoms/button.tsx</code>
          </article>
          <article className="preview-card">
            <h3>Typography</h3>
            <Text as="h3" className="preview-type">
              A story worth sharing
            </Text>
            <p>System-font stack; semantic heading levels; legible line lengths.</p>
            <code>components/atoms/typography.tsx</code>
          </article>
          <article className="preview-card">
            <h3>Color tokens</h3>
            <ColorTokenList />
            <code>app/globals.css</code>
          </article>
          <article className="preview-card">
            <h3>Icon</h3>
            <div className="preview-row icon-preview">
              <Icon name="search" size={28} />
              <Icon name="arrow" size={28} />
              <Icon name="spark" size={28} />
            </div>
            <p>Inline SVGs scale without external icon-font requests.</p>
            <code>components/atoms/icon.tsx</code>
          </article>
          <article className="preview-card">
            <h3>Image</h3>
            <HeritageImage alt="" scene="island" />
            <p>Illustration placeholder only; replace with a verified, licensed image.</p>
            <code>components/atoms/heritage-image.tsx</code>
          </article>
        </div>
      </section>

      <section aria-labelledby="molecules-heading" className="catalog-section">
        <h2 id="molecules-heading">Molecules</h2>
        <div className="preview-grid">
          <article className="preview-card">
            <h3>Heritage card</h3>
            <HeritageCard site={heritageSites[0]} />
            <code>components/molecules/heritage-card.tsx</code>
          </article>
          <article className="preview-card">
            <h3>Search form</h3>
            <SearchForm onSearch={() => undefined} />
            <p>In this standalone preview, submit is intentionally a no-op.</p>
            <code>components/molecules/search-form.tsx</code>
          </article>
          <article className="preview-card">
            <h3>Navigation item</h3>
            <NavigationItem current href="/components/" label="Components" />
            <code>components/molecules/navigation-item.tsx</code>
          </article>
        </div>
      </section>

      <section aria-labelledby="organisms-heading" className="catalog-section">
        <h2 id="organisms-heading">Organisms</h2>
        <div className="preview-grid preview-grid--organisms">
          <article className="preview-card">
            <h3>Header navigation</h3>
            <HeaderNavigation />
            <code>components/organisms/header-navigation.tsx</code>
          </article>
          <article className="preview-card">
            <h3>Heritage grid</h3>
            <HeritageGrid sites={heritageSites.slice(0, 1)} />
            <code>components/organisms/heritage-grid.tsx</code>
          </article>
        </div>
      </section>

      <section aria-labelledby="composition-heading" className="catalog-section">
        <h2 id="composition-heading">Templates and pages</h2>
        <p>
          <strong>Templates</strong> define shared layout; <strong>pages</strong>{" "}
          compose them with route-specific content. The homepage, this
          catalogue, manual, and framework report are working page examples.
        </p>
        <div className="preview-row">
          <Link className="button button--secondary" href="/manual/">
            Read the component manual
          </Link>
          <Link className="button button--secondary" href="/report/">
            View the framework report
          </Link>
        </div>
        <p className="catalog-note">
          Responsive behavior and reuse examples for every component are
          documented in the <Link href="/manual/">Atomic Design System Manual</Link>.
        </p>
      </section>
    </main>
  );
}
