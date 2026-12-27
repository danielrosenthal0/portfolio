import type { StaticImageData } from "next/image";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string; // also the link to it on the main page, e.g. /#metrohedron
  title: string;
  tagline: string; // one line, shown in the list
  summary: string; // two or three sentences
  date: string; // M/YYYY
  tech?: string[];
  links?: ProjectLink[];
  image?: { src: StaticImageData; alt: string };
  video?: string; // uses image as its cover
  featured?: boolean; // shown large at the top instead of in the list
};
