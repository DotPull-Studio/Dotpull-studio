// Données publiques uniquement. Renseigner les champs après vérification.
// Pour une mention facultative sans objet, remplacer null par false.
const owner = "Romain Hernandez";

export const company = {
  owner,
  address: "13 rue Augustin Daureau, 33360 Carignan-de-Bordeaux, France",
  phone: "06 69 52 18 94",
  email: "contact@dotpull-studio.fr",
  registration: "SIREN 912 814 209",
  vat: false,
  publicationDirector: owner,
  hosting: "Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis",
  hostingPhone: null,
  storage: false,
  mediator: null, // Nom et adresse postale
  mediatorUrl: null,
};

export const privacy = {
  contactRetention: null,
  providers: "OVHcloud (Zimbra) pour l’envoi et la réception des demandes",
};

export const legalDraft = [
  ...Object.values(company),
  ...Object.values(privacy),
].some((value) => value === null);
