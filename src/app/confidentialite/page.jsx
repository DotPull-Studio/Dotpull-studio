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
        demande au studio via la messagerie Zimbra d’OVHcloud. Le site ne
        conserve pas de copie du message dans une base de données. Les échanges
        sont conservés dans la messagerie du studio.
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
            {privacy.contactRetention ??
              "Nous conservons les demandes et les échanges dans Zimbra sans avoir fixé de date de suppression. Vous pouvez nous contacter pour demander leur effacement."}
          </p>
        </>
      )}
      <h2>Navigation et journaux techniques</h2>
      <p>
        Lors de la consultation d’une page, votre navigateur communique
        notamment votre adresse IP, la page demandée et des informations sur
        votre navigateur à Netlify, notre hébergeur. Ces informations peuvent
        figurer dans ses journaux techniques. Le traitement nécessaire à la
        fourniture et à la sécurisation du site repose sur notre intérêt
        légitime à en assurer le bon fonctionnement.
      </p>
      <p>
        Selon son{" "}
        <a href="https://www.netlify.com/pdf/netlify-dpa.pdf/">
          accord de traitement des données
        </a>
        , Netlify conserve les journaux de trafic et d’accès à son réseau de
        diffusion en ligne pendant 30 jours et en archive jusqu’à 13 mois. Les
        journaux généraux de la plateforme sont conservés 90 jours en ligne et
        un an hors ligne. Les journaux de sécurité et de lutte contre les abus
        sont conservés 365 jours en ligne et jusqu’à six ans en archive.
      </p>
      <h2 id="cookies">Cookies et traceurs</h2>
      <p>
        DotPull Studio ne dépose aucun cookie publicitaire ou de mesure
        d’audience sur ce site. Si vous ouvrez un lien externe, le site de
        destination applique ses propres règles.
      </p>
      <h2>Destinataires et transferts</h2>
      <p>
        Netlify héberge le site et exécute le service d’envoi du formulaire.
        Netlify et ses sous-traitants peuvent traiter les données de navigation
        et les informations du formulaire en dehors de l’Espace économique
        européen (EEE), notamment aux États-Unis.
      </p>
      <p>
        Dans sa{" "}
        <a href="https://www.netlify.com/privacy/">
          politique de confidentialité
        </a>
        , Netlify déclare avoir obtenu la certification du cadre de protection
        des données entre l’Union européenne et les États-Unis (Data Privacy
        Framework). Les transferts couverts par cette certification bénéficient
        de la décision d’adéquation de la Commission européenne.
      </p>
      <p>
        Lorsqu’aucune décision d’adéquation ne couvre le transfert, l’
        <a href="https://www.netlify.com/pdf/netlify-dpa.pdf/">
          accord de traitement des données de Netlify
        </a>{" "}
        prévoit notamment le recours aux clauses contractuelles types de la
        Commission européenne. Vous pouvez demander une copie des garanties
        applicables en <a href="#droits">contactant DotPull Studio</a>.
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
