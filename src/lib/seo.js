export const siteUrl = new URL(
  process.env.SITE_URL || "https://dotpull-studio.fr",
);
export function pageMetadata(path, heading, description) {
  const title = heading + " | DotPull Studio";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "DotPull Studio",
      images: ["/bureau.webp"],
      locale: "fr_FR",
      type: "website",
    },
  };
}
