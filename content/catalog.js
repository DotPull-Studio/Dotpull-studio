import { services } from "./services";
import { guides } from "./guides";

export const collections = {
  services: {
    id: "expertises",
    title: "Nos services aux entreprises",
    items: services,
  },
  guides: { id: "guides", title: "Guides pratiques", items: guides },
};
export const pages = Object.entries(collections).flatMap(
  ([category, { items }]) =>
    items.map((item) => ({
      ...item,
      category,
      path: "/" + category + "/" + item.slug + "/",
    })),
);
