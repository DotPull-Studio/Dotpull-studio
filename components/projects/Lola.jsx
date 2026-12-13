import styles from "./Lola.module.css";
export default function Lola() {
  return (
    <section className={styles.band} id="lola" aria-labelledby="titre-lola">
      <div className={"wrap " + styles.inner}>
        <img
          src="/realisations/lola/logo.png"
          width="1107"
          height="508"
          alt="Lola"
        />
        <div>
          <h2 id="titre-lola">
            Lola, notre outil SaaS pour la recherche d’emploi
          </h2>
          <p>
            Nous avons conçu Lola pour simplifier les démarches des candidats,
            limiter les saisies répétitives et rendre leur recherche d’emploi
            plus efficace.
          </p>
          <strong>Pas encore disponible en ligne</strong>
        </div>
      </div>
    </section>
  );
}
