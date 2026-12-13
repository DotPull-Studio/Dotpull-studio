import Studio from "../components/home/Studio";
import Expertises from "../components/home/Expertises";
import Guides from "../components/home/Guides";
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
            <h1>Création d’outils SaaS, développement web et conseil</h1>
            <p>
              Nous créons nos propres outils SaaS. Nous proposons aussi du
              développement web sur mesure et des conseils techniques aux
              entreprises et aux particuliers.
            </p>
            <div className="links">
              <a className="btn" href="/realisations/">
                Voir nos réalisations
              </a>
              <a href="#expertises">Voir les expertises</a>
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
      <Expertises />
      <Studio />
      <Guides />
    </>
  );
}
