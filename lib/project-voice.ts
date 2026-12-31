export type ProjectFlowStep = { label: string; text: string };

// Le récit d'un projet, à la première personne. Le schéma est facultatif :
// il n'apparaît que lorsqu'un enchaînement d'étapes aide vraiment à comprendre.
export type ProjectVoice = {
  narrative: string[];
  flowTitle?: string;
  flow?: ProjectFlowStep[];
};

export const projectVoice: Record<string, ProjectVoice> = {
  "job-radar": {
    narrative: [
      "En cherchant un poste, je retombais sur les mêmes annonces d'un site à l'autre. Un titre me plaisait, et trois lignes plus bas il fallait huit ans d'expérience. J'ai fini par construire mon propre outil.",
      "Job Radar réunit les offres, retire les doublons et me dit pourquoi une annonce remonte. Chaque note renvoie à une règle et à un extrait de l'annonce, donc je peux la contester. Au début, j'envoyais tout moi-même. Depuis novembre, l'outil envoie seul le mail quand la note atteint 60 et que ses contrôles passent. S'il tombe sur un captcha ou un compte à créer, il s'arrête et me laisse le dossier.",
      "Le 12 septembre, je me suis rendu compte que six candidatures parties hors de l'application manquaient au suivi. Je les ai réintégrées à la main, avec leurs justificatifs. La version dont je me sers reste privée parce qu'elle contient mon CV et mes démarches. Celle qui est sur GitHub tourne avec 42 offres fictives."
    ],
    flowTitle: "D'une annonce à une candidature suivie",
    flow: [
      { label: "Collecte", text: "Je ne lis que les sources qui l'autorisent, et les doublons sautent." },
      { label: "Classement", text: "Une note, la règle qui la donne, l'extrait de l'annonce." },
      { label: "Lecture", text: "Je regarde l'offre et ce qui manque à mon profil." },
      { label: "Dossier", text: "Envoyé par mail si les contrôles passent, sinon déposé par moi." },
      { label: "Suivi", text: "Toutes mes démarches au même endroit." }
    ]
  },
  "les-petites-griffes": {
    narrative: [
      "Ma sœur tient un studio de nail art. Elle voulait un site qu'elle puisse mettre à jour sans m'appeler à chaque changement de tarif, alors je lui ai fait un back-office à sa mesure, où elle gère sa galerie, ses prestations, ses prix et sa FAQ.",
      "Les mêmes questions lui revenaient sans arrêt par message (combien ça coûte, quand il reste de la place, où se trouve le studio). Un assistant y répond maintenant sur le site, et il ne sort pas de ces sujets. Je n'ai rien facturé, c'est un projet de famille. Le site est en ligne et elle s'en sert."
    ],
    flowTitle: "Qui touche à quoi",
    flow: [
      { label: "Ma sœur", text: "Elle change sa galerie, ses tarifs et sa FAQ depuis le back-office." },
      { label: "Supabase", text: "Les contenus y sont rangés, hors du code." },
      { label: "Le site", text: "Next.js les affiche, Vercel les sert." },
      { label: "L'assistant", text: "Il répond sur les prix, les créneaux et l'adresse." }
    ]
  },
  "educool-v2": {
    narrative: [
      "Dans cette classe, les acquis se suivent avec des ceintures de compétences, un peu comme au judo. L'enseignante notait les ceintures d'un côté, puis recopiait tout dans les livrets de l'autre.",
      "Educool V2 lui évite la seconde saisie. Elle retrouve un élève, note ses ceintures, écrit son appréciation, et le livret se prépare avec. J'ai replié les formulaires secondaires pour que la liste de la classe reste sous les yeux, parce que sur une tablette on perd vite le fil.",
      "En décembre 2026, j'ai refait les livrets pour qu'ils tiennent sur quatre pages A4, identiques à l'écran et à l'impression. J'ai aussi ajouté les fiches d'éveil et les dictées, avec leurs corrigés. L'outil lui est réservé. Tout ce que je montre ici utilise des élèves inventés.",
      "Je prépare aussi une version pour les autres classes. Un enseignant pourra s'en servir seul, sans moi. Elle marche sur mon ordinateur et n'est pas encore en ligne. Je n'en montre pas plus pour l'instant."
    ],
    flowTitle: "De la saisie au livret",
    flow: [
      { label: "L'élève", text: "Retrouvé avec les filtres de la classe." },
      { label: "Ses ceintures", text: "Notées matière par matière." },
      { label: "L'appréciation", text: "Écrite dans la même fiche." },
      { label: "Le livret", text: "Préparé à partir de cette saisie, sans recopie." }
    ]
  },
  "educool-la-herse": {
    narrative: [
      "La banque existait déjà dans la classe, sur papier. Je lui ai donné des lieux, des personnages et des conséquences qui se voient.",
      "Cool Bank est devenu une île en 3D. Les élèves y gagnent des cools avec des quêtes, les déposent à la banque, achètent un terrain et regardent leur maison grandir, de la tente au manoir. Jusqu'à 30 élèves jouent dans la même partie, et l'enseignante peut geler le monde, rappeler tout le monde ou couper le chat.",
      "J'ai refait le jeu plusieurs fois. D'abord dans le navigateur, ensuite dans Godot pour la V4, parce qu'un vrai jeu installé tient mieux sur les vieux ordinateurs de l'école. La V5, commencée fin novembre 2026, ajoute neuf îles autour du bourg, de Noirmoutier à Moorea, et dix châteaux où l'on révise. Elle tourne sur mon Mac et n'est pas encore à l'école."
    ]
  },
  capselys: {
    narrative: [
      "Capsélys a un site WordPress monté avec Divi, et un parcours d'adhésion trop long. J'en ai fait mon sujet d'atelier pendant le MBA.",
      "J'ai tout fait sur une copie du site, jamais sur le vrai. Avec Divi, le code d'une page ne dit pas ce que l'œil verra, donc j'ai contrôlé le rendu écran par écran avant de présenter quoi que ce soit. J'ai aussi essayé Divi 5 et je suis revenu à la version 4, parce que l'édition visuelle cassait une fois le contenu en place.",
      "La règle que j'ai gardée est simple. Ce que la gérante modifie reste dans Divi, et ce qui peut casser le site (formulaires, SEO, sécurité, assistant) reste dans le code. La refonte n'est jamais passée en production, donc je n'ai pas de chiffre d'adhésion à montrer."
    ]
  },
  iscom: {
    narrative: [
      "J'ai fait mon alternance chez ISCOM, une école de communication. J'y préparais des contenus SEO que je montais ensuite dans Drupal, sur un site de 359 pages.",
      "Avant d'écrire, je regardais dans Semrush quelles pages se faisaient concurrence sur les mêmes recherches. Puis je rédigeais, et je reprenais chaque chiffre pour retrouver sa source. Les IA inventent des chiffres plausibles et j'en ai fait les frais. La checklist d'avant publication vient de là.",
      "J'avais automatisé une partie de la saisie et des contrôles avec Playwright. Le bouton Publier, lui, restait à l'équipe éditoriale. L'alternance s'est terminée fin août 2026."
    ],
    flowTitle: "Le trajet d'un article",
    flow: [
      { label: "Semrush", text: "Je repère les pages qui se font concurrence." },
      { label: "Rédaction", text: "J'écris, et chaque chiffre retrouve sa source." },
      { label: "Checklist", text: "Ce que je vérifie avant d'aller plus loin." },
      { label: "Drupal", text: "Saisie et contrôles, en partie automatisés." },
      { label: "L'équipe", text: "C'est elle qui décide de publier." }
    ]
  },
  preuvia: {
    narrative: [
      "Quand quelqu'un demande un conseil à ChatGPT, la réponse cite deux ou trois marques. Preuvia servait à savoir si la tienne en faisait partie.",
      "Je posais les mêmes questions à ChatGPT, Claude, Perplexity et Gemini. Je notais ensuite quatre choses de 0 à 3 (la marque apparaît-elle, ce qui est dit est-il exact, est-ce à jour, la source est-elle citable) et je regardais qui sortait à sa place. Le client devait repartir avec un PDF et une liste de contenus à publier.",
      "J'ai arrêté l'offre à l'automne 2026 sans l'avoir vendue. Le site est encore en ligne. J'ai gardé la méthode pour ce portfolio, qui a son llms.txt et ses fichiers lisibles par les assistants."
    ],
    flowTitle: "Le déroulé d'un audit",
    flow: [
      { label: "Les questions", text: "Des recherches générales, et d'autres qui nomment la marque." },
      { label: "Quatre assistants", text: "Le même jeu de questions pour chacun." },
      { label: "La grille", text: "Quatre critères, notés de 0 à 3." },
      { label: "Les sources", text: "Qui est cité à la place de la marque." },
      { label: "Le PDF", text: "Quoi publier, et quoi tester de nouveau." }
    ]
  },
  "cortex-bridge": {
    narrative: [
      "Je payais déjà ChatGPT et je ne voulais pas d'un second abonnement pour avoir un agent de code. J'ai donc branché l'un sur l'autre.",
      "ChatGPT réfléchit et propose un plan, dans une conversation normale. Une extension Chrome lit sa décision et l'envoie à une console qui tourne sur ton ordinateur. Tu valides ou tu refuses. Si tu valides, Cortex agit dans le dossier que tu as choisi, pas ailleurs, puis renvoie son rapport dans la conversation. Une validation mal formée arrête tout.",
      "C'est une preview, et elle a une vraie limite. Piloter ChatGPT par son interface va contre les conditions d'OpenAI, alors ce mode ne s'active que si tu le demandes en connaissance de cause. Je n'ai pas encore vérifié l'installation sur un Mac neuf ni sous Windows."
    ],
    flowTitle: "Une action, du plan à l'exécution",
    flow: [
      { label: "ChatGPT", text: "Il analyse et propose un plan." },
      { label: "L'extension", text: "Elle lit la décision dans Chrome." },
      { label: "La console", text: "Elle reçoit la mission sur ta machine." },
      { label: "Toi", text: "Tu valides ou tu refuses." },
      { label: "L'exécuteur", text: "Il agit dans le dossier choisi, pas ailleurs." },
      { label: "Le rapport", text: "Il revient dans la conversation." }
    ]
  },
  "battle-engine": {
    narrative: [
      "Battle Engine fabrique des vidéos de combat en un contre un, Gojo contre Sukuna par exemple, sans que j'ouvre un logiciel de montage.",
      "Un script Python lance le combat dans Godot et le filme. FFmpeg assemble les séquences, RIFE ajoute des images pour lisser les mouvements, et la vidéo part sur YouTube. Tout ça tourne la nuit. Si la chaîne plante en route, elle reprend à la dernière étape finie au lieu de tout recalculer.",
      "Le 23 septembre, mon contrôle de lisibilité refusait un épisode qui était bon. Il analysait l'image entière alors que seul le bandeau comptait. J'ai corrigé ça sans toucher au seuil, et l'épisode BL05 est sorti."
    ],
    flowTitle: "Comment une vidéo se fabrique",
    flow: [
      { label: "Python", text: "Un script lance et suit toute la chaîne." },
      { label: "Godot", text: "Le moteur joue le combat et le filme." },
      { label: "FFmpeg", text: "Les séquences sont assemblées." },
      { label: "RIFE", text: "Des images sont ajoutées pour lisser le mouvement." },
      { label: "Contrôle", text: "Si le bandeau est illisible, la vidéo ne part pas." },
      { label: "YouTube", text: "La vidéo est publiée." }
    ]
  },
  hoopsphere: {
    narrative: [
      "HoopSphere est un projet de MBA à quatre, une application qui lit les feuilles de match du basket amateur pour en sortir des statistiques. Je n'ai pas écrit une ligne du code. Ma part, c'était l'étude de marché, les personas, le plan Instagram, une campagne d'emails vers les coachs et les projections financières du business plan.",
      "On a réuni une audience. Personne n'a encore payé pour l'application."
    ]
  },
  "rag-starter-kit": {
    narrative: [
      "Un cabinet qui interroge ses documents avec une IA ne veut pas voir remonter ceux d'un autre client. J'ai construit ce prototype autour de cette contrainte, avec un espace par client et quatre étapes que je pouvais tester une par une.",
      "J'ai perdu le code source pendant une migration de disque. Il reste un audit du 29 juin 2026 et l'historique des commits. Je sais encore expliquer comment c'était fait, mais je ne peux plus le faire tourner."
    ],
    flowTitle: "Le chemin d'une question",
    flow: [
      { label: "Ingestion", text: "Les documents d'un client sont découpés et indexés." },
      { label: "Recherche", text: "Les passages utiles sont retrouvés, dans son espace seulement." },
      { label: "Réponse", text: "Elle cite les passages dont elle vient." },
      { label: "Évaluation", text: "Des cas de test qu'on peut rejouer." }
    ]
  },
  "board-ia-pme": {
    narrative: [
      "Une IA à qui on demande un avis en donne un, et elle a l'air sûre d'elle. Je voulais voir ce que ça donne quand cinq analyses de la même question se contredisent.",
      "Cinq agents répondaient chacun de leur côté. Un classement et une pondération écrits en dur triaient leurs sorties, et sous un certain seuil de confiance le prototype refusait de conclure. Mistral rédigeait la synthèse à la fin. Le tout tenait en 437 lignes. La source n'est plus sur ma machine, et le README promettait plus que ce que j'avais codé."
    ]
  },
  edusemantix: {
    narrative: [
      "C'est un jeu où il faut deviner un mot secret. Tu proposes « livre », le jeu te dit si tu chauffes, et tu recommences.",
      "J'en ai fait une version à plusieurs, où tout le monde voit la partie avancer en direct. Les vecteurs de mots sont calculés à l'avance en Python et stockés en binaire, ce qui laisse un seul petit serveur Node tout servir. La démo est en ligne. Elle dort quand personne ne joue, donc compte une dizaine de secondes au premier chargement."
    ],
    flowTitle: "Ce qui se passe à chaque essai",
    flow: [
      { label: "Avant la partie", text: "Python a déjà calculé les vecteurs de mots." },
      { label: "Ton mot", text: "Il part au serveur." },
      { label: "Le score", text: "Sa proximité de sens avec le mot secret." },
      { label: "En direct", text: "Tous les joueurs voient la partie avancer." }
    ]
  },
  "pokemon-gen4-toolkit": {
    narrative: [
      "Je voulais comprendre comment un jeu de la Nintendo DS range ses textes, ses événements et ses zones. Le plus simple était d'aller regarder.",
      "J'ai écrit mes propres outils en Python au lieu de passer par un éditeur existant. Ils ouvrent les archives du jeu, déchiffrent les textes et me laissent modifier un dialogue, un script ou les statistiques d'une espèce. Le plus long a été le moteur de texte, que j'ai réécrit pour comprendre le chiffrement.",
      "Je ne distribue ni le jeu ni ses images. Sans une copie que tu possèdes déjà, les outils ne font rien."
    ]
  },
  "claude-code-soul": {
    narrative: [
      "À force de régler Claude Code, j'avais un seul gros fichier où le caractère de l'assistant (son ton, ce qu'il refuse) était mélangé à la technique.",
      "J'ai séparé les deux. Un fichier porte l'identité, les autres portent les règles, les skills, les agents et les hooks. Les outils lourds ne se chargent que lorsqu'on les appelle. Le dépôt est public sous licence MIT, et un contrôle cherche les secrets oubliés avant chaque publication. C'est ma configuration, avec mes manies, donc à adapter avant de la reprendre."
    ]
  }
};
