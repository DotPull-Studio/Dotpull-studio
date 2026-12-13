export default function Studio() {
  return (
    <section id="studio">
      <div className="wrap split block">
        <div>
          <h2>Le studio</h2>
          <p>
            DotPull Studio est né de l’envie de créer nos propres outils SaaS et
            d’aider les entreprises à améliorer leurs façons de travailler. Ce
            qui nous passionne, c’est de trouver comment simplifier un travail
            qui se répète, parfois des dizaines de fois par jour.
          </p>
          <a className="btn" href="/studio/">
            Découvrir le studio
          </a>
        </div>
        <div id="approche">
          <h3>Travailler avec le studio</h3>
          <details open>
            <summary>Comprendre votre métier avant de coder</summary>
            <p>
              Lors du premier rendez-vous, vous nous montrez comment vous
              travaillez. Si vous recopiez une commande d’un outil à l’autre,
              par exemple, nous cherchons avec vous pourquoi. Parfois, un simple
              réglage suffit à éviter la double saisie.
            </p>
          </details>
          <details>
            <summary>Être francs sur nos limites</summary>
            <p>
              Si votre projet demande une expertise que nous n’avons pas ou si
              nous ne pouvons pas tenir votre délai, nous vous le disons dès le
              départ. Avec votre accord, nous pouvons vous mettre en relation
              avec un spécialiste de notre réseau.
            </p>
          </details>
          <details>
            <summary>Faire évoluer le projet avec vous</summary>
            <p>
              Vous essayez une première version dans vos conditions habituelles.
              Vos retours nous aident à décider ensemble quoi simplifier, quoi
              garder et ce qui peut attendre. Pour nous, une collaboration
              réussie, c’est aussi quand vous pensez à nous rappeler pour
              discuter de la suite.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
