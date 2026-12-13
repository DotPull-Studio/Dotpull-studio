export const categories = { web: "Sites web", saas: "Outils SaaS" };

export const projects = [
  {
    slug: "neptune",
    study: {
      headline: "De la découverte du restaurant à la réservation",
      challenge:
        "Une personne qui découvre le Neptune veut se faire une idée du lieu. Une autre connaît déjà la table et veut réserver en quelques secondes. Comment leur donner accès aux mêmes informations sans imposer le même parcours ?",
      choice: "Deux parcours dès l’accueil",
      focus: "Une galerie pour choisir sa soirée",
      explanation:
        "Un visiteur peut isoler les photos de cuisine, de cocktails ou d’ambiance. Il peut ainsi vérifier si le lieu correspond à la soirée qu’il imagine et retrouver la réservation depuis la navigation. Le restaurant conserve son outil de réservation Zenchef.",
      caption: "La galerie du Neptune et ses filtres par thème.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Zenchef"],
    },
    category: "web",
    name: "Neptune",
    subtitle: "Restaurant et bar à cocktails à Biscarrosse Plage",
    url: "https://www.neptune-biscarrosse.fr/",
    action: "Visiter le site",
    summary:
      "Consulter la carte du restaurant et réserver une table depuis son téléphone, dès le premier écran.",
    description:
      "Nous avons développé le site du Neptune autour de deux moments de la visite. Avant de choisir leur soirée, les visiteurs explorent la cuisine et les cocktails à travers la galerie. Une fois leur choix fait, ils peuvent accéder à la carte et à la réservation dès le premier écran.",
    detail:
      "Sur mobile, le texte d’introduction tient en une phrase pour laisser la place aux deux actions principales. Un bandeau en haut de page met en avant l’offre du moment.",
    desktop: "/realisations/neptune/desktop.jpg",
    mobile: "/realisations/neptune/mobile.jpg",
  },
  {
    slug: "jean-pierre-bost",
    study: {
      headline: "Donner à voir le travail du photographe",
      challenge:
        "Les personnes qui préparent un mariage, un concert ou une conférence cherchent à reconnaître leur événement dans les images. Il faut leur permettre de parcourir les reportages avant de demander des précisions sur une prestation.",
      choice: "Montrer les images dès la première visite",
      focus: "Passer d’une sélection à la galerie complète",
      explanation:
        "Sur la page Galerie, un court texte présente la manière de travailler du photographe. Juste en dessous, les photos se côtoient dans une grille. Les visiteurs peuvent comparer les cadrages, les ambiances et le traitement de la lumière sans ouvrir une page par reportage.",
      caption: "La présentation du reportage et la grille de photographies.",
      technologies: ["Next.js", "React"],
    },
    category: "web",
    name: "Jean-Pierre Bost Photographie",
    subtitle: "Photographe et vidéaste événementiel à Bordeaux",
    url: "https://www.jean-pierre-bost.com/",
    action: "Visiter le site",
    summary:
      "Parcourir les reportages en images et contacter le photographe pour un événement.",
    description:
      "Nous avons donné la première place aux images. Un diaporama accueille les visiteurs et la galerie leur permet de parcourir les travaux de Jean-Pierre Bost avant de le contacter.",
    detail:
      "Le site présente aussi ses prestations, du reportage de mariage à la prise de vue aérienne par drone, en passant par la couverture de concerts et de conférences.",
    desktop: "/realisations/jean-pierre-bost/desktop.jpg",
    mobile: "/realisations/jean-pierre-bost/mobile.jpg",
  },
  {
    slug: "romain-hernandez",
    study: {
      headline: "Rendre un parcours technique facile à explorer",
      challenge:
        "Un recruteur a parfois quelques secondes pour repérer une compétence. Un interlocuteur technique souhaite aussi comprendre dans quel contexte elle a été utilisée. Le portfolio doit permettre ces deux niveaux de lecture.",
      choice: "Un accès direct aux projets",
      focus: "Lire les projets à son rythme",
      explanation:
        "La liste des projets présente le contexte et les technologies sur chaque ligne. Un volet dépliable donne accès au détail de la mission. Une fois la lecture terminée, on peut le refermer et poursuivre la comparaison sans perdre sa place.",
      caption: "Le répertoire des projets et les compétences associées.",
      technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    },
    category: "web",
    name: "Romain Hernandez",
    subtitle: "Portfolio d’un ingénieur logiciel à Bordeaux",
    url: "https://romain-hernandez.com/",
    action: "Visiter le site",
    summary:
      "Explorer les projets et le parcours d’un ingénieur, puis retrouver ses contributions sur GitHub.",
    description:
      "Nous avons réuni sur une même page le parcours de Romain Hernandez, ses projets et ses compétences techniques. Dès l’accueil, les visiteurs peuvent consulter ses réalisations ou accéder à ses profils GitHub et LinkedIn.",
    detail:
      "Une section dédiée à son poste actuel présente ses missions et les technologies qu’il utilise au quotidien.",
    desktop: "/realisations/romain-hernandez/desktop.jpg",
    mobile: "/realisations/romain-hernandez/mobile.jpg",
  },
];
