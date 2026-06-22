import { siteConfig } from "@/constants/site";

/** Append cache-buster when static images are replaced under the same filename. */
export function assetUrl(path: string): string {
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}v=${siteConfig.assetVersion}`;
}
