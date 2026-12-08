import type { StaticImageData } from "next/image";
import islandsImage from "@/app/assets/Hundred Islands, Alaminos.jpg";
import lighthouseImage from "@/app/assets/Bolinao Lighthouse, Bolinao.jpg";
import springImage from "@/app/assets/Balungao Hot Spring, Balungao.jpg";

export type HeritageSite = {
  slug: string;
  name: string;
  location: string;
  scene: "island" | "lighthouse" | "spring";
  image?: { src: StaticImageData; alt: string };
  description: string;
  source: { href: string; label: string };
  status: string;
};

export const heritageSites: HeritageSite[] = [
  {
    slug: "hundred-islands",
    name: "Hundred Islands",
    location: "Alaminos",
    scene: "island",
    image: {
      src: islandsImage,
      alt: "Islands and a pier surrounded by turquoise water"
    },
    description:
      "Discover a coastal landscape of green islands and blue water, with opportunities for island hopping and enjoying the view.",
    source: {
      href: "https://www.tourism.gov.ph/destination/ilocos-region/pangasinan/",
      label: "Department of Tourism"
    },
    status: "Draft description · verify before publishing"
  },
  {
    slug: "bolinao-lighthouse",
    name: "Bolinao Lighthouse",
    location: "Bolinao",
    scene: "lighthouse",
    image: {
      src: lighthouseImage,
      alt: "White lighthouse above coastal greenery at sunset"
    },
    description:
      "Standing above Bolinao's coastline, the white lighthouse offers a striking landmark against the sea and sky.",
    source: {
      href: "https://www.veue.ph/explore",
      label: "Veue Explore"
    },
    status: "Draft description · verify before publishing"
  },
  {
    slug: "balungao-hot-spring",
    name: "Balungao Hot Spring",
    location: "Balungao",
    scene: "spring",
    image: {
      src: springImage,
      alt: "Outdoor pools surrounded by trees"
    },
    description:
      "Take a break among the greenery of Balungao, where warm and cool spring-fed pools offer a refreshing change of pace.",
    source: {
      href: "https://ilovepangasinan.com/balungao-hilltop-adventure-rates-2023/",
      label: "I Love Pangasinan"
    },
    status: "Draft description · verify before publishing"
  }
];
