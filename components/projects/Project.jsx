import styles from "./Project.module.css";

export default function Project({ project }) {
  return (
    <article id={project.slug} className={styles.project}>
      <div className={styles.visual}>
        <img
          className={styles.desktop}
          src={project.desktop}
          alt={"Accueil de " + project.name + " sur ordinateur"}
          width="1440"
          height="920"
        />
        {project.mobile && (
          <img
            className={styles.mobile}
            src={project.mobile}
            alt={"Accueil de " + project.name + " sur mobile"}
            width="390"
            height="844"
          />
        )}
      </div>
      <div className={styles.copy}>
        <h2>{project.name}</h2>
        <p>{project.subtitle}</p>
        <details>
          <summary>Détails du projet</summary>
          <p>{project.description}</p>
          {project.detail && <p>{project.detail}</p>}
        </details>
        <a
          className="btn"
          href={project.url}
          aria-label={project.action + " — " + project.name}
        >
          {project.action}
        </a>
      </div>
    </article>
  );
}
