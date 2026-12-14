import { pageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/studio/",
  "Le studio, notre histoire et nos convictions",
  "Découvrez comment DotPull Studio conçoit des sites et applications web à partir des besoins métier de ses clients et développe ses propres produits SaaS.",
);

export default function StudioPage() {
  return (
    <article>
      <header className="hero">
        <div className={`wrap block ${styles.intro}`}>
          <div>
            <div className="label">DotPull Studio</div>
            <h1>Comprendre votre métier avant de coder</h1>
            <p>
              Un projet web commence par une question. Qu’est-ce que vos équipes
              ou vos clients ont du mal à faire aujourd’hui ? La réponse guide
              la conception de votre site ou de votre application.
            </p>
            <div className="links">
              <a className="btn" href="#approche">
                Notre façon de travailler
              </a>
              <a href="/realisations/">Nos réalisations</a>
            </div>
          </div>
          <aside className={styles.name}>
            <img src="/logo.png" width="100" height="100" alt="" />
            <h2>Pourquoi DotPull ?</h2>
            <p>
              « Dot » signifie « point » en anglais. « Pull » vient de la
              commande <code>git pull</code>. Les développeurs l’utilisent pour
              récupérer les modifications d’un projet partagé et les intégrer à
              leur version de travail.
            </p>
          </aside>
        </div>
      </header>

      <section className={`wrap block ${styles.story}`}>
        <h2>À l’origine du studio</h2>
        <div>
          <p>
            Nous avons créé DotPull Studio par goût du développement web et par
            curiosité pour les métiers de nos clients. Ce qui nous intéresse,
            c’est de comprendre les décisions que vous prenez au quotidien et
            les difficultés que vous rencontrez. Ces échanges nous aident à
            concevoir des interfaces adaptées à votre activité.
          </p>
          <p>
            Le développement web sur mesure est aujourd’hui au cœur de notre
            activité. Nous accompagnons les entreprises et les particuliers dans
            leurs choix techniques, de la conception à la mise en ligne de leur
            site ou de leur application.
          </p>
          <p>
            Nous voulions pouvoir suivre une idée dans la durée, depuis la
            découverte d’une difficulté jusqu’aux améliorations apportées au fil
            des usages. C’est pourquoi nous développons et éditons nos propres
            outils SaaS. Nous choisissons le problème à résoudre et nous prenons
            en charge la conception du produit et son évolution.
          </p>
        </div>
      </section>

      <section id="approche" className="hero">
        <div className="wrap block">
          <h2>Comment se passe un projet avec nous ?</h2>
          <div className="cols">
            <article>
              <h3>Observer le travail réel</h3>
              <p>
                Nous commençons par vous écouter et observer votre façon de
                travailler. Ensemble, nous identifions les contraintes de votre
                métier et les priorités qui guideront la conception.
              </p>
            </article>
            <article>
              <h3>Expliquer les choix</h3>
              <p>
                Nous vous présentons les avantages et les limites de chaque
                option, ainsi que son coût, ses délais et ses besoins de
                maintenance. Vous disposez ainsi des éléments pour décider.
              </p>
              <a href="/services/conseil-accompagnement/">
                Découvrir le conseil
              </a>
            </article>
            <article>
              <h3>Essayer ensemble</h3>
              <p>
                Vous testez les premières versions dans vos conditions de
                travail habituelles. Vos retours orientent les améliorations et
                nous permettent de revoir les priorités ensemble.
              </p>
              <a href="/services/developpement-web-logiciel/">
                Le développement web
              </a>
            </article>
          </div>
        </div>
      </section>

      <div className={`wrap block ${styles.chapters}`}>
        <section className={styles.story}>
          <h2>Des outils simples à faire évoluer</h2>
          <div>
            <p>
              Nous cherchons d’abord à comprendre ce qui fonctionne déjà et
              mérite d’être préservé. Avant d’ajouter une fonctionnalité, nous
              évaluons avec vous son utilité et l’effort qu’elle demandera au
              quotidien.
            </p>
            <p>
              Cette recherche de simplicité guide aussi nos choix techniques.
              Nous voulons que les personnes qui reprendront le développement
              puissent comprendre nos décisions et adapter l’outil à l’évolution
              de votre métier.
            </p>
          </div>
        </section>
        <section className={styles.story}>
          <h2>La confiance se construit aussi quand on dit non</h2>
          <div>
            <p>
              Nous vous indiquons dès le départ ce que nous pouvons prendre en
              charge et dans quels délais. Lorsqu’une difficulté remet en cause
              un engagement, nous vous en parlons pour décider ensemble de la
              suite.
            </p>
            <p>
              Au fil des projets, nous avons rencontré des spécialistes de
              différents métiers. Quand une demande dépasse notre domaine, nous
              vous expliquons quelle compétence chercher et, avec votre accord,
              nous vous orientons vers un partenaire de notre réseau.
            </p>
            <p>
              Nous souhaitons construire des relations durables. La franchise de
              nos échanges et la qualité de notre écoute comptent autant pour
              nous que le travail livré.
            </p>
          </div>
        </section>
        <section className={styles.story}>
          <h2>Le studio que nous voulons construire</h2>
          <div>
            <p>
              D’ici cinq ans, nous aimerions ouvrir nos premiers locaux et
              réunir cinq développeurs à temps plein autour d’une même passion
              pour la création de produits. Notre ambition est de faire de
              l’édition de SaaS l’activité principale de DotPull Studio.
            </p>
            <p>
              En grandissant, nous tenons à préserver le temps passé auprès des
              personnes qui utilisent nos outils. Leurs besoins continueront de
              guider les priorités du studio.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
