
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons"
import type { ReactNode } from "react"
import { StaticImageData } from "next/image"

export type ProjectSource = {
  href: string;
  icon: IconDefinition;
  text: string;
  buttonColor: string;
};

export type ImageDescription = {
  image: StaticImageData;
  title: string;
  alt: string;
};

export type Description = {
  title: string;
  content: ReactNode;
  barColor: string;
};

export type TechnologyCard = {
  title: string;
  shadowColor: string;
  points: string[];
};

export type Project = {
  name: string;
  simpleDescription: string;
  tags: string[];
  tagsColors: string[];
  image: StaticImageData;
  completed: boolean;

  sources?: ProjectSource[];
  images?: ImageDescription[];
  text?: Description[];
  technologies?: TechnologyCard[];
};
