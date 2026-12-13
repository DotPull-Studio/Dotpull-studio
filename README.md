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

La première fiche apparaît à la une sur l’accueil. Les catégories vides restent masquées. Les liens de navigation entre catégories apparaissent dès que les deux contiennent des projets.

## Mise en ligne

Définissez `SITE_URL` avec l’origine HTTPS du domaine public avant la compilation. Par défaut, les URL canoniques et le sitemap utilisent le domaine de prévisualisation. Vérifiez `out/sitemap.xml` après compilation.

Le formulaire utilise la messagerie du visiteur. Remplacez l’adresse fictive et les messages de démonstration dans `components/contact/ContactForm.jsx` avant ouverture au public.
