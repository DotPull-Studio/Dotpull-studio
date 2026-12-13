import { collections, pages } from "../../content/catalog";
function Icon({ category, slug }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      {category === "guides" ? (
        <path d="M6 3H21L26 8V29H6ZM11 12H21M11 17H21M11 22H17" />
      ) : slug === "conseil-accompagnement" ? (
        <>
          <circle cx="16" cy="16" r="13" />
          <path d="M22 10L18 18L10 22Z" />
        </>
      ) : (
        <path d="M9 9L2 16L9 23M23 9L30 16L23 23M19 4L13 28" />
      )}
    </svg>
  );
}
export default function Collection({ category }) {
  const { id, title } = collections[category];
  return (
    <section className="wrap block" id={id}>
      <h2>
        {title}
        <span>.</span>
      </h2>
      <div className="cards">
        {pages
          .filter((page) => page.category === category)
          .map((page) => (
            <article className="card" key={page.path}>
              <Icon {...page} />
              <h3 id={page.slug}>{page.title}</h3>
              <p>{page.summary}</p>
              <a href={page.path} aria-describedby={page.slug}>
                {category === "guides"
                  ? "Lire le guide"
                  : "Découvrir la prestation"}
              </a>
            </article>
          ))}
      </div>
    </section>
  );
}
