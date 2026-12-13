import styles from "./Project.module.css";

export default function Project({ project, featured = false }) {
  return (
    <article id={project.slug} className={styles.project}>
      <div className={styles.visual}>
        <img
          className={styles.desktop}
          src={project.desktop}
          alt={"Accueil de " + project.name + " sur ordinateur"}
          width="1440"
          height="920"
          loading={featured ? "lazy" : "eager"}
        />
        {project.mobile && (
          <img
            className={styles.mobile}
            src={project.mobile}
            alt={"Accueil de " + project.name + " sur mobile"}
            width="390"
            height="844"
            loading={featured ? "lazy" : "eager"}
          />
        )}
      </div>
      <div className={styles.copy}>
        <div className="label">
          {featured
            ? "Projet à la une"
            : project.category === "saas"
              ? "SaaS du studio"
              : "Site web"}
        </div>
        <h2>
          {project.name}
          <span>.</span>
        </h2>
        <strong>{project.subtitle}</strong>
        <p>{featured ? project.summary : project.description}</p>
        {!featured && project.detail && <p>{project.detail}</p>}
        <a
          className={featured ? "btn outline" : "btn"}
          href={featured ? "/realisations/" : project.url}
        >
          {featured ? "Voir nos réalisations" : project.action}
        </a>
      </div>
    </article>
  );
}
