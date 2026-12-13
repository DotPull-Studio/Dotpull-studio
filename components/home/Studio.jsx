export default function Studio() {
  return (
    <section className="soft" id="studio">
      <div className="wrap split block">
        <div>
          <div className="label">Le studio</div>
          <h2>
            DotPull Studio<span>.</span>
          </h2>
          <p>
            En tant qu’éditeur de produits SaaS, nous partons d’un problème
            précis rencontré par des utilisateurs pour concevoir et développer
            nos propres solutions en interne.
          </p>
          <p>
            Côté conseil et développement web, nous aidons les entreprises à
            choisir leurs outils, à définir leurs priorités et à créer les
            applications dont leurs équipes ont besoin.
          </p>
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
