import { company, legalDraft } from "@/config/company";
import LegalPage, { Field } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

const title = "Mentions légales";
export const metadata = {
  ...pageMetadata(
    "/mentions-legales/",
    title,
    "Identité de l’éditeur de DotPull Studio, coordonnées et hébergement du site.",
  ),
  robots: { index: !legalDraft },
};

export default function LegalNotice() {
  return (
    <LegalPage title={title}>
      <p>
        Ce site présente les outils SaaS, les réalisations et les prestations de
        DotPull Studio. Il ne permet ni de passer commande, ni de souscrire un
        abonnement, ni de payer en ligne. Une demande de contact ne vaut pas
        commande.
      </p>
      <h2>Éditeur du site</h2>
      <dl>
        <dt>Entreprise</dt>
        <dd>
          <Field value={company.owner} /> – Entrepreneur individuel (EI)
        </dd>
        <dt>Nom commercial</dt>
        <dd>DotPull Studio</dd>
        <dt>Adresse professionnelle</dt>
        <dd>
          <Field value={company.address} />
        </dd>
        <dt>Immatriculation</dt>
        <dd>
          <Field value={company.registration} />
        </dd>
        {company.vat !== false && (
          <>
            <dt>TVA intracommunautaire</dt>
            <dd>
              <Field value={company.vat} />
            </dd>
          </>
        )}
        {company.phone && (
          <>
            <dt>Téléphone</dt>
            <dd>
              <a
                href={`tel:${company.phone.replace(/\s/g, "").replace(/^0/, "+33")}`}
              >
                {company.phone}
              </a>
            </dd>
          </>
        )}
        <dt>Adresse électronique</dt>
        <dd>
          {company.email ? (
            <a href={`mailto:${company.email}`}>{company.email}</a>
          ) : (
            <Field />
          )}
        </dd>
        <dt>Direction de la publication</dt>
        <dd>
          <Field value={company.publicationDirector} />
        </dd>
      </dl>
      <h2>Hébergement et stockage</h2>
      <dl>
        <dt>Hébergeur</dt>
        <dd>{company.hosting}</dd>
        {company.hostingPhone && (
          <>
            <dt>Téléphone de l’hébergeur</dt>
            <dd>{company.hostingPhone}</dd>
          </>
        )}
      </dl>
      {company.storage !== false && (
        <p>
          Autres prestataires de stockage (nom et adresse) :{" "}
          <Field value={company.storage} />.
        </p>
      )}
      {company.mediator && company.mediatorUrl && (
        <>
          <h2 id="mediation">Médiation de la consommation</h2>
          <p>
            Si vous êtes un consommateur et qu’un litige concerne une prestation
            conclue avec DotPull Studio, adressez d’abord une réclamation écrite
            à l’entreprise par courrier ou par e-mail aux coordonnées indiquées
            ci-dessus.
          </p>
          <p>
            Si le différend persiste, vous pouvez saisir gratuitement le
            médiateur de la consommation dont relève l’entreprise, dans l’année
            qui suit votre réclamation écrite et sous réserve des conditions de
            recevabilité.
          </p>
          <dl>
            <dt>Médiateur et adresse</dt>
            <dd>
              <Field value={company.mediator} />
            </dd>
            <dt>Site du médiateur</dt>
            <dd>
              <a href={company.mediatorUrl}>{company.mediatorUrl}</a>
            </dd>
          </dl>
        </>
      )}
      <h2>Contenus et réalisations</h2>
      <p>
        Les textes, images, logos et captures présentés sur ce site restent la
        propriété de leurs titulaires respectifs. Pour réutiliser un élément
        protégé au-delà des exceptions prévues par la loi, adressez-vous au
        titulaire des droits.
      </p>
      <h2>Données personnelles</h2>
      <p>
        Consultez la{" "}
        <a href="/confidentialite/">politique de confidentialité</a> pour
        connaître les données utilisées lors de votre visite ou d’une prise de
        contact et les modalités d’exercice de vos droits.
      </p>
    </LegalPage>
  );
}
