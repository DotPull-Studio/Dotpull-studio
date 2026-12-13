# DotPull Studio

Vitrine Next.js avec App Router, pages précompilées et route serveur de contact.

## Développement

- `npm ci` installe les versions du fichier de verrouillage.
- `npm run dev` démarre le serveur de développement.
- `npm test` vérifie la validation et simule l’envoi des demandes sans contacter Gmail.
- `npm run build` prépare la version de production.
- `npm start` démarre le serveur Next.js après compilation.

## Organisation

- `src/app/` contient les routes, le gabarit commun et les styles globaux.
- `src/app/[category]/[slug]/` affiche les articles et les prestations avec un module CSS local.
- `src/components/` regroupe les composants par usage (accueil, contact et navigation).
- `src/content/` regroupe les textes et le catalogue qui définit les URL.
- `src/lib/seo.js` centralise les métadonnées et le domaine.
- `src/config/company.js` regroupe les informations publiques et les paramètres des pages légales.
- `src/app/api/contact/route.js` reçoit les requêtes. `src/server/contact.js` valide les données et transmet les messages à Gmail.
- `public/` contient les fichiers graphiques.

## Ajouter du contenu

Ajoutez un objet dans `src/content/guides.js` ou `src/content/services.js` en reprenant les champs existants. Utilisez un slug unique dans sa catégorie et conservez les slugs déjà publiés. La page, sa carte d’accueil, les liens associés et le plan du site seront générés au prochain build.

La présentation du studio se trouve dans `src/app/studio/page.jsx`. Son résumé sur l’accueil se trouve dans `src/components/home/Studio.jsx`.

## Ajouter une réalisation

Dupliquez la fiche Neptune dans `src/content/projects.js`. Choisissez un slug unique et la catégorie `web` ou `saas`. Placez les captures dans `public/realisations/<slug>/` et indiquez leurs chemins à partir de `/realisations/`. La capture mobile et le paragraphe complémentaire sont facultatifs.

Les trois premières fiches apparaissent aussi sur la page d’accueil. Pour une étude de cas, renseignez le bloc `study` et ajoutez une capture `focus.jpg` dans le même dossier que les autres vues. La route et le sitemap sont générés automatiquement. Sans étude, le lien ouvre la fiche du portfolio.

Lola, encore hors ligne, dispose de son propre encart dans `src/components/projects/Lola.jsx`. Ne renseignez son lien de lancement que lorsqu’il sera accessible.

## Mise en ligne

Sur Vercel, sélectionnez Next.js et laissez le répertoire de sortie par défaut. Définissez `SITE_URL` avec l’origine HTTPS du domaine public avant la compilation. Vérifiez `/sitemap.xml` après déploiement.

## Envoi des demandes

Le compte Gmail défini par `company.email` envoie et reçoit les messages. Le champ Reply-To permet de répondre au visiteur.

1. Activez la validation en deux étapes de ce compte et créez un [mot de passe d’application Google](https://myaccount.google.com/apppasswords) dédié au site.
2. Pour un essai local, ajoutez `GMAIL_APP_PASSWORD=...` dans `.env.local` puis redémarrez le serveur. Conservez ce secret hors de Git et du code client.
3. Sur Vercel, ajoutez la variable serveur `GMAIL_APP_PASSWORD` dans les paramètres du projet pour la production et redéployez.
4. Envoyez un message de test depuis le formulaire. Vérifiez sa réception et l’adresse proposée en cliquant sur Répondre.

La route `POST /api/contact/` renvoie une erreur si le secret manque ou si Gmail refuse le message. Elle limite les demandes par adresse IP et par instance. Pour une limite partagée entre instances, configurez également le pare-feu de Vercel.

## Informations légales

Renseignez uniquement des informations publiques dans `src/config/company.js`. Vérifiez le statut de l’entreprise, l’immatriculation, les coordonnées publiables, le médiateur, l’hébergement et la messagerie. Confirmez les durées, les finalités, les bases légales, les destinataires, les éventuels transferts et les traceurs de la configuration de production. Adaptez les textes aux pratiques réelles avant de publier.

Les valeurs `null` signalent une information à confirmer. Seules les clés `vat` et `storage` acceptent `false` si la mention est sans objet. Les deux pages sont accessibles par le pied de page mais exclues du sitemap et marquées `noindex` tant que le brouillon est incomplet. Cette précaution ne protège pas les informations publiées.
