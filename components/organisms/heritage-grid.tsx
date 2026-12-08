"use client";

import { useMemo, useState } from "react";
import { HeritageCard } from "@/components/molecules/heritage-card";
import { SearchForm } from "@/components/molecules/search-form";
import type { HeritageSite } from "@/data/heritage-sites";

type HeritageGridProps = {
  sites: HeritageSite[];
};

export function HeritageGrid({ sites }: HeritageGridProps) {
  const [query, setQuery] = useState("");
  const visibleSites = useMemo(() => {
    const normalizedQuery = query.toLocaleLowerCase();
    if (!normalizedQuery) return sites;

    return sites.filter((site) =>
      `${site.name} ${site.location}`.toLocaleLowerCase().includes(normalizedQuery)
    );
  }, [query, sites]);

  return (
    <section
      aria-labelledby="heritage-sites-heading"
      className="destinations"
      id="heritage-sites"
    >
      <div className="destinations__heading">
        <div>
          <p className="eyebrow">Explore with care</p>
          <h2 id="heritage-sites-heading">Places to discover</h2>
        </div>
        <p className="section-note">
          Draft destination entries. Confirm details before sharing.
        </p>
      </div>
      <SearchForm onSearch={setQuery} />
      <p aria-live="polite" className="results-count">
        {visibleSites.length} {visibleSites.length === 1 ? "place" : "places"} shown
      </p>
      {visibleSites.length > 0 ? (
        <div className="heritage-grid">
          {visibleSites.map((site) => (
            <HeritageCard key={site.slug} site={site} />
          ))}
        </div>
      ) : (
        <p className="empty-state">
          No places match “{query}”. Try another place name or town.
        </p>
      )}
    </section>
  );
}
