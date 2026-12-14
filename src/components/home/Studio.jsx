export default function Studio() {
  return (
    <section id="studio">
      <div className="wrap split block">
        <div>
          <h2>Le studio</h2>
          <p>
            Ce qui nous passionne chez DotPull Studio, c’est de découvrir des
            métiers différents et de comprendre les problèmes que vous
            rencontrez. Avec vous, nous traduisons les besoins de vos équipes et
            de vos clients en fonctionnalités web.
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
              Qui utilisera votre site ou votre application ? Que doit pouvoir
              faire chaque personne ? Dès le premier rendez-vous, nous précisons
              ensemble les règles de votre métier et les priorités de la
              première version.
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
