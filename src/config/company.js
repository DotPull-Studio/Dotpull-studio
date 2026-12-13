// Données publiques uniquement. Renseigner les champs après vérification.
// Pour une mention facultative sans objet, remplacer null par false.
const owner = "Romain Hernandez";

export const company = {
  owner,
  address: "13 rue Augustin Daureau, 33360 Carignan-de-Bordeaux, France",
  phone: "06 69 52 18 94",
  email: "romsher.dev@gmail.com",
  registration: "SIREN 912 814 209",
  vat: false,
  publicationDirector: owner,
  hosting:
    "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis",
  hostingPhone: null,
  storage: false,
  mediator: null, // Nom et adresse postale
  mediatorUrl: null,
};

export const privacy = {
  contactRetention: null,
  logRetention: null, // Durée à confirmer pour les journaux du projet Vercel.
  providers:
    "Google (Gmail) pour l’envoi, la réception et la gestion des e-mails",
};

export const legalDraft = [
  ...Object.values(company),
  ...Object.values(privacy),
].some((value) => value === null);
