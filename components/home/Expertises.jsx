import { collections, pages } from "../../content/catalog";
import Tools from "./Tools";
export default function Expertises() {
  const services = pages.filter((page) => page.category === "services");
  return (
    <section id="expertises" className="wrap">
      <h2>{collections.services.title}</h2>
      <div className="cols">
        <article>
          <svg aria-hidden="true" viewBox="0 0 32 32">
            <rect x="3" y="5" width="26" height="22" rx="2" />
            <path d="M3 11H29M12 11V27M7 8H8M10 8H11M16 16H24M16 20H21" />
          </svg>
          <h3>Outils SaaS</h3>
          <p>
            Nous créons nos propres outils en ligne. Pour chaque produit, nous
            identifions une tâche récurrente et cherchons comment la simplifier.
          </p>
          <a href="#lola">Découvrir Lola</a>
        </article>
        {services.map((service) => (
          <article key={service.path}>
            <svg aria-hidden="true" viewBox="0 0 32 32">
              {service.slug === "conseil-accompagnement" ? (
                <path d="M4 4H21V17H10L4 22V4ZM14 21V24H22L28 29V11H25M9 9H16M9 12H14" />
              ) : (
                <path d="M10 8L2 16L10 24M22 8L30 16L22 24M19 4L13 28" />
              )}
            </svg>
            <h3>{service.shortTitle || service.title}</h3>
            <p>{service.summary}</p>
            <a href={service.path}>{service.linkLabel || service.title}</a>
          </article>
        ))}
      </div>
      <Tools />
    </section>
  );
}
