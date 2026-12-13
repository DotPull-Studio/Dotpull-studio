import grid from "../../components/projects/ProjectGrid.module.css";
import Project from "../../components/projects/Project";
import Lola from "../../components/projects/Lola";
import { categories, projects } from "../../content/projects";
import { pageMetadata } from "../../lib/seo";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/realisations/",
  "Nos réalisations web et SaaS",
  "Découvrez trois études de cas web et Lola, l’outil SaaS développé par DotPull Studio pour la recherche d’emploi.",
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
          <h1>Nos réalisations</h1>
          <p>
            Découvrez nos choix de conception à travers trois projets web et
            notre outil SaaS, Lola.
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
          className={"wrap block " + grid.grid}
          key={group.key}
          id={group.key}
          aria-label={group.title}
        >
          {group.items.map((project) => (
            <Project key={project.slug} project={project} />
          ))}
        </section>
      ))}
      <Lola />
    </>
  );
}
