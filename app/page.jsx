import Studio from "../components/home/Studio";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Expertises from "../components/home/Expertises";
import Guides from "../components/home/Guides";
import Lola from "../components/projects/Lola";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "/",
  "Création d’outils SaaS, développement web et conseil",
  "DotPull Studio crée ses propres outils SaaS et propose du développement web sur mesure et des conseils techniques aux entreprises et aux particuliers.",
);
export default function Home() {
  return (
    <>
      <section className="banner">
        <div className="wrap">
          <div className="intro">
            <strong>DotPull Studio</strong>
            <h1>Sites et applications web sur mesure</h1>
            <p>
              Du portfolio au site de réservation, nous concevons des sites
              pour les entreprises et les particuliers. Nous vous conseillons
              sur le choix de vos outils et éditons nos propres solutions SaaS.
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
