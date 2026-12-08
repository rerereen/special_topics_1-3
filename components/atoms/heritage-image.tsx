import Image, { type StaticImageData } from "next/image";
import { withBasePath } from "@/components/atoms/asset-path";

export type SceneName = "island" | "lighthouse" | "spring";

type HeritageImageProps = {
  alt: string;
  scene: SceneName;
  src?: string | StaticImageData;
  priority?: boolean;
};

export function HeritageImage({
  alt,
  scene,
  src,
  priority = false
}: HeritageImageProps) {
  if (src) {
    return (
      <div className="heritage-image">
        <Image
          src={withBasePath(typeof src === "string" ? src : src.src)}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`Illustrative ${scene} image placeholder. Replace with a verified, licensed photograph before publication.`}
      className={`heritage-image scene scene--${scene}`}
      role="img"
    >
      <span className="scene__horizon" aria-hidden="true" />
      <span className="scene__land" aria-hidden="true" />
      <span className="scene__placeholder">Illustrative placeholder</span>
    </div>
  );
}
