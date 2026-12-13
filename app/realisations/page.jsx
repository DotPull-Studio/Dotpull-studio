import Project from "../../components/projects/Project";
import { categories, projects } from "../../content/projects";
import { pageMetadata } from "../../lib/seo";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/realisations/",
  "Nos réalisations web et SaaS",
  "Découvrez les réalisations de DotPull Studio, dont le site du restaurant Neptune à Biscarrosse Plage, en version ordinateur et mobile.",
);

export default function Portfolio() {
  const groups = Object.entries(categories)
    .map(([key, title]) => ({
      key,
      title,
      items: projects.filter((project) => project.category === key),
    }))
    .filter((group) => group.items.length);
  return (
    <>
      <section className="hero">
        <div className={"wrap " + styles.intro}>
          <div className="label">DotPull Studio</div>
          <h1>
            Nos réalisations<span>.</span>
          </h1>
          <p>
            Nous développons des sites web pour les entreprises et éditons nos
            propres produits SaaS. Découvrez ici une sélection de nos projets.
          </p>
          {groups.length > 1 && (
            <div className={styles.links}>
              {groups.map((group) => (
                <a key={group.key} href={"#" + group.key}>
                  {group.title}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
      {groups.map((group) => (
        <section
          className="wrap block"
          key={group.key}
          id={group.key}
          aria-label={group.title}
        >
          {group.items.map((project) => (
            <Project key={project.slug} project={project} />
          ))}
        </section>
      ))}
    </>
  );
}
