"use client";
import { useEffect, useRef } from "react";
import ProjectPreview from "./ProjectPreview";
import styles from "./Project.module.css";

export default function Project({ project }) {
  const details = useRef(null);
  useEffect(() => {
    const reveal = () => {
      if (location.hash === "#" + project.slug) details.current.open = true;
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [project.slug]);
  return (
    <article id={project.slug} className={styles.project}>
      <ProjectPreview project={project} />
      <div className={styles.copy}>
        <h2>{project.name}</h2>
        <p>{project.subtitle}</p>
        <details ref={details}>
          <summary>Détails du projet</summary>
          <p>{project.description}</p>
          {project.detail && <p>{project.detail}</p>}
        </details>
        <div className={styles.actions}>
          {project.study && (
            <a
              className="btn"
              href={`/realisations/${project.slug}/`}
              aria-label={`Étude de cas — ${project.name}`}
            >
              Étude de cas
            </a>
          )}
          <a
            href={project.url}
            aria-label={project.action + " — " + project.name}
          >
            {project.action}
          </a>
        </div>
      </div>
    </article>
  );
}
