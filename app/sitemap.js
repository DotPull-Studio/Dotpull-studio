import { pages } from "../content/catalog";
import { siteUrl } from "../lib/seo";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", ...pages.map((page) => page.path)].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
