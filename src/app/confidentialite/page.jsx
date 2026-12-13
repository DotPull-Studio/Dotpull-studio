import { company, privacy, legalDraft } from "@/config/company";
import LegalPage, { Field } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

const title = "Politique de confidentialité";
export const metadata = {
  ...pageMetadata(
    "/confidentialite/",
    title,
    "Données traitées lors de la navigation et des demandes de contact, cookies, durées de conservation et exercice de vos droits.",
  ),
  robots: { index: !legalDraft },
};
export default function Privacy() {
  return (
    <LegalPage title={title}>
      <p>
        Cette politique concerne le site vitrine de DotPull Studio. Les outils
        SaaS présentés et les sites externes accessibles depuis le portfolio
        peuvent appliquer leurs propres règles de confidentialité.
      </p>
      <h2>Responsable du traitement</h2>
      <p>
        Le responsable du traitement est <Field value={company.owner} />,
        entrepreneur individuel exerçant sous le nom commercial DotPull Studio.
        Ses coordonnées figurent dans les{" "}
        <a href="/mentions-legales/">mentions légales</a>.
      </p>
      <h2 id="contact-donnees">Quand vous nous contactez</h2>
      <p>
        Les champs du formulaire sont obligatoires pour envoyer votre message.
        Votre nom permet de vous identifier, votre adresse e-mail de vous
        répondre et la description de votre projet de comprendre votre demande.
        Évitez de communiquer des données sensibles ou des mots de passe.
      </p>
      <p>
        Lors de l’envoi, le serveur du site vérifie les champs et transmet votre
        demande au studio par e-mail via Gmail. Le site ne conserve pas de copie
        du message dans une base de données. Les échanges sont conservés dans la
        messagerie du studio.
      </p>
      <p>
        Pour limiter les envois abusifs, le serveur associe temporairement un
        compteur de tentatives à votre adresse IP. Le compteur expire après une
        minute. Cette mesure repose sur notre intérêt légitime à protéger le
        formulaire.
      </p>
      {company.email && (
        <>
          <p>
            Lorsque vous demandez un devis en votre nom, nous utilisons les
            données nécessaires pour prendre les mesures précontractuelles que
            vous sollicitez. Pour une question générale ou une demande faite au
            nom d’une entreprise, nous nous fondons sur notre intérêt légitime à
            répondre aux sollicitations reçues.
          </p>
          <p>
            Conservation des demandes et des échanges :{" "}
            <Field value={privacy.contactRetention} />.
          </p>
        </>
      )}
      <h2>Navigation et journaux techniques</h2>
      <p>
        Lors de la consultation d’une page, votre navigateur communique
        notamment votre adresse IP, la page demandée et des informations sur
        votre navigateur à Vercel, notre hébergeur. Ces informations peuvent
        figurer dans ses journaux techniques. Le traitement nécessaire à la
        fourniture et à la sécurisation du site repose sur notre intérêt
        légitime à en assurer le bon fonctionnement.
      </p>
      <p>
        Le site ne crée pas de journal de navigation distinct de ceux de
        l’hébergeur.{" "}
        {privacy.logRetention ? (
          <>Durée de conservation chez Vercel : {privacy.logRetention}.</>
        ) : (
          <>
            La durée de conservation dépend du type de journal et des options
            d’hébergement. Vercel publie les{" "}
            <a href="https://vercel.com/docs/logs/runtime">
              durées de conservation des journaux d’exécution
            </a>{" "}
            selon l’abonnement. Ces durées ne couvrent pas nécessairement les
            journaux de sécurité de l’hébergeur.
          </>
        )}
      </p>
      <h2 id="cookies">Cookies et traceurs</h2>
      <p>
        DotPull Studio ne dépose aucun cookie publicitaire ou de mesure
        d’audience sur ce site. Si vous ouvrez un lien externe, le site de
        destination applique ses propres règles.
      </p>
      <p>
        Pour protéger le site contre les requêtes automatisées, Vercel peut
        demander à votre navigateur de passer un contrôle de sécurité. Si ce
        contrôle réussit, Vercel crée dans votre navigateur une{" "}
        <a href="https://vercel.com/docs/vercel-firewall/firewall-concepts#challenge-session">
          session de sécurité valable une heure
        </a>{" "}
        afin d’éviter de répéter le contrôle à chaque page.
      </p>
      <h2>Destinataires et transferts</h2>
      <p>
        Pour héberger et sécuriser le site, Vercel Inc. et ses sous-traitants
        peuvent traiter des données de navigation, dont votre adresse IP, en
        dehors de l’Espace économique européen (EEE), notamment aux États-Unis.
      </p>
      <p>
        Dans sa{" "}
        <a href="https://vercel.com/legal/privacy-notice">
          politique de confidentialité
        </a>
        , Vercel déclare avoir obtenu la certification du cadre de protection
        des données entre l’Union européenne et les États-Unis (Data Privacy
        Framework). Les transferts couverts par cette certification bénéficient
        de la décision d’adéquation de la Commission européenne.
      </p>
      <p>
        Lorsqu’aucune décision d’adéquation ne couvre le transfert, l’
        <a href="https://vercel.com/legal/dpa">
          accord de traitement des données de Vercel
        </a>{" "}
        prévoit notamment le recours aux clauses contractuelles types de la
        Commission européenne. Vous pouvez consulter ces dispositions à l’annexe
        3 de l’accord ou demander une copie des garanties applicables en{" "}
        <a href="#droits">contactant DotPull Studio</a>.
      </p>
      {company.email && (
        <>
          <p>
            Au sein du studio, seules les personnes chargées du suivi de votre
            demande ont vocation à consulter votre message. Les prestataires
            techniques peuvent traiter les données nécessaires au fonctionnement
            du site et de la messagerie.
          </p>
          <p>
            Prestataires et autres destinataires concernés :{" "}
            <Field value={privacy.providers} />.
          </p>
        </>
      )}
      <h2 id="droits">Exercer vos droits</h2>
      <p>
        Vous pouvez demander l’accès à vos données, leur rectification, leur
        effacement ou la limitation de leur traitement, dans les conditions
        prévues par le RGPD. Vous pouvez vous opposer, pour des raisons tenant à
        votre situation particulière, aux traitements fondés sur l’intérêt
        légitime. Le droit à la portabilité s’applique lorsque les conditions
        légales sont réunies.
      </p>
      <p>
        Pour exercer vos droits, écrivez à DotPull Studio, {company.address}
        {company.email && <> ou par e-mail à {company.email}</>}. Précisez votre
        demande et les informations utiles pour retrouver vos échanges.
      </p>
      <p>
        Vous pouvez également{" "}
        <a href="https://www.cnil.fr/fr/plaintes">
          adresser une réclamation à la CNIL
        </a>
        .
      </p>
    </LegalPage>
  );
}
