import { siteConfig } from "@/lib/site";

export function pageTitle(title?: string) {
  return title ? `${title} | ${siteConfig.shortName}` : `${siteConfig.name} | ${siteConfig.tagline}`;
}

export function pageDescription(description?: string) {
  return description || siteConfig.description;
}
