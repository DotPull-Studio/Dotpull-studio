# DotPull Studio

Vitrine Next.js avec App Router, pages précompilées et route serveur de contact.

## Développement

- `npm ci` installe les versions du fichier de verrouillage.
- `npm run dev` démarre le serveur de développement.
- `npm test` vérifie la validation et simule l’envoi des demandes sans contacter Zimbra.
- `npm run build` prépare la version de production.
- `npm start` démarre le serveur Next.js après compilation.

## Organisation

- `src/app/` contient les routes, le gabarit commun et les styles globaux.
- `src/app/[category]/[slug]/` affiche les articles et les prestations avec un module CSS local.
- `src/components/` regroupe les composants par usage (accueil, contact et navigation).
- `src/content/` regroupe les textes et le catalogue qui définit les URL.
- `src/lib/seo.js` centralise les métadonnées et le domaine.
- `src/config/company.js` regroupe les informations publiques et les paramètres des pages légales.
- `src/app/api/contact/route.js` reçoit les requêtes. `src/server/contact.js` valide les données et transmet les messages à Zimbra.
- `public/` contient les fichiers graphiques.

## Ajouter du contenu

Ajoutez un objet dans `src/content/guides.js` ou `src/content/services.js` en reprenant les champs existants. Utilisez un slug unique dans sa catégorie et conservez les slugs déjà publiés. La page, sa carte d’accueil, les liens associés et le plan du site seront générés au prochain build.

La présentation du studio se trouve dans `src/app/studio/page.jsx`. Son résumé sur l’accueil se trouve dans `src/components/home/Studio.jsx`.

## Ajouter une réalisation

Dupliquez la fiche Neptune dans `src/content/projects.js`. Choisissez un slug unique et la catégorie `web` ou `saas`. Placez les captures dans `public/realisations/<slug>/` et indiquez leurs chemins à partir de `/realisations/`. La capture mobile et le paragraphe complémentaire sont facultatifs.

Les trois premières fiches apparaissent aussi sur la page d’accueil. Pour une étude de cas, renseignez le bloc `study` et ajoutez une capture `focus.jpg` dans le même dossier que les autres vues. La route et le sitemap sont générés automatiquement. Sans étude, le lien ouvre la fiche du portfolio.

Lola, encore hors ligne, dispose de son propre encart dans `src/components/projects/Lola.jsx`. Ne renseignez son lien de lancement que lorsqu’il sera accessible.

## Mise en ligne

1. Importez un seul des deux dépôts GitHub dans Netlify. Sélectionnez `main`, la racine du dépôt et le framework Next.js. Le fichier `netlify.toml` configure Node.js 22, les tests, la compilation et le répertoire `.next`. Le formulaire nécessite la route serveur Next.js.
2. Renseignez les variables Zimbra dans Netlify avant de tester le formulaire. Le domaine canonique est `https://dotpull-studio.fr` par défaut. Supprimez toute ancienne valeur de `SITE_URL` ou remplacez-la par cette adresse.
3. Vérifiez le formulaire sur l’adresse temporaire du déploiement, puis contrôlez `/robots.txt` et `/sitemap.xml`. Vérifiez les informations légales avant de rendre le site public.
4. Ajoutez `dotpull-studio.fr` comme domaine principal dans Netlify. Chez OVHcloud, ne modifiez que les entrées web indiquées par Netlify. Préservez les enregistrements liés à la messagerie. Vérifiez le certificat HTTPS et la réception des demandes après la bascule.

## Envoi des demandes

Le compte Zimbra défini par `ZIMBRA_USER` envoie les messages à l’adresse publique `company.email`. Le champ Reply-To permet de répondre au visiteur.

1. Utilisez l’adresse complète de la boîte Zimbra, pas un alias, et le mot de passe de cette boîte. Voir les [paramètres SMTP OVHcloud](https://docs.ovhcloud.com/fr/guides/web-cloud/email-and-collaborative-solutions/zimbra/mail-apps).
2. Pour un essai local, renseignez `ZIMBRA_USER` et `ZIMBRA_PASSWORD` dans `.env.local` puis redémarrez le serveur. Conservez ces variables hors de Git et du code client.
3. Chez l’hébergeur du site, ajoutez les deux variables à l’environnement d’exécution du serveur et redéployez.
4. Envoyez un message de test depuis le formulaire. Vérifiez sa réception et l’adresse proposée en cliquant sur Répondre.

La route `POST /api/contact/` renvoie une erreur si le secret manque ou si Zimbra refuse le message. La limitation des envois s’applique par instance. Vérifiez les règles du pare-feu de l’hébergeur pour une protection partagée entre instances.

## Informations légales

Renseignez uniquement des informations publiques dans `src/config/company.js`. Vérifiez le statut de l’entreprise, l’immatriculation, les coordonnées publiables, le médiateur, l’hébergement et la messagerie. Confirmez les durées, les finalités, les bases légales, les destinataires, les éventuels transferts et les traceurs de la configuration de production. Adaptez les textes aux pratiques réelles avant de publier.

Les valeurs `null` signalent une information à confirmer. Seules les clés `vat` et `storage` acceptent `false` si la mention est sans objet. Les deux pages sont accessibles par le pied de page mais exclues du sitemap et marquées `noindex` tant que le brouillon est incomplet. Cette précaution ne protège pas les informations publiées.
