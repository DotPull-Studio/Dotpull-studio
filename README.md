# DotPull Studio

Vitrine Next.js avec App Router et export statique.

## Développement

- `npm ci` installe les versions du fichier de verrouillage.
- `npm run dev` démarre le serveur de développement.
- `npm run build` génère le dossier `out/`.
- `npm start` sert le dernier export localement.

## Organisation

- `app/` contient les routes, le gabarit commun et les styles globaux.
- `app/[category]/[slug]/` affiche les articles et les prestations avec un module CSS local.
- `components/` regroupe les composants par usage (accueil, contact et navigation).
- `content/` regroupe les textes et le catalogue qui définit les URL.
- `lib/seo.js` centralise les métadonnées et le domaine.
- `public/` contient les fichiers graphiques.

## Ajouter du contenu

Ajoutez un objet dans `content/guides.js` ou `content/services.js` en reprenant les champs existants. Utilisez un slug unique dans sa catégorie et conservez les slugs déjà publiés. La page, sa carte d’accueil, les liens associés et le plan du site seront générés au prochain build.

Les produits SaaS sont développés en interne. Leur présentation se trouve dans `components/home/Studio.jsx`.

## Ajouter une réalisation

Dupliquez la fiche Neptune dans `content/projects.js`. Choisissez un slug unique et la catégorie `web` ou `saas`. Placez les captures dans `public/realisations/<slug>/` et indiquez leurs chemins à partir de `/realisations/`. La capture mobile et le paragraphe complémentaire sont facultatifs.

Les trois premières fiches apparaissent aussi sur la page d’accueil. Pour une étude de cas, renseignez le bloc `study` et ajoutez une capture `focus.jpg` dans le même dossier que les autres vues. La route et le sitemap sont générés automatiquement. Sans étude, le lien ouvre la fiche du portfolio.

Lola, encore hors ligne, dispose de son propre encart dans `components/projects/Lola.jsx`. Ne renseignez son lien de lancement que lorsqu’il sera accessible.

## Mise en ligne

Définissez `SITE_URL` avec l’origine HTTPS du domaine public avant la compilation. Par défaut, les URL canoniques et le sitemap utilisent le domaine de prévisualisation. Vérifiez `out/sitemap.xml` après compilation.

## Informations légales

Renseignez uniquement des informations publiques dans `config/company.js`. Vérifiez le statut de l’entreprise, l’immatriculation, les coordonnées publiables, le médiateur, l’hébergement et la messagerie. Confirmez les durées, les finalités, les bases légales, les destinataires, les éventuels transferts et les traceurs de la configuration de production. Adaptez les textes aux pratiques réelles avant de publier.

Les valeurs `null` affichent « À compléter ». Seules les clés `vat` et `storage` acceptent `false` si la mention est sans objet. Renseigner `company.email` remplace le destinataire fictif et désactive le mode démonstration. Les deux pages sont accessibles par le pied de page mais exclues du sitemap et marquées `noindex` tant que le brouillon est incomplet. Cette précaution ne protège pas les informations publiées.
