import Link from "next/link";
import { HeritageCard } from "@/components/molecules/heritage-card";
import { DocumentTemplate } from "@/components/templates/document-template";
import { heritageSites } from "@/data/heritage-sites";

const componentDetails = [
  {
    level: "Atoms",
    name: "Button",
    purpose: "A native button for actions such as submitting the destination search.",
    responsive: "Full-width layouts are not forced; labels remain readable and the tap target keeps comfortable padding at every width.",
    example: '<Button type="button" variant="secondary">Learn more</Button>',
    code: "components/atoms/button.tsx"
  },
  {
    level: "Atoms",
    name: "Typography (Text)",
    purpose: "A small semantic text primitive for headings and body copy.",
    responsive: "System fonts avoid font downloads; fluid heading sizes and readable line lengths adapt from phones to desktop.",
    example: '<Text as="h2">Places to discover</Text>',
    code: "components/atoms/typography.tsx"
  },
  {
    level: "Atoms",
    name: "Color tokens",
    purpose: "Shared CSS custom properties establish the coastal-inspired visual palette.",
    responsive: "Tokens are viewport-independent; color contrast is maintained across screen sizes and states.",
    example: "background: var(--color-paper)",
    code: "app/globals.css · components/atoms/color-token-list.tsx"
  },
  {
    level: "Atoms",
    name: "Icon",
    purpose: "A small inline SVG icon set for search, directional cues, and a decorative accent.",
    responsive: "Scales through its size prop; no icon font or third-party image request is needed.",
    example: '<Icon name="search" size={20} />',
    code: "components/atoms/icon.tsx"
  },
  {
    level: "Atoms",
    name: "HeritageImage",
    purpose: "An image frame with an honest illustrative placeholder or a real Next Image asset and alternative text.",
    responsive: "Fluid frame crops the photo with object-fit; images are unoptimized in the static export. Verify location, credit, and rights before publication.",
    example: '<HeritageImage alt="" scene="island" />',
    code: "components/atoms/heritage-image.tsx"
  },
  {
    level: "Molecules",
    name: "HeritageCard",
    purpose: "A destination preview with a photo or placeholder, place name, town, draft description, verification status, and reference link.",
    responsive: "One column on small screens; grid containers become two columns at 640px and three at 960px.",
    example: "<HeritageCard site={site} />",
    code: "components/molecules/heritage-card.tsx"
  },
  {
    level: "Molecules",
    name: "SearchForm",
    purpose: "A labeled search form that submits the entered place/town query to its parent.",
    responsive: "Input and button stack at narrow widths; they share a row when space allows.",
    example: "<SearchForm onSearch={setQuery} />",
    code: "components/molecules/search-form.tsx"
  },
  {
    level: "Molecules",
    name: "NavigationItem",
    purpose: "A text link with an optional current-page state for clear site navigation.",
    responsive: "Navigation can wrap on small widths; links retain focus indicators and do not require hover.",
    example: '<NavigationItem href="/manual/" label="Manual" />',
    code: "components/molecules/navigation-item.tsx"
  },
  {
    level: "Organisms",
    name: "HeritageGrid",
    purpose: "Searchable destination list with a result count and an explicit empty state.",
    responsive: "Auto-fit grid uses one/two/three columns at the shared 640px and 960px breakpoints.",
    example: "<HeritageGrid sites={heritageSites} />",
    code: "components/organisms/heritage-grid.tsx"
  },
  {
    level: "Organisms",
    name: "HeaderNavigation",
    purpose: "The global site identity and primary links, including this library and its supporting documents.",
    responsive: "Brand and navigation wrap rather than introducing a JavaScript-only menu; readable at narrow widths.",
    example: "<HeaderNavigation />",
    code: "components/organisms/header-navigation.tsx"
  },
  {
    level: "Organisms",
    name: "HeroSection",
    purpose: "Homepage introduction, gateway photograph and source reference, and primary path to the destination list.",
    responsive: "Copy and photograph stack on phones and sit side by side on larger displays.",
    example: "<HeroSection />",
    code: "components/organisms/hero-section.tsx"
  },
  {
    level: "Templates",
    name: "SiteTemplate",
    purpose: "Shared skip link, header, and footer frame for every route.",
    responsive: "The shared header reflows with its contents; the footer copy wraps within a readable maximum width.",
    example: "<SiteTemplate>{children}</SiteTemplate>",
    code: "components/templates/site-template.tsx"
  },
  {
    level: "Templates",
    name: "DocumentTemplate",
    purpose: "Consistent title, introduction, and content structure for long-form pages.",
    responsive: "Constrained reading width; wide scoring tables scroll horizontally rather than forcing a tiny font.",
    example: '<DocumentTemplate eyebrow="Report" title="Selection" intro="Compare options">{children}</DocumentTemplate>',
    code: "components/templates/document-template.tsx"
  },
  {
    level: "Pages",
    name: "HomePage",
    purpose: "Composes the hero, searchable destination grid, and content-verification note.",
    responsive: "Uses the same mobile-first page container and shared organism breakpoints.",
    example: "<HomePage />",
    code: "components/pages/home-page.tsx · app/page.tsx"
  },
  {
    level: "Pages",
    name: "ComponentCatalogPage",
    purpose: "Live rendered previews of the reusable atoms, molecules, and organisms.",
    responsive: "Preview cards reflow; the full-width header preview remains independently responsive.",
    example: "<ComponentCatalogPage />",
    code: "components/pages/component-catalog-page.tsx · app/components/page.tsx"
  },
  {
    level: "Pages",
    name: "AtomicManualPage",
    purpose: "Renders the component usage guide and responsive visual-system notes.",
    responsive: "Long-form content uses the reading-width container and stacks naturally on small screens.",
    example: "<AtomicManualPage />",
    code: "components/pages/atomic-manual-page.tsx · app/manual/page.tsx"
  },
  {
    level: "Pages",
    name: "FrameworkReportPage",
    purpose: "Renders the framework comparison, scoring method, conclusion, and cited sources.",
    responsive: "The wide comparison table scrolls horizontally on narrow screens to preserve legible text.",
    example: "<FrameworkReportPage />",
    code: "components/pages/framework-report-page.tsx · app/report/page.tsx"
  }
];

export function AtomicManualPage() {
  return (
    <DocumentTemplate
      eyebrow="Deliverable 1.2 · Atomic Design System"
      intro="A reusable, responsive component library for a careful, content-led Pangasinan heritage showcase."
      title="Component system manual"
    >
      <section className="manual-section" aria-labelledby="preview-heading">
        <h2 id="preview-heading">Rendered visual preview</h2>
        <p>
          The live <Link href="/components/">component catalogue</Link> renders
          atoms, molecules, and organisms, plus links to page compositions.
          This preview uses the same destination card and draft content as the
          homepage.
        </p>
        <div className="manual-card-preview">
          <HeritageCard site={heritageSites[0]} />
        </div>
      </section>

      <section className="manual-section" aria-labelledby="system-heading">
        <h2 id="system-heading">Visual system and responsive rules</h2>
        <ul className="manual-list">
          <li><strong>Colors:</strong> deep tide ink, lagoon teal, sea glass, warm sand, sunset coral, and paper. These are a contemporary coastal-inspired palette, not claims about traditional Pangasinan design.</li>
          <li><strong>Typography:</strong> system sans-serif stack (no third-party font download), clear heading hierarchy, comfortable body line-height, and constrained long-form measure.</li>
          <li><strong>Spacing:</strong> 4px base rhythm with CSS tokens; larger section gaps use multiples for consistent scanning.</li>
          <li><strong>Imagery:</strong> Destination cards and the hero use supplied photographs from <code>app/assets/</code>; CSS illustration placeholders remain available for missing images. Images are unoptimized in the static export. Verify image locations, alt text, credits, and licenses before launch.</li>
          <li><strong>Breakpoints:</strong> mobile-first base; 640px tablet and 960px desktop layout changes. Containers use a maximum width and adapt to the available viewport.</li>
          <li><strong>Accessibility:</strong> semantic landmarks, skip link, visible keyboard focus, labeled search, live result count, contrast-aware colors, and reduced-motion support. Validate the finished site against WCAG 2.1 AA with manual and automated checks; this documentation does not claim certification.</li>
        </ul>
      </section>

      <section className="manual-section" aria-labelledby="sources-heading">
        <h2 id="sources-heading">Current assets and references</h2>
        <p>These are user-supplied reference links, not confirmed image credits or reuse permissions. Verify each photograph&apos;s origin, license, and location before publication.</p>
        <ul className="manual-list">
          <li><strong>Hero:</strong> <code>app/assets/pangasinan.jpg</code> — <a href="https://www.flickr.com/photos/joelsalazar/2789047674">Flickr reference</a>.</li>
          {heritageSites.map((site) => (
            <li key={site.slug}>
              <strong>{site.name}:</strong>{" "}
              <a href={site.source.href}>{site.source.label}</a>
              {" "}— draft description and supplied photograph require verification.
            </li>
          ))}
        </ul>
      </section>

      <section className="manual-section" aria-labelledby="components-heading">
        <h2 id="components-heading">Component reference</h2>
        <p>
          Each source file below is reusable through props; the live catalogue
          shows each component in context. The search form preview is intentionally
          isolated; on the homepage it is connected to the heritage grid.
        </p>
        <div className="component-reference">
          {componentDetails.map((component) => (
            <article className="component-reference__item" key={component.name}>
              <p className="eyebrow">{component.level}</p>
              <h3>{component.name}</h3>
              <dl>
                <dt>Purpose / usage</dt>
                <dd>{component.purpose}</dd>
                <dt>Responsive behavior</dt>
                <dd>{component.responsive}</dd>
                <dt>Example usage</dt>
                <dd><code>{component.example}</code></dd>
                <dt>Code reference</dt>
                <dd><code>{component.code}</code></dd>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="manual-section" aria-labelledby="usage-heading">
        <h2 id="usage-heading">Reuse and extend</h2>
        <ol className="manual-list">
          <li>Import an atom or molecule by its named export, then provide the required props.</li>
          <li>Keep page-specific content in a page or data file; avoid embedding a particular destination inside a general-purpose atom.</li>
          <li>Compose complete sections in organisms and reuse a template for shared page structure.</li>
          <li>Add a destination to <code>data/heritage-sites.ts</code> with its slug, name, location, scene, description, source URL and label, and verification status. For a photo, import a local asset and supply <code>image: {"{ src, alt }"}</code>; omit it for the illustrated placeholder.</li>
          <li>Keep descriptions marked as drafts until verified, and record each image&apos;s creator, source, license, and permission separately. A reference link is not proof of reuse rights.</li>
          <li>Use <code>npm run dev</code> to inspect <code>/components/</code> at phone, tablet, and desktop sizes. Use keyboard-only navigation and a screen reader during review.</li>
        </ol>
        <p className="warning-note">
          This is a coursework prototype. Obtain reliable source citations,
          community review, and permission for photographs before publishing
          destination stories.
        </p>
      </section>
    </DocumentTemplate>
  );
}
