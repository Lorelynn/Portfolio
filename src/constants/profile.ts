import type {
  AboutConfig,
  FooterConfig,
  HeaderConfig,
  HeroConfig,
} from "../types";
import { SECTIONS } from "./sections";

const FULL_NAME = "Michelle Lusiana Prasetya";

export const HEADER_CONFIG: HeaderConfig = {
  logoKey: "nav.logo",
};

export const HERO_CONFIG: HeroConfig = {
  title: FULL_NAME,
  subtitleKey: "hero.subtitle",
  ctaLabelKey: "hero.cta",
  ctaHref: `#${SECTIONS.about.id}`,
};

export const ABOUT_CONFIG: AboutConfig = {
  photo: "/Photo/profile.png",
  photoAlt: FULL_NAME,
  headingKey: "about.heading",
  descriptionKey: "about.description",
};

export const FOOTER_CONFIG: FooterConfig = {
  name: FULL_NAME,
};
