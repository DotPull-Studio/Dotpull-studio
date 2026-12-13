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
            Nous réunissons conseil et développement au sein d’un même studio.
            Vous pouvez nous confier une question technique précise ou la
            réalisation complète d’un produit.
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
