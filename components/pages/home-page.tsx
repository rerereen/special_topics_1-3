import { HeritageGrid } from "@/components/organisms/heritage-grid";
import { HeroSection } from "@/components/organisms/hero-section";
import { heritageSites } from "@/data/heritage-sites";

export function HomePage() {
  return (
    <main id="main-content">
      <div className="page-container">
        <HeroSection />
        <HeritageGrid sites={heritageSites} />
        <section className="care-note" aria-labelledby="care-note-heading">
          <p className="eyebrow">Respectful storytelling</p>
          <h2 id="care-note-heading">Let communities lead the story.</h2>
          <p>
            This prototype uses sample copy and supplied photographs. Before
            publication, confirm names, descriptions, and image locations with
            authoritative sources, request community review where appropriate,
            and record image permissions and credits.
          </p>
        </section>
      </div>
    </main>
  );
}
