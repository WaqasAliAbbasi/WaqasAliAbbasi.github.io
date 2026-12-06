import type { Metadata } from "next";

import portrait from "@/assets/portrait.jpg";

export const SITE_URL = "https://waqasali.dev";
export const GITHUB_REPO_URL =
  "https://github.com/WaqasAliAbbasi/WaqasAliAbbasi.github.io";

/** One sentence on what I work on: the meta description for the site. */
export const SITE_DESCRIPTION =
  "Software engineer working on distributed data infrastructure in Rust and Kubernetes, and on developer experience.";

/**
 * The Open Graph fields every page shares. A page that sets its own
 * `openGraph` replaces the layout's whole object rather than merging into it,
 * so it spreads this in to keep the portrait and the large card.
 */
export const OPEN_GRAPH: Metadata["openGraph"] = {
  siteName: "Waqas Ali",
  locale: "en_US",
  type: "website",
  images: [
    { url: portrait.src, width: portrait.width, height: portrait.height },
  ],
};
