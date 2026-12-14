import Studio from "@/components/home/Studio";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Expertises from "@/components/home/Expertises";
import Guides from "@/components/home/Guides";
import Lola from "@/components/projects/Lola";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "/",
  "Développement web sur mesure, conseil et édition SaaS",
  "DotPull Studio développe des sites et applications web adaptés à votre métier, conseille les entreprises et les particuliers et édite ses propres outils SaaS.",
);
export default function Home() {
  return (
    <>
      <section className="banner">
        <div className="wrap">
          <div className="intro">
            <strong>DotPull Studio</strong>
            <h1>Le développement web au service de votre métier</h1>
            <p>
              Nous concevons des sites et applications web sur mesure pour les
              entreprises et les particuliers. Nous vous conseillons dans vos
              choix techniques et éditons nos propres produits SaaS.
            </p>
            <div className="links">
              <a className="btn" href="#contact">
                Parler de votre projet
              </a>
              <a href="#realisations">Voir nos réalisations</a>
            </div>
          </div>
        </div>
        <img
          src="/bureau.webp"
          fetchPriority="high"
          alt=""
          width="1536"
          height="1024"
        />
      </section>
      <FeaturedProjects />
      <Lola />
      <Expertises />
      <Studio />
      <Guides />
    </>
  );
}
