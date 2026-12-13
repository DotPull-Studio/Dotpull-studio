import { projects } from "@/content/projects";
import ProjectPreview from "@/components/projects/ProjectPreview";
import grid from "@/components/projects/ProjectGrid.module.css";
import styles from "./FeaturedProjects.module.css";

export default function FeaturedProjects() {
  return (
    <section className="wrap block" id="realisations">
      <div className={styles.heading}>
        <h2>Nos réalisations</h2>
        <a href="/realisations/">Toutes les réalisations</a>
      </div>
      <div className={grid.grid}>
        {projects.slice(0, 3).map((project) => (
          <article key={project.slug} className={styles.preview}>
            <ProjectPreview project={project} />
            <h3>
              <a
                href={
                  project.study
                    ? `/realisations/${project.slug}/`
                    : "/realisations/#" + project.slug
                }
              >
                {project.name}
                <span aria-hidden="true"> →</span>
              </a>
            </h3>
            <p>{project.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
