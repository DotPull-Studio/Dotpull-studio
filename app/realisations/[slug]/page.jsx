import { notFound } from "next/navigation";
import { projects } from "../../../content/projects";
import { pageMetadata } from "../../../lib/seo";
import ProjectPreview from "../../../components/projects/ProjectPreview";
import StudyGallery from "../../../components/projects/StudyGallery";
import styles from "./page.module.css";

const studies = projects.filter((project) => project.study);
export const dynamicParams = false;
export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}
async function resolveProject(params) {
  const { slug } = await params;
  const project = studies.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}
export async function generateMetadata({ params }) {
  const project = await resolveProject(params);
  const meta = pageMetadata(
    `/realisations/${project.slug}/`,
    project.name + " – Étude de cas",
    project.summary,
  );
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images: [project.desktop] },
  };
}
export default async function ProjectStudy({ params }) {
  const project = await resolveProject(params);
  const { study } = project;
  return (
    <>
      <div className="hero">
        <div className={"wrap block " + styles.top}>
          <div>
            <a href="/realisations/" className="label">
              Nos réalisations
            </a>
            <h1>{project.name}</h1>
            <p>{project.subtitle}</p>
            <div className="links">
              <a className="btn" href="#contact">
                Discuter d’un projet similaire
              </a>
              <a href={project.url}>{project.action}</a>
            </div>
          </div>
          <ProjectPreview project={project} />
        </div>
      </div>
      <article className={"wrap block " + styles.body}>
        <div className={styles.context}>
          <div>
            <h2>{study.headline}</h2>
            <p>{study.challenge}</p>
          </div>
          <aside>
            <h3>Technologies et outils</h3>
            <ul>
              {study.technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
        <div className={styles.feature}>
          <StudyGallery
            name={project.name}
            desktop={project.desktop}
            mobile={project.mobile}
            focus={`/realisations/${project.slug}/focus.jpg`}
            caption={study.caption}
          />
          <div>
            <h3>{study.choice}</h3>
            <p>{project.description}</p>
            <h3>{study.focus}</h3>
            <p>{study.explanation}</p>
          </div>
        </div>
        <aside className={styles.more}>
          <h2>Autres réalisations</h2>
          {studies
            .filter((item) => item !== project)
            .map((item) => (
              <a href={`/realisations/${item.slug}/`} key={item.slug}>
                {item.name}
              </a>
            ))}
        </aside>
      </article>
    </>
  );
}
