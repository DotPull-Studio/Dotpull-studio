import styles from "./Project.module.css";
export default function ProjectPreview({ project }) {
  return (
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
  );
}
