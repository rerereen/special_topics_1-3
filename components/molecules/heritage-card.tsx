import { HeritageImage } from "@/components/atoms/heritage-image";
import type { HeritageSite } from "@/data/heritage-sites";

type HeritageCardProps = {
  site: HeritageSite;
};

export function HeritageCard({ site }: HeritageCardProps) {
  return (
    <article className="heritage-card">
      <HeritageImage
        alt={site.image?.alt ?? ""}
        scene={site.scene}
        src={site.image?.src}
      />
      <div className="heritage-card__body">
        <p className="eyebrow">{site.location} · Pangasinan</p>
        <h3>{site.name}</h3>
        <p className="heritage-card__description">{site.description}</p>
        <p className="heritage-card__status">
          <span aria-hidden="true" className="status-dot" />
          {site.status}
        </p>
        <p className="heritage-card__source">
          Reference:{" "}
          <a href={site.source.href} aria-label={`${site.source.label}: ${site.name}`}>
            {site.source.label}
          </a>
        </p>
      </div>
    </article>
  );
}
