import { services } from "./services";
import { guides } from "./guides";

export const collections = {
  services: {
    id: "expertises",
    title: "Expertises du studio et de ses partenaires",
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
