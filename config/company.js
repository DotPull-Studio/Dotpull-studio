// Données publiques uniquement. Renseigner les champs après vérification.
// Pour une mention facultative sans objet, remplacer null par false.
export const company = {
  owner: null,
  address: null,
  phone: null,
  email: null,
  registration: null, // SIREN, RNE et RCS si applicable
  vat: null,
  publicationDirector: null,
  hosting: null, // Dénomination, adresse et téléphone de l’hébergeur
  storage: null, // Nom et adresse des autres prestataires de stockage
  mediator: null, // Nom et adresse postale
  mediatorUrl: null,
};

export const privacy = {
  contactRetention: null,
  logRetention: null,
  providers: null,
  transfers: null,
  hostingCookies: null,
};

export const legalDraft = [
  ...Object.values(company),
  ...Object.values(privacy),
].some((value) => value === null);
