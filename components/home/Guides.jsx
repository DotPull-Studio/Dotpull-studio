import { collections, pages } from "../../content/catalog";

export default function Guides() {
  const { id, title } = collections.guides;
  return (
    <section className="wrap block" id={id}>
      <h2>{title}</h2>
      <div className="cols">
        {pages
          .filter((page) => page.category === "guides")
          .map((page) => (
            <article key={page.path}>
              <h3 id={page.slug}>{page.title}</h3>
              <p>{page.summary}</p>
              <a href={page.path} aria-describedby={page.slug}>
                Lire le guide
              </a>
            </article>
          ))}
      </div>
    </section>
  );
}
