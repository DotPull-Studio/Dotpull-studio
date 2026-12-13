export default function Studio() {
  return (
    <section id="studio">
      <div className="wrap split block">
        <div>
          <h2>Le studio</h2>
          <p>
            Chaque outil SaaS du studio part d’un problème concret. Nous
            étudions comment les utilisateurs s’y prennent aujourd’hui pour
            identifier les étapes que notre outil peut simplifier.
          </p>
          <p>
            Nous accompagnons les entreprises et les particuliers dans leurs
            projets web, du choix des outils à la mise en ligne d’un site
            personnel ou d’une application métier.
          </p>
          <a className="btn" href="#contact">
            Parler de votre projet
          </a>
        </div>
        <div id="approche">
          <h3>Notre approche</h3>
          <details open>
            <summary>Comprendre vos usages</summary>
            <p>
              Nous partons d’une situation concrète vécue par vos utilisateurs
              pour définir les priorités de la première version.
            </p>
          </details>
          <details>
            <summary>Construire avec vous</summary>
            <p>
              Vous testez les fonctionnalités au fil du développement. Vos
              retours guident les ajustements avant la mise en ligne.
            </p>
          </details>
          <details>
            <summary>Préparer la suite</summary>
            <p>
              Nous préparons le déploiement, documentons les choix techniques et
              identifions avec vous les prochaines évolutions.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
