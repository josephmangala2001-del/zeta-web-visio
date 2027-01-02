/* Legal documents of the site, in French (the version that applies).
   Source: docs/legal/*.md in the app repository (zetaaa); keep both in step.
   Text between [brackets] is information still to fill in; the page highlights it. **Bold** is rendered.
   To be reviewed by a lawyer. */

export type LegalBlock = string | { list: string[] } | { head: string[]; rows: string[][] };
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };
export type LegalDoc = { /** ISO date */ updated: string; intro: string; sections: LegalSection[] };

export const mentionsLegales: LegalDoc = {
  updated: "2026-12-31",
  intro: "(Article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique)",
  sections: [
    {
      id: "editeur",
      title: "Éditeur",
      blocks: [
        {
          list: [
            "**Raison sociale ou nom** : [À COMPLÉTER : raison sociale]",
            "**Forme juridique et capital** : [À COMPLÉTER : ex. SAS au capital de … €, ou entrepreneur individuel]",
            "**Siège / adresse** : [À COMPLÉTER : adresse postale]",
            "**SIREN / RCS** : [À COMPLÉTER : numéro, ville du RCS, ou « RNE » pour un entrepreneur individuel]",
            "**N° de TVA intracommunautaire** : [À COMPLÉTER, ou « TVA non applicable, art. 293 B du CGI » en franchise]",
            "**E-mail** : contact@zeeta.fr",
            "**Téléphone** : [À COMPLÉTER : numéro]",
            "**Directeur de la publication** : [À COMPLÉTER : prénom nom]"
          ]
        }
      ]
    },
    {
      id: "hebergement",
      title: "Hébergement",
      blocks: [
        {
          list: [
            "**Application et données** : Supabase Inc., 970 Toa Payoh North #07-04, Singapour 318992 — serveurs situés à Londres, Royaume-Uni (supabase.com).",
            "**Site zeeta.fr** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)."
          ]
        }
      ]
    },
    {
      id: "mediation-de-la-consommation",
      title: "Médiation de la consommation",
      blocks: [
        "Conformément aux articles L611-1 et suivants du Code de la consommation, en cas de litige non résolu avec notre service client, le consommateur peut recourir gratuitement au médiateur : [À COMPLÉTER : nom, adresse et site du médiateur]."
      ]
    },
    {
      id: "propriete-intellectuelle",
      title: "Propriété intellectuelle",
      blocks: [
        "La marque Zeeta, le logo, l'application et leurs contenus sont la propriété de l'éditeur. Toute reproduction sans autorisation est interdite.",
        "L'éditeur s'oppose à la fouille de textes et de données, notamment pour l'entraînement de systèmes d'intelligence artificielle, au sens de l'article L122-5-3 du Code de la propriété intellectuelle et de l'article 4 de la directive (UE) 2019/790.",
        "Les noms et logos des entreprises cités sur le site appartiennent à leurs propriétaires respectifs. Ils servent uniquement à indiquer le parcours professionnel des mentors et n'impliquent aucun partenariat ni aucune approbation de leur part."
      ]
    },
    {
      id: "credits",
      title: "Crédits",
      blocks: [
        "Photographies : Unsplash (licence Unsplash). Logos des entreprises : Wikimedia Commons et sites des entreprises concernées."
      ]
    },
    {
      id: "signaler-un-contenu",
      title: "Signaler un contenu",
      blocks: [
        "Pour signaler un contenu illicite ou une erreur, écrivez à contact@zeeta.fr en précisant l'adresse de la page concernée."
      ]
    }
  ]
};

export const confidentialite: LegalDoc = {
  updated: "2026-12-31",
  intro: "Cette politique explique quelles données personnelles Zeeta traite, pourquoi, sur quelle base légale, combien de temps, avec qui elles sont partagées et comment exercer vos droits. Elle s'applique à l'application mobile Zeeta (iOS, Android), à sa version web et au site zeeta.fr.",
  sections: [
    {
      id: "responsable-du-traitement",
      title: "1. Responsable du traitement",
      blocks: [
        "[À COMPLÉTER : raison sociale et forme juridique], SIREN [À COMPLÉTER : numéro], dont le siège est situé [À COMPLÉTER : adresse postale].",
        "Contact pour toute question relative à vos données : **contact@zeeta.fr**."
      ]
    },
    {
      id: "donnees-que-nous-traitons",
      title: "2. Données que nous traitons",
      blocks: [
        {
          head: [
            "Catégorie",
            "Exemples",
            "Source"
          ],
          rows: [
            [
              "Identification et contact",
              "nom, prénom, e-mail, téléphone, mot de passe (stocké chiffré, jamais en clair)",
              "vous"
            ],
            [
              "Âge",
              "date de naissance (le service est réservé aux personnes majeures)",
              "vous"
            ],
            [
              "Profil",
              "photo, ville, pays, fuseau horaire, devise, biographie, parcours scolaire et professionnel, objectifs, spécialités, tarifs, disponibilités, vidéo de présentation, CV",
              "vous"
            ],
            [
              "Vérification des coachs (badge)",
              "adresse e-mail du compte et code de vérification",
              "vous"
            ],
            [
              "Échanges",
              "messages, propositions, avis et notes, carnet de suivi (notes, objectifs, bilans de séance)",
              "vous et les autres utilisateurs"
            ],
            [
              "Séances en visio",
              "métadonnées de connexion à la salle (heure d'entrée, de sortie, présence). **Le son et l'image ne sont pas enregistrés.**",
              "automatique"
            ],
            [
              "Paiements",
              "historique des transactions, montants, statut des virements. **Les numéros de carte sont traités par Stripe, jamais par Zeeta.**",
              "vous et Stripe"
            ],
            [
              "Données techniques",
              "identifiant d'appareil pour les notifications push, langue, plateforme, version de l'app, journaux techniques",
              "automatique"
            ],
            [
              "Localisation approximative",
              "ville déduite de votre position, uniquement quand vous appuyez sur le bouton dédié ; la position n'est pas conservée",
              "vous"
            ],
            [
              "Assistance et signalements",
              "contenu de vos demandes, signalements d'utilisateurs, blocages",
              "vous"
            ]
          ]
        },
        "Nous ne traitons pas de données sensibles au sens de l'article 9 du RGPD et vous demandons de ne pas en partager dans les messages."
      ]
    },
    {
      id: "finalites-et-bases-legales",
      title: "3. Finalités et bases légales",
      blocks: [
        {
          head: [
            "Finalité",
            "Base légale (art. 6 RGPD)"
          ],
          rows: [
            [
              "Créer et gérer votre compte, vous connecter",
              "exécution du contrat (CGU)"
            ],
            [
              "Mettre en relation coachs et élèves, afficher les profils, permettre la réservation, la messagerie et la visio",
              "exécution du contrat"
            ],
            [
              "Encaisser les paiements, reverser les sommes aux coachs, rembourser",
              "exécution du contrat"
            ],
            [
              "Envoyer les e-mails et notifications liés au service (réservation, rappel, message reçu)",
              "exécution du contrat"
            ],
            [
              "Envoyer des rappels et suggestions (relances, nouveautés)",
              "intérêt légitime ; vous pouvez les désactiver dans Réglages > Notifications"
            ],
            [
              "Vérifier automatiquement votre photo de profil par une IA tierce",
              "**consentement**, demandé avant la première analyse ; refusable sans conséquence"
            ],
            [
              "Modérer la messagerie (numéros, liens, tentatives de contournement), traiter les signalements, prévenir la fraude",
              "intérêt légitime (sécurité des utilisateurs et de la plateforme)"
            ],
            [
              "Vérifier l'adresse e-mail des coachs (badge)",
              "intérêt légitime (confiance des élèves)"
            ],
            [
              "Statistiques internes d'utilisation et d'acquisition",
              "intérêt légitime"
            ],
            [
              "Tenir la comptabilité, répondre aux autorités, déclarer les revenus des vendeurs (DAC7)",
              "obligation légale"
            ]
          ]
        }
      ]
    },
    {
      id: "destinataires-et-sous-traitants",
      title: "4. Destinataires et sous-traitants",
      blocks: [
        "Vos données ne sont jamais vendues. Elles sont accessibles :",
        {
          list: [
            "**aux autres utilisateurs**, pour la partie publique de votre profil (nom, photo, ville, parcours, avis) et pour ce que vous leur écrivez. Votre e-mail, votre téléphone et votre date de naissance ne sont jamais montrés aux autres utilisateurs ;",
            "**aux visiteurs du site zeeta.fr**, pour une partie du profil des coachs (nom, titre, tarif, parcours, photo floutée). Un coach peut rendre son profil privé dans l'app ;",
            "**à l'équipe Zeeta**, dans la limite de ses besoins (assistance, modération) ;",
            "**à nos sous-traitants**, qui agissent sur nos instructions :"
          ]
        },
        {
          head: [
            "Prestataire",
            "Rôle",
            "Localisation"
          ],
          rows: [
            [
              "Supabase Inc.",
              "base de données, authentification, stockage des fichiers, fonctions serveur",
              "Royaume-Uni (Londres)"
            ],
            [
              "Stripe Payments Europe Ltd.",
              "paiements, comptes de virement des coachs (Stripe Connect)",
              "Irlande, transferts vers les États-Unis"
            ],
            [
              "LiveKit Inc.",
              "infrastructure de visio en temps réel",
              "États-Unis"
            ],
            [
              "Resend Inc.",
              "envoi des e-mails",
              "États-Unis"
            ],
            [
              "Anthropic PBC",
              "analyse automatique de la photo de profil, si vous l'acceptez",
              "États-Unis"
            ],
            [
              "Expo (650 Industries Inc.)",
              "acheminement des notifications push, mises à jour de l'app",
              "États-Unis"
            ],
            [
              "Apple Inc., Google LLC",
              "notifications push (APNs, FCM), connexion avec Apple ou Google si vous la choisissez",
              "États-Unis"
            ],
            [
              "Vercel Inc.",
              "hébergement du site zeeta.fr",
              "États-Unis / UE"
            ]
          ]
        },
        {
          list: [
            "**aux autorités**, lorsque la loi l'impose (notamment l'administration fiscale pour les revenus des coachs)."
          ]
        }
      ]
    },
    {
      id: "transferts-hors-de-l-union-europeenne",
      title: "5. Transferts hors de l'Union européenne",
      blocks: [
        "Les données de l'application sont hébergées au Royaume-Uni, pays reconnu par la Commission européenne comme offrant un niveau de protection adéquat. Certains prestataires sont situés aux États-Unis. Ces transferts sont encadrés par le Data Privacy Framework UE–États-Unis lorsque le prestataire y est certifié, ou à défaut par les clauses contractuelles types de la Commission européenne. Vous pouvez en obtenir une copie à l'adresse indiquée à l'article 1."
      ]
    },
    {
      id: "durees-de-conservation",
      title: "6. Durées de conservation",
      blocks: [
        {
          head: [
            "Données",
            "Durée"
          ],
          rows: [
            [
              "Compte et profil",
              "tant que le compte existe ; supprimés à la suppression du compte, ou après 3 ans d'inactivité après un e-mail de prévenance"
            ],
            [
              "Messages et carnet de suivi",
              "tant que l'un des deux participants conserve la conversation, au plus jusqu'à la suppression des deux comptes"
            ],
            [
              "Avis publiés",
              "durée du compte de l'auteur"
            ],
            [
              "Transactions et pièces comptables",
              "10 ans (article L123-22 du Code de commerce)"
            ],
            [
              "Données transmises au fisc (DAC7)",
              "10 ans"
            ],
            [
              "Demandes d'assistance et signalements",
              "3 ans après leur clôture"
            ],
            [
              "Journaux techniques",
              "1 an"
            ],
            [
              "Jetons de notification",
              "jusqu'à la déconnexion ou la désinstallation"
            ],
            [
              "Photo analysée par l'IA",
              "non conservée par Zeeta au-delà de l'analyse ; le prestataire peut la garder au plus 30 jours pour la sécurité de son service, sans l'utiliser pour entraîner ses modèles"
            ]
          ]
        }
      ]
    },
    {
      id: "vos-droits",
      title: "7. Vos droits",
      blocks: [
        "Vous disposez des droits d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition (articles 15 à 21 du RGPD), du droit de retirer votre consentement à tout moment, et du droit de définir des directives sur le sort de vos données après votre décès.",
        {
          list: [
            "La plupart de vos données se modifient directement dans l'app (Profil).",
            "**Supprimer votre compte** : Profil > Sécurité et confidentialité > Supprimer mon compte, ou en écrivant à contact@zeeta.fr.",
            "Pour tout autre droit, écrivez à l'adresse de l'article 1. Nous répondons sous un mois."
          ]
        },
        "Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la **CNIL** (3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, www.cnil.fr)."
      ]
    },
    {
      id: "securite",
      title: "8. Sécurité",
      blocks: [
        "Les échanges entre l'app et nos serveurs sont chiffrés (TLS). Les mots de passe sont stockés sous forme hachée. L'accès aux données est restreint par des règles de sécurité au niveau de la base : chaque utilisateur ne peut lire que ce qui le concerne. Les paiements sont traités par Stripe, certifié PCI-DSS."
      ]
    },
    {
      id: "mineurs",
      title: "9. Mineurs",
      blocks: [
        "Zeeta est réservé aux personnes âgées d'au moins 18 ans. Nous supprimons tout compte dont nous apprenons qu'il appartient à un mineur."
      ]
    },
    {
      id: "cookies-et-traceurs",
      title: "10. Cookies et traceurs",
      blocks: [
        "L'application ne contient aucun traceur publicitaire et ne vous suit pas d'une app à l'autre. Elle utilise uniquement un stockage local nécessaire à son fonctionnement (session de connexion, langue, préférences). Le site zeeta.fr n'utilise ni cookie publicitaire ni outil de mesure d'audience. Il enregistre dans votre navigateur la langue que vous avez choisie. Certaines images (photos, logos) sont chargées depuis des services tiers, qui reçoivent à cette occasion votre adresse IP."
      ]
    },
    {
      id: "modifications",
      title: "11. Modifications",
      blocks: [
        "Nous vous informerons dans l'app de toute modification importante de cette politique avant son entrée en vigueur."
      ]
    },
    {
      id: "recrutement",
      title: "12. Recrutement (talent acquisition)",
      blocks: [
        "Zeeta exerce aussi une activité de recrutement par approche directe (pages « Talent acquisition » et « Trouver un poste » du site). Cette section concerne les candidats et les entreprises en contact avec cette activité ; elle est distincte de l'utilisation de l'application.",
        "**Données** : les informations que vous nous envoyez (coordonnées, CV, messages) et, dans le cadre de l'approche directe, des informations professionnelles que vous avez rendues publiques.",
        "**Finalités** : évaluer votre candidature, vous proposer des postes et mener les recherches confiées par nos clients. Ces traitements reposent sur notre intérêt légitime ou sur les démarches engagées à votre demande avant un éventuel contrat.",
        "**Destinataires** : les personnes chargées du recrutement chez nous et, après votre accord, l'entreprise qui recrute.",
        "**Durée de conservation** : [durée à confirmer, en général deux ans au plus après le dernier contact].",
        "Vous disposez des droits décrits à la section 7. Pour les exercer, écrivez à contact@zeeta.fr."
      ]
    }
  ]
};

export const cgu: LegalDoc = {
  updated: "2026-12-31",
  intro: "Les présentes conditions (les « Conditions ») régissent l'utilisation de l'application et du site Zeeta (la « Plateforme »), éditée par [À COMPLÉTER : raison sociale] (« Zeeta », « nous »). Les coachs sont en outre soumis aux Conditions spécifiques aux coachs.",
  sections: [
    {
      id: "objet-et-role-de-zeeta",
      title: "1. Objet et rôle de Zeeta",
      blocks: [
        "Zeeta est une **plateforme de mise en relation** entre des coachs indépendants (les « Coachs ») et des personnes souhaitant être accompagnées (les « Élèves ») pour des séances de coaching en visio.",
        "Zeeta est un **intermédiaire** : la prestation de coaching est fournie par le Coach, sous sa seule responsabilité, dans le cadre d'un contrat conclu directement entre le Coach et l'Élève. Zeeta n'est pas partie à ce contrat, mais fournit l'outil de réservation, de paiement, de messagerie et de visio, et encaisse le paiement pour le compte du Coach."
      ]
    },
    {
      id: "informations-sur-les-coachs",
      title: "2. Informations sur les Coachs (article L111-7 du Code de la consommation)",
      blocks: [
        {
          list: [
            "Chaque profil indique si le Coach exerce **en tant que professionnel** (entreprise, micro-entreprise) ou **en tant que particulier**. Lorsque le Coach est un particulier, **les droits issus du droit de la consommation (dont le droit de rétractation et la garantie légale de conformité) ne s'appliquent pas** au contrat conclu avec lui.",
            "Le badge de vérification indique que le Coach a validé l'adresse e-mail de son compte. Zeeta ne vérifie ni l'identité, ni les diplômes, ni les compétences annoncés, qui relèvent de la déclaration du Coach.",
            "**Classement des Coachs** : par défaut, les Coachs qui correspondent à vos filtres (catégorie, pays, prix, mots-clés) sont présentés selon leur note moyenne, de la plus haute à la plus basse. Aucun Coach ne paie pour être mieux classé. Vous pouvez trier par prix, note ou nombre d'avis.",
            "**Rémunération de Zeeta** : Zeeta perçoit des frais de service de 12 % du prix de la séance, payés par l'Élève et affichés avant le paiement."
          ]
        }
      ]
    },
    {
      id: "compte",
      title: "3. Compte",
      blocks: [
        {
          list: [
            "L'inscription est réservée aux **personnes majeures** (18 ans et plus) disposant de leur pleine capacité juridique.",
            "Vous vous engagez à fournir des informations exactes et à les tenir à jour. Vous êtes responsable de la confidentialité de vos identifiants.",
            "Vous pouvez supprimer votre compte à tout moment depuis l'app (Profil > Sécurité et confidentialité). Pensez à annuler auparavant vos séances à venir : elles sont remboursées selon l'article 6."
          ]
        }
      ]
    },
    {
      id: "reservation",
      title: "4. Réservation",
      blocks: [
        {
          list: [
            "L'Élève choisit un Coach, un créneau et, le cas échéant, une formule (séance unique, pack ou abonnement).",
            "Le récapitulatif affiche la date, l'heure (dans votre fuseau horaire), la durée, le prix du Coach, les frais de service et le **prix total TTC**.",
            "La réservation est ferme dès la confirmation du paiement. Un e-mail de confirmation est envoyé."
          ]
        }
      ]
    },
    {
      id: "prix-et-paiement",
      title: "5. Prix et paiement",
      blocks: [
        {
          list: [
            "Le prix affiché sur le profil est fixé librement par le Coach. Les frais de service de 12 % s'y ajoutent ; ils sont affichés, avec le prix total toutes taxes comprises, avant le paiement.",
            "Le paiement s'effectue par carte bancaire ou par les autres moyens proposés au moment du paiement (Google Pay, par exemple), via notre prestataire **Stripe**. Zeeta encaisse le paiement au nom et pour le compte du Coach et lui reverse le prix de la séance ; les frais de service reviennent à Zeeta.",
            "Un **abonnement** à un Coach donne droit à un nombre de séances défini. Il est payé **en une fois**, sans prélèvement automatique ni reconduction. Il est valable **un mois** à compter du paiement : ses séances doivent avoir lieu avant cette échéance, et celles qui n'ont pas été utilisées ne sont ni reportées ni remboursées. Si le Coach annule une séance ou ne s'y présente pas, l'abonnement est prolongé si nécessaire pour laisser à l'Élève au moins 7 jours pour la reprendre."
          ]
        }
      ]
    },
    {
      id: "annulation-et-remboursement",
      title: "6. Annulation et remboursement",
      blocks: [
        {
          head: [
            "Situation",
            "Remboursement"
          ],
          rows: [
            [
              "Le Coach annule",
              "total, frais de service compris"
            ],
            [
              "Le Coach n'a pas rejoint la séance 5 minutes après le début",
              "total, quand l'Élève annule la séance dans l'app"
            ],
            [
              "L'Élève annule **plus de 24 h** avant le début",
              "total"
            ],
            [
              "L'Élève annule **moins de 24 h** avant le début, ou ne se présente pas",
              "aucun"
            ],
            [
              "L'Élève a **reporté** la séance moins de 24 h avant le début, puis l'annule",
              "aucun, sauf absence ou annulation du Coach"
            ],
            [
              "Séance incluse dans un abonnement",
              "pas de remboursement en argent ; la séance est recréditée dans l'abonnement si l'annulation intervient plus de 24 h avant, si le Coach annule ou s'il est absent ; sinon elle reste décomptée"
            ]
          ]
        },
        "Les remboursements sont effectués sur le moyen de paiement utilisé, sous 5 à 10 jours ouvrés selon la banque."
      ]
    },
    {
      id: "droit-de-retractation",
      title: "7. Droit de rétractation",
      blocks: [
        "Lorsque le Coach est un professionnel et que l'Élève est un consommateur, l'Élève dispose d'un **délai de rétractation de 14 jours** à compter de la réservation (article L221-18 du Code de la consommation).",
        {
          list: [
            "Si la séance a lieu **après** l'expiration de ce délai, l'Élève peut se rétracter sans motif dans ce délai, par la fonction d'annulation de l'app ou en écrivant à contact@zeeta.fr ; il est alors remboursé intégralement sous 14 jours.",
            "Si l'Élève réserve une séance qui a lieu **avant** la fin de ce délai, il demande expressément, en cochant la case prévue au paiement, que la prestation commence avant la fin du délai, et reconnaît qu'il **perd son droit de rétractation une fois la séance entièrement exécutée** (article L221-28, 1°). S'il se rétracte avant la séance, les règles de l'article 6 s'appliquent, et à défaut il est remboursé au prorata de ce qui n'a pas été fourni (article L221-25)."
          ]
        },
        "Modèle de formulaire de rétractation : « Je vous notifie par la présente ma rétractation du contrat portant sur la séance du (date) avec (nom du Coach), réservée le (date). Nom, adresse e-mail du compte, date. »"
      ]
    },
    {
      id: "deroulement-des-seances",
      title: "8. Déroulement des séances",
      blocks: [
        "Les séances se déroulent dans la visio intégrée. **Elles ne sont pas enregistrées.** Il est interdit à chacun des participants de les enregistrer sans l'accord écrit de l'autre."
      ]
    },
    {
      id: "regles-de-conduite",
      title: "9. Règles de conduite",
      blocks: [
        "Il est interdit :",
        {
          list: [
            "de publier des contenus illicites, haineux, harcelants, discriminatoires, à caractère sexuel ou violent ;",
            "de communiquer des coordonnées (téléphone, e-mail, réseaux sociaux) ou de proposer un paiement hors de Zeeta pour contourner la Plateforme ;",
            "de publier de faux avis ou de noter une séance qui n'a pas eu lieu ;",
            "d'usurper l'identité d'un tiers ou de créer plusieurs comptes ;",
            "pour un Coach, de fournir un conseil en investissement financier, une consultation juridique ou tout service réglementé sans disposer du statut requis (ex. CIF, avocat) ;",
            "de copier la Plateforme ou d'en extraire les données, dans les conditions précisées à l'article 17."
          ]
        },
        "La messagerie est filtrée automatiquement. Chaque utilisateur peut **signaler** un autre utilisateur ou un contenu et le **bloquer** depuis la conversation. L'équipe Zeeta examine chaque signalement sous 24 heures et peut supprimer le contenu, suspendre ou fermer le compte concerné."
      ]
    },
    {
      id: "avis",
      title: "10. Avis",
      blocks: [
        "Seul un Élève ayant réservé une séance confirmée avec un Coach peut publier un avis sur ce Coach, une fois par séance. Les avis sont affichés par date, du plus récent au plus ancien, et ne sont pas rémunérés. Zeeta ne modifie pas les avis et ne les supprime que s'ils enfreignent l'article 9 ; l'auteur en est alors informé."
      ]
    },
    {
      id: "responsabilite",
      title: "11. Responsabilité",
      blocks: [
        "Zeeta met en œuvre les moyens raisonnables pour assurer l'accès à la Plateforme, sans garantir une disponibilité ininterrompue. En sa qualité d'intermédiaire, Zeeta n'est pas responsable du contenu ni de la qualité des séances, qui relèvent du Coach. Rien dans les présentes ne limite la responsabilité de Zeeta en cas de faute lourde ou dolosive, ni les droits que le consommateur tient de la loi."
      ]
    },
    {
      id: "garantie-legale-de-conformite",
      title: "12. Garantie légale de conformité",
      blocks: [
        "Lorsque le Coach est un professionnel, l'Élève consommateur bénéficie de la garantie légale de conformité des services numériques et prestations prévue par le Code de la consommation, à faire valoir auprès du Coach, avec l'aide de Zeeta."
      ]
    },
    {
      id: "donnees-personnelles",
      title: "13. Données personnelles",
      blocks: [
        "Voir la Politique de confidentialité."
      ]
    },
    {
      id: "reclamations-et-mediation",
      title: "14. Réclamations et médiation",
      blocks: [
        "Toute réclamation peut être adressée à contact@zeeta.fr ou via Profil > Aide > Signaler un problème. Nous répondons sous 7 jours.",
        "À défaut de solution, le consommateur peut saisir gratuitement le médiateur de la consommation : [À COMPLÉTER : nom, adresse et site du médiateur]."
      ]
    },
    {
      id: "modification-des-conditions",
      title: "15. Modification des Conditions",
      blocks: [
        "Nous vous informerons de toute modification importante au moins 30 jours avant son entrée en vigueur. Si vous la refusez, vous pouvez supprimer votre compte avant cette date."
      ]
    },
    {
      id: "droit-applicable",
      title: "16. Droit applicable",
      blocks: [
        "Les présentes Conditions sont soumises au droit français. Le consommateur peut saisir la juridiction de son domicile ou celle du lieu de l'événement dommageable."
      ]
    },
    {
      id: "propriete-intellectuelle-copie-et-extraction-de-donnees",
      title: "17. Propriété intellectuelle, copie et extraction de données",
      blocks: [
        "La Plateforme (code, interface, textes, base de données, marque, logo) est protégée par le droit d'auteur, le droit des bases de données et le droit des marques. L'utilisateur reçoit seulement un droit personnel, non exclusif et non cessible de l'utiliser.",
        "Sauf autorisation écrite de Zeeta, et dans les limites prévues par la loi, il est interdit :",
        {
          list: [
            "de reproduire ou d'imiter tout ou partie de la Plateforme pour créer un produit ou un service concurrent, y compris à l'aide d'un outil d'intelligence artificielle ;",
            "de décompiler ou de désassembler l'application, hors des cas permis par l'article L122-6-1 du Code de la propriété intellectuelle ;",
            "d'extraire ou de réutiliser, par un robot ou manuellement, une partie substantielle des données de la Plateforme (profils, avis, tarifs, disponibilités), ou d'en extraire de façon répétée des parties non substantielles (articles L342-1 et L342-2 du même code) ;",
            "d'utiliser la Plateforme ou ses contenus pour entraîner ou alimenter un système d'intelligence artificielle."
          ]
        },
        "Zeeta **s'oppose à la fouille de textes et de données** sur l'ensemble de la Plateforme, au sens de l'article L122-5-3 du Code de la propriété intellectuelle et de l'article 4 de la directive (UE) 2019/790.",
        "Zeeta peut suspendre ou fermer le compte utilisé pour ces pratiques et demander réparation de son préjudice."
      ]
    }
  ]
};

export const conditionsCoachs: LegalDoc = {
  updated: "2026-12-31",
  intro: "Ces conditions complètent les Conditions générales d'utilisation et de vente (les « CGU/CGV ») et s'appliquent à toute personne proposant des séances sur Zeeta (le « Coach »).",
  sections: [
    {
      id: "statut-du-coach",
      title: "1. Statut du Coach",
      blocks: [
        {
          list: [
            "Le Coach exerce de manière **indépendante**. Il n'est ni salarié, ni mandataire, ni agent de Zeeta, et organise librement son activité (tarifs, disponibilités, contenu des séances).",
            "Lors de l'inscription, le Coach déclare s'il agit **en tant que professionnel** (et fournit alors son numéro SIREN) ou **en tant que particulier**. Cette information est affichée aux Élèves (article L111-7 du Code de la consommation). Un Coach qui exerce de manière habituelle et rémunérée doit se déclarer professionnel.",
            "Le Coach est seul responsable de ses obligations sociales et fiscales (déclaration de ses revenus, cotisations, TVA le cas échéant)."
          ]
        }
      ]
    },
    {
      id: "activites-reglementees",
      title: "2. Activités réglementées",
      blocks: [
        "Le Coach s'interdit toute prestation réglementée pour laquelle il ne dispose pas du statut requis, notamment :",
        {
          list: [
            "le **conseil en investissement financier** (statut CIF, enregistrement ORIAS) ou la recommandation personnalisée de produits financiers ;",
            "la **consultation juridique** ou la rédaction d'actes pour autrui (réservées aux professions réglementées, loi n° 71-1130 du 31 décembre 1971) ;",
            "tout acte relevant d'une profession de santé."
          ]
        },
        "Le coaching consiste à accompagner, transmettre une expérience et aider l'Élève à progresser, sans se substituer à ces professionnels."
      ]
    },
    {
      id: "profil-et-verification",
      title: "3. Profil et vérification",
      blocks: [
        {
          list: [
            "Les informations du profil (identité, photo, parcours, diplômes, expériences) doivent être exactes et à jour. La photo doit représenter le Coach.",
            "Le badge de vérification est attribué après validation, par un code, de l'adresse e-mail du compte du Coach. Il ne constitue pas une certification de son identité, de ses diplômes ou de son parcours. Zeeta peut retirer le badge ou suspendre un profil en cas d'informations trompeuses."
          ]
        }
      ]
    },
    {
      id: "seances",
      title: "4. Séances",
      blocks: [
        {
          list: [
            "Le Coach s'engage à être présent à l'heure de chaque séance réservée. Si le Coach annule, l'Élève est intégralement remboursé. S'il n'a pas rejoint la séance 5 minutes après le début, l'Élève peut l'annuler et être intégralement remboursé.",
            "Les séances ne doivent pas être enregistrées sans l'accord écrit de l'Élève."
          ]
        }
      ]
    },
    {
      id: "remuneration-et-virements",
      title: "5. Rémunération et virements",
      blocks: [
        {
          list: [
            "Le Coach fixe son tarif. L'Élève paie ce tarif majoré de **frais de service de 12 %**, perçus par Zeeta. Le Coach reçoit son tarif, sous réserve des remboursements prévus aux CGU/CGV et, lorsqu'un Élève utilise un code promotionnel, de la réduction correspondante.",
            "Les paiements sont encaissés par Stripe au nom et pour le compte du Coach. Pour recevoir ses virements, le Coach ouvre un compte **Stripe Connect** et accepte le Contrat de compte connecté Stripe (https://stripe.com/fr/legal/connect-account). Stripe peut demander des justificatifs d'identité.",
            "Les sommes deviennent disponibles une fois la séance terminée, à condition que le Coach l'ait rejointe. Pour un abonnement, elles se libèrent séance par séance, puis en totalité 31 jours après le paiement.",
            "Le Coach demande lui-même le virement de son solde disponible depuis l'application, à partir de 10 €. Le délai de réception dépend ensuite de Stripe et de sa banque."
          ]
        }
      ]
    },
    {
      id: "demarchage",
      title: "6. Démarchage",
      blocks: [
        "Le Coach peut proposer son aide à des Élèves qui l'ont rendu possible (onglet « Démarcher »). Ces propositions doivent être personnalisées et respectueuses. Les envois en masse, insistants ou après un refus sont interdits. Un Élève peut bloquer un Coach à tout moment."
      ]
    },
    {
      id: "obligations-fiscales-communiquees-par-zeeta",
      title: "7. Obligations fiscales communiquées par Zeeta (DAC7)",
      blocks: [
        "Conformément à la directive (UE) 2021/514 et à l'article 1649 ter A du Code général des impôts, Zeeta doit déclarer chaque année à l'administration fiscale les revenus perçus par les Coachs via la Plateforme, ainsi que leurs informations d'identification : nom, adresse, date de naissance, numéro d'identification fiscale, SIREN le cas échéant, IBAN, montant des revenus et nombre de séances par trimestre. Le Coach s'engage à fournir ces informations sur demande ; à défaut, après deux relances, Zeeta peut suspendre ses virements ou son compte. Zeeta communique au Coach, avant le 31 janvier, les informations déclarées le concernant."
      ]
    },
    {
      id: "contenus-et-propriete",
      title: "8. Contenus et propriété",
      blocks: [
        "Le Coach reste propriétaire des contenus qu'il publie (textes, vidéo, documents). Il accorde à Zeeta, pour la durée de son inscription, une licence gratuite et non exclusive pour les afficher sur la Plateforme et dans sa communication sur l'offre de Zeeta."
      ]
    },
    {
      id: "suspension-et-resiliation",
      title: "9. Suspension et résiliation",
      blocks: [
        "Zeeta peut suspendre ou fermer le compte d'un Coach qui ne respecte pas les présentes conditions ou les CGU/CGV, après l'avoir informé des motifs, sauf urgence (fraude, atteinte à la sécurité des Élèves). Le Coach peut contester la décision en écrivant à contact@zeeta.fr. Les séances déjà réservées sont alors annulées et remboursées aux Élèves.",
        "Le Coach peut fermer son compte à tout moment, après avoir honoré ou annulé ses séances à venir."
      ]
    }
  ]
};
