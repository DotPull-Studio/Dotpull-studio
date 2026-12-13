import { pages } from "../content/catalog";
import { projects } from "../content/projects";
import { siteUrl } from "../lib/seo";
import { legalDraft } from "../config/company";
export const dynamic = "force-static";
export default function sitemap() {
  const legalPages = legalDraft
    ? []
    : ["/mentions-legales/", "/confidentialite/"];
  return [
    "/",
    "/realisations/",
    "/studio/",
    ...projects
      .filter((project) => project.study)
      .map((project) => `/realisations/${project.slug}/`),
    ...legalPages,
    ...pages.map((page) => page.path),
  ].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
