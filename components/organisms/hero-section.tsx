import Link from "next/link";
import Image from "next/image";
import pangasinanImage from "@/app/assets/pangasinan.jpg";
import { withBasePath } from "@/components/atoms/asset-path";
import { Icon } from "@/components/atoms/icon";
import { Text } from "@/components/atoms/typography";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="hero__copy">
        <p className="eyebrow">
          <Icon name="spark" size={16} />
          A living place, shared with care
        </p>
        <Text as="h1" className="hero__title" id="hero-title">
          Discover Pangasinan, one story at a time.
        </Text>
        <p className="hero__intro">
          From coastal views to inviting pools, discover places across
          Pangasinan and the stories their communities choose to share.
        </p>
        <Link className="button button--primary hero__link" href="/#heritage-sites">
          Explore destinations <Icon name="arrow" size={18} />
        </Link>
        <p className="hero__note">
          Student prototype · sample text and image details require verification
        </p>
      </div>
      <div className="hero-art">
        <Image
          src={withBasePath(pangasinanImage.src)}
          alt="Road passing beneath a gateway marked Pangasinan"
          fill
          sizes="(max-width: 639px) 100vw, 45vw"
          priority
        />
        <span className="hero-art__caption">
          Image reference:{" "}
          <a href="https://www.flickr.com/photos/joelsalazar/2789047674">Flickr</a>
          {" "}· permissions to verify
        </span>
      </div>
    </section>
  );
}
