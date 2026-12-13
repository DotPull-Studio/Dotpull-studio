export const guides = [
  {
    slug: "choisir-logiciel-standard-ou-sur-mesure",
    title: "Logiciel standard ou sur mesure, comment choisir ?",
    description:
      "Une méthode pour tester un logiciel avec vos propres cas métier et comparer le coût de trois solutions sur trois ans, avec un exemple chiffré.",
    summary:
      "Testez les outils sur des cas réels et comparez leur coût sur trois ans, y compris le temps de travail de vos équipes.",
    intro:
      "Une démonstration réussie ne dit pas combien de manipulations resteront à votre charge. Pour départager deux logiciels, faites-leur traiter les mêmes dossiers.",
    sections: [
      {
        title: "Préparez trois dossiers anonymisés",
        paragraphs: [
          "Choisissez un cas courant, une exception fréquente et une correction après validation. Pour une entreprise de distribution, cela peut être une livraison complète, une commande expédiée en deux fois et un retour partiel.",
          "Demandez à la personne qui traite ces dossiers de réaliser chaque opération. Notez le temps passé, les changements d’écran, les saisies répétées et les actions impossibles. Distinguez une gêne occasionnelle d’un blocage qui empêche de facturer.",
        ],
      },
      {
        title: "Calculez un coût comparable sur trois ans",
        paragraphs: [
          "Additionnez les frais de départ, puis 36 mois d’abonnement, de maintenance et de temps de traitement résiduel. Ajoutez la formation et la migration des données si elles sont nécessaires. Utilisez le même nombre d’utilisateurs pour toutes les options.",
          "Exemple fictif, hors formation et migration. Un outil à 250 € par mois avec 1 500 € de configuration revient à 10 500 € sur trois ans. Si vos équipes passent encore huit heures par mois à ressaisir des données à 35 € de l’heure, le total atteint 20 580 €.",
          "Une intégration à 4 000 € qui ramène la saisie à deux heures par mois porterait ce total à 17 020 €, sans frais récurrents supplémentaires. Un développement à 15 000 € avec 150 € de maintenance mensuelle et aucune ressaisie coûterait 20 400 € sur la même période.",
        ],
      },
      {
        title: "Vérifiez ce qui pourrait changer la décision",
        paragraphs: [
          "Dans cet exemple, connecter l’outil existant coûte le moins cher. Refaites le calcul avec deux fois plus de commandes, puis avec un tarif d’abonnement plus élevé. Si le classement change, testez en priorité l’hypothèse qui le fait basculer.",
          "Enfin, demandez un export complet des données et essayez de le relire. La possibilité de récupérer votre historique compte si vous changez d’outil plus tard.",
        ],
      },
    ],
  },
  {
    slug: "cahier-des-charges-application-web",
    title: "Comment rédiger le cahier des charges d’une application web ?",
    description:
      "Préparez un cahier des charges court avec un exemple de demande d’intervention, des critères de validation et une trame à reprendre pour votre projet web.",
    summary:
      "Décrivez un parcours utilisateur, délimitez la première version et formulez des critères de validation que vous pourrez tester.",
    intro:
      "Commencez par raconter une tâche du début à la fin. Une page bien renseignée sur un parcours prioritaire aide déjà un prestataire à repérer les inconnues qui influencent son estimation.",
    sections: [
      {
        title: "Décrivez le fonctionnement actuel",
        paragraphs: [
          "Indiquez qui commence la tâche, quelles informations circulent et comment elle se termine. Ajoutez un exemple anonymisé du document utilisé. Précisez le volume habituel et les périodes de pointe.",
          "Exemple fictif. Un client signale une panne par e-mail. L’accueil recopie la demande dans un tableau puis téléphone au technicien. Si le technicien est absent, la demande peut rester sans réponse jusqu’à la relance du client.",
        ],
      },
      {
        title: "Découpez la première version",
        paragraphs: [
          "Pour cet exemple, retenez la création de la demande, son attribution et la confirmation de prise en charge. La carte des interventions et la gestion du stock peuvent attendre. Listez explicitement ces exclusions pour que les devis couvrent le même périmètre.",
          "Précisez les droits de chacun. Le client consulte ses demandes, le technicien voit celles qui lui sont attribuées et l’accueil peut réaffecter un dossier. Mentionnez les appareils utilisés et les outils qui doivent échanger des données.",
        ],
      },
      {
        title: "Écrivez des tests de réception",
        paragraphs: [
          "Remplacez « le suivi doit être intuitif » par une action observable. Lorsqu’un technicien accepte une demande, le client doit voir son nouveau statut et l’accueil doit retrouver l’heure de prise en charge.",
          "Ajoutez un cas d’erreur. Si le client envoie deux fois le formulaire après une coupure de réseau, une seule demande doit apparaître dans la liste de l’accueil.",
        ],
      },
      {
        title: "Trame à reprendre pour chaque fonctionnalité",
        paragraphs: [
          "Qui utilise cette fonction ? Quel événement déclenche l’action ? Quelles données faut-il saisir ou récupérer ? Quel résultat doit apparaître et pour qui ? Que se passe-t-il en cas d’erreur ? Comment vérifier que la fonction est prête ?",
          "Terminez le document par les contraintes communes au projet, la date souhaitée, les personnes disponibles pour les essais et les questions encore ouvertes. Demandez aux prestataires de distinguer dans leur estimation les éléments confirmés et les hypothèses.",
        ],
      },
    ],
  },
];
