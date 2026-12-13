export default function Expertises() {
  return (
    <section id="expertises" className="wrap block">
      <h2>
        Nos expertises<span>.</span>
      </h2>
      <div className="cards">
        <article>
          <svg viewBox="0 0 32 32">
            <path d="M2 10L16 3L30 10L16 17Z M2 16L16 23L30 16M2 22L16 29L30 22" />
          </svg>
          <h3>Produits SaaS</h3>
          <p>
            De la première maquette à la mise en ligne, nous développons votre
            service par abonnement.
          </p>
          <details>
            <summary>En savoir plus</summary>
            <p>
              Pour lancer une plateforme de réservation, nous pouvons commencer
              par le calendrier et la prise de rendez-vous, puis intégrer le
              paiement et les rappels.
            </p>
          </details>
        </article>
        <article>
          <svg viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="13" />
            <path d="M22 10L18 18L10 22L14 14Z" />
          </svg>
          <h3>Conseil</h3>
          <p>
            Nous examinons vos outils et vos contraintes pour vous aider à
            choisir une solution technique.
          </p>
          <details>
            <summary>En savoir plus</summary>
            <p>
              Faut-il faire évoluer votre logiciel ou le remplacer ? Nous
              comparons les coûts, les risques et les délais de chaque scénario
              avec votre équipe.
            </p>
          </details>
        </article>
        <article>
          <svg viewBox="0 0 32 32">
            <path d="M9 9L2 16L9 23M23 9L30 16L23 23M19 4L13 28" />
          </svg>
          <h3>Développement sur mesure</h3>
          <p>
            Nous créons des applications web et des logiciels adaptés au travail
            quotidien de vos équipes.
          </p>
          <details>
            <summary>En savoir plus</summary>
            <p>
              Pour éviter la double saisie, nous pouvons connecter votre espace
              client à votre logiciel de gestion et automatiser le suivi des
              commandes.
            </p>
          </details>
        </article>
      </div>
    </section>
  );
}
