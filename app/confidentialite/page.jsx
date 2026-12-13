import { company, privacy, legalDraft } from "../../config/company";
import LegalPage, { Field } from "../../components/legal/LegalPage";
import { pageMetadata } from "../../lib/seo";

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
        Les champs du formulaire sont obligatoires pour préparer votre e-mail.
        Votre nom permet de vous identifier, votre adresse e-mail de vous
        répondre et la description de votre projet de comprendre votre demande.
        Évitez de communiquer des données sensibles ou des mots de passe.
      </p>
      <p>
        Le bouton « Préparer l’e-mail » transmet les champs à votre application
        de messagerie pour créer un brouillon. Le formulaire ne les enregistre
        pas sur le serveur du site. Vous pouvez relire, modifier ou supprimer ce
        brouillon. Le studio ne reçoit le message que si vous l’envoyez à une
        adresse valide.
      </p>
      {!company.email && (
        <p>
          Le formulaire utilise actuellement une adresse fictive. Pour vos
          essais, utilisez des données fictives et n’envoyez pas le brouillon.
        </p>
      )}
      <p>
        Lorsque vous demandez un devis en votre nom, nous utilisons les données
        nécessaires pour prendre les mesures précontractuelles que vous
        sollicitez. Pour une question générale ou une demande faite au nom d’une
        entreprise, nous nous fondons sur notre intérêt légitime à répondre aux
        sollicitations reçues.
      </p>
      <p>
        Conservation des demandes et des échanges :{" "}
        <Field value={privacy.contactRetention} />.
      </p>
      <h2>Navigation et journaux techniques</h2>
      <p>
        Lors de la consultation d’une page, votre navigateur communique
        notamment votre adresse IP, la page demandée et des informations sur
        votre navigateur à l’infrastructure d’hébergement. Le traitement
        nécessaire à la fourniture et à la sécurisation du site repose sur notre
        intérêt légitime à en assurer le bon fonctionnement.
      </p>
      <p>
        Conservation des journaux techniques :{" "}
        <Field value={privacy.logRetention} />.
      </p>
      <h2 id="cookies">Cookies et traceurs</h2>
      <p>
        Le site ne comporte aucun outil publicitaire ou de mesure d’audience
        intégré par DotPull Studio. Les captures des réalisations sont hébergées
        sur ce site. Si vous ouvrez un lien externe, le site de destination
        applique ses propres règles.
      </p>
      <p>
        Cookies et traceurs liés à l’hébergement :{" "}
        <Field value={privacy.hostingCookies} />.
      </p>
      <h2>Destinataires et transferts</h2>
      <p>
        Au sein du studio, seules les personnes chargées du suivi de votre
        demande ont vocation à consulter votre message. Les prestataires
        techniques peuvent traiter les données nécessaires au fonctionnement du
        site et de la messagerie.
      </p>
      <p>
        Prestataires et autres destinataires concernés :{" "}
        <Field value={privacy.providers} />.
      </p>
      <p>
        Transferts éventuels hors de l’Espace économique européen et garanties
        applicables : <Field value={privacy.transfers} />.
      </p>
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
        Pour exercer vos droits, écrivez à <Field value={company.email} /> ou à
        l’adresse postale indiquée dans les{" "}
        <a href="/mentions-legales/">mentions légales</a>. Précisez votre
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
