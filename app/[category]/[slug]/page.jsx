import { notFound } from "next/navigation";
import { collections, pages } from "../../../content/catalog";
import { pageMetadata } from "../../../lib/seo";
import styles from "./page.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(({ category, slug }) => ({ category, slug }));
}

async function getPage(params) {
  const { category, slug } = await params;
  const page = pages.find(
    (item) => item.category === category && item.slug === slug,
  );
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }) {
  const { path, title, description } = await getPage(params);
  return pageMetadata(path, title, description);
}
export default async function Detail({ params }) {
  const page = await getPage(params);
  const collection = collections[page.category];
  const alignment = page.category === "guides" ? styles.guide : "";
  return (
    <>
      <div className="hero">
        <div className={`wrap block ${styles.heading} ${alignment}`}>
          <a href={"/#" + collection.id} className="label">
            {collection.title}
          </a>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <a className="btn" href="#contact">
            Échanger avec le studio
          </a>
        </div>
      </div>
      <article className={`wrap block ${styles.body} ${alignment}`}>
        {page.sections.map(({ title, paragraphs }) => (
          <section key={title}>
            <h2>{title}</h2>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}
        <aside>
          <h2>Pour aller plus loin</h2>
          {pages
            .filter((item) => item.category !== page.category)
            .map((item) => (
              <a key={item.path} href={item.path}>
                {item.title}
              </a>
            ))}
        </aside>
      </article>
    </>
  );
}
