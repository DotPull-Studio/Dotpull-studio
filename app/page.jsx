import Studio from "../components/home/Studio";
import Illustration from "../components/home/Illustration";
import Collection from "../components/home/Collection";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "/",
  "Développement web et conseil aux entreprises",
  "DotPull Studio accompagne les entreprises dans leurs choix techniques et développe des sites web et des logiciels métier. Découvrez nos services et nos guides.",
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div className="intro">
            <div className="label">DotPull Studio</div>
            <h1>
              Studio de
              <br />
              développement
              <br />
              <span>web & logiciel.</span>
            </h1>
            <p>
              Nous accompagnons les entreprises dans leurs choix techniques et
              développons leurs sites web et logiciels sur mesure.
            </p>
            <div className="actions">
              <a className="btn" href="#contact">
                Parlons de votre projet
              </a>
              <a className="btn outline" href="#expertises">
                Nos expertises
              </a>
            </div>
          </div>
          <Illustration />
        </div>
      </section>
      <Collection category="services" />
      <Studio />
      <Collection category="guides" />
    </>
  );
}
