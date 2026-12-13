import Studio from "../components/home/Studio";
import Project from "../components/projects/Project";
import { projects } from "../content/projects";
import Illustration from "../components/home/Illustration";
import Collection from "../components/home/Collection";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "/",
  "Éditeur SaaS, développement web et conseil",
  "DotPull Studio édite ses propres produits SaaS, développe des sites et applications web sur mesure et conseille les entreprises dans leurs choix techniques.",
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div className="intro">
            <div className="label">DotPull Studio</div>
            <h1>
              Édition SaaS,
              <br />
              développement
              <br />
              <span>web & conseil.</span>
            </h1>
            <p>
              Nous éditons nos propres produits SaaS. Pour les entreprises, nous
              développons des sites et applications web sur mesure et les
              conseillons dans leurs choix techniques.
            </p>
            <div className="actions">
              <a className="btn" href="/realisations/">
                Nos réalisations
              </a>
              <a className="btn outline" href="#expertises">
                Nos expertises
              </a>
            </div>
          </div>
          <Illustration />
        </div>
      </section>
      <section className="wrap block">
        <Project project={projects[0]} featured />
      </section>
      <div className="soft">
        <Collection category="services" />
      </div>
      <Studio />
      <div className="soft">
        <Collection category="guides" />
      </div>
    </>
  );
}
