import type { Metadata } from "next";

export type ProjectTier = 1 | 2 | 3;
export type EvidenceLevel = "public" | "private" | "self-declared";
export type ProofImage = { src: string; caption: string; width: number; height: number; poster?: string };

export type ProjectNarrativeBlock = {
  title: string;
  lead: string;
  items: string[];
};

export type ProjectStory = {
  purposeTitle: string;
  purposeLead: string;
  purpose: string[];
  roles: Array<{ title: string; text: string }>;
  galleryGroups: Array<{
    kicker: string;
    title: string;
    description: string;
    featuredFirst?: boolean;
    images: ProofImage[];
  }>;
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  type: string;
  period: string;
  role: string;
  roleSummary?: string;
  status: string;
  evidenceLevel: EvidenceLevel;
  tier: ProjectTier;
  image: string;
  heroImage?: ProofImage;
  architectureImage?: ProofImage;
  architectureTitle?: string;
  architectureLead?: string;
  fullColorMedia?: boolean;
  cardStatus?: string;
  // Où en est le projet, en une ou deux phrases écrites à la main. Remplace la
  // liste des limites sur la page ; la liste reste dans le détail technique.
  stateNote?: string;
  story?: ProjectStory;
  need?: ProjectNarrativeBlock;
  intention?: ProjectNarrativeBlock;
  proofLine: string;
  summary: string;
  stack: string[];
  recruiterProof: string[];
  constraints: string[];
  decisions: Array<{
    decision: string;
    why: string;
    rejected: string;
  }>;
  delivered: string[];
  results: string[];
  limits: string[];
  architecture?: string[];
  versions?: Array<{
    label: string;
    name: string;
    publicStatus?: string;
    status: string;
    summary: string;
    evidence: string[];
    limits: string[];
  }>;
  versionsTitle?: string;
  v2?: string[];
  notMeasured?: string[];
  repoStatus?: string;
  liveLabel?: string;
  evidenceNote?: string;
  metaDescription?: string;
  cardLine?: string;
  video?: string;
  videoWidth?: number;
  videoHeight?: number;
  noindex?: boolean;
  // Le code vient de l'équipe, pas de Jonas (ex. HoopSphere : sa part est le marketing).
  // Pilote le JSON-LD : contributor au lieu d'author, pas de programmingLanguage.
  codeByOthers?: boolean;
  gallery?: ProofImage[];
  mapHref?: string;
  mapLabel?: string;
  links: Array<{
    label: string;
    href: string;
    external?: boolean;
    /** Bouton affiché à côté du lien principal, en haut de la fiche. */
    besidePrimary?: boolean;
  }>;
};

// Origine canonique unique : env en prod (jonassuhard.com dès SSL), sinon URL Vercel live.
// Pilote metadataBase, sitemap, robots et JSON-LD pour qu'ils pointent tous la même origine crawlable.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jonassuhard.com"
).replace(/\/$/, "");

export const site = {
  name: "Jonas Suhard",
  title: "Growth Engineer junior",
  seoTitle: "Growth Engineer IA & automatisation à Paris | Jonas Suhard",
  headline: "Growth Engineer junior · IA appliquée & automatisation",
  roleAliases: ["Product Builder IA", "Chef de projet IA junior"] as const,
  careerGoalTitle: "Forward Deployed Engineer",
  careerGoalShort:
    "Je cherche à évoluer vers un rôle de Forward Deployed Engineer.",
  careerGoal:
    "Je cherche à évoluer vers un rôle de Forward Deployed Engineer. Je veux comprendre un besoin concret, construire une première solution avec l'équipe ou le client, la tester, puis la rendre facile à reprendre.",
  description:
    "Growth Engineer junior à Paris : IA appliquée, automatisations, sites Next.js, workflows LLM et dashboards. Projets documentés, preuves, CV et contact.",
  email: "jonas.suhard@gmail.com",
  github: "https://github.com/Jonassuhard",
  portfolioRepo: "https://github.com/Jonassuhard/portfolio-jonassuhard",
  linkedin: "https://www.linkedin.com/in/jonas-suhard-b73923245/",
  // Micro-entreprise fermée fin 2026 : plus de profil Malt affiché.
  malt: "",
  location: "Paris, France",
  availability: "immédiatement",
  availabilityDate: "2026-10-01",
  cvClassic: "/cv.pdf",
  cvStyled: "/cv-portfolio.pdf"
};

export const evidenceLevelMeta: Record<
  EvidenceLevel,
  { label: string; description: string }
> = {
  public: {
    label: "Preuve publique",
    description: "Un lien public permet de contrôler au moins l'élément principal."
  },
  private: {
    label: "Preuves privées",
    description: "La preuve existe hors ligne ou contient des données qui ne peuvent pas être publiées."
  },
  "self-declared": {
    label: "À documenter",
    description: "L'élément est conservé comme contexte, sans métrique citée tant que la preuve manque."
  }
};

export function toAnchorId(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Canonical par page. En App Router, `alternates` défini dans une page REMPLACE
// entièrement celui du layout (pas de merge profond) : ce helper réinjecte donc
// les types agent-readable en même temps que le canonical propre à la page.
export const pageAlternates = (path: string) => ({
  canonical: path,
  types: {
    "application/json": "/profile.json",
    "text/markdown": "/profile.md"
  }
});

// Image OG partagée (fichier de convention app/opengraph-image.png, 1200x630).
// À réinjecter à la main : dès qu'une page déclare son propre openGraph, Next
// n'ajoute plus l'image de convention automatiquement.
export const ogImage = "/opengraph-image.png";

// Métadonnées d'une page statique : canonical + types agent-readable, plus un
// bloc OpenGraph/Twitter PROPRE à la page. Sans ça, partager /recruteurs sert la
// carte de la home (le layout ne porte pas d'url, chaque page pose la sienne).
export const pageMeta = (opts: {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
}): Metadata => {
  const ogTitle = opts.ogTitle ?? `${opts.title} | Jonas Suhard`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: pageAlternates(opts.path),
    openGraph: {
      title: ogTitle,
      description: opts.description,
      url: opts.path,
      type: "website",
      locale: "fr_FR",
      images: [ogImage]
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: opts.description,
      images: [ogImage]
    }
  };
};

export const projects: Project[] = [
  {
    slug: "job-radar",
    stateNote: "Je m'en sers tous les matins pour ma propre recherche. Depuis novembre 2026, il envoie seul un mail de candidature quand la note atteint 60 et que ses contrôles passent. Les autres dossiers attendent que je les dépose. Ma version est privée, et l'édition Community est sur GitHub depuis fin août 2026, en beta, avec ses tests. LinkedIn, Indeed et Welcome to the Jungle ne sont pas lus automatiquement, j'importe leurs offres à la main. Je n'ai pas encore assez de recul pour dire si l'outil me fait gagner du temps.",
    roleSummary: "J'ai conçu le parcours, développé l'application avec l'aide de l'IA et vérifié ses principaux usages. Le classement repose sur des règles explicites, pas sur l'avis d'un modèle.",
    title: "Job Radar - trier les offres et suivre mes candidatures",
    shortTitle: "Job Radar",
    type: "Radar d'offres déployé + édition open source",
    period: "Depuis juillet 2026",
    role: "Conception produit, architecture, développement full-stack, déploiement cloud, sécurité et QA",
    status: "Version personnelle déployée, édition Community v0.1.0-beta.1 publique",
    evidenceLevel: "public",
    tier: 1,
    image: "/assets/cards/job-radar-duotone-20261113-art.webp",
    heroImage: {
      "src": "/assets/proof/job-radar/offer-detail-20260908.webp",
      "caption": "Radar local : liste et détail d'une offre, raisons de la note et préparation du dossier. Données fictives.",
      "width": 1440,
      "height": 960
    },
    architectureImage: {
      src: "/assets/proof/job-radar/architecture-v2-20260831.webp",
      caption: "Architecture actuelle : la version personnelle relie Vercel, les jobs et l'API Cloud Run, Turso et Google Drive ; l'édition Community reste locale.",
      width: 1440,
      height: 900
    },
    architectureTitle: "Deux versions, un même principe : expliquer chaque décision.",
    architectureLead:
      "La version personnelle a une interface et une API dans le cloud, et un passage quotidien sur mon Mac. L'édition Community reste locale et utilise un corpus fictif.",
    fullColorMedia: true,
    cardStatus: "Version personnelle déployée, édition Community publique",
    repoStatus: "Version personnelle privée, édition Community publique sous licence MIT (github.com/Jonassuhard/job-radar-community)",
    liveLabel: "Repo Community et preuve v0.1.0-beta.1",
    mapHref: "/job-radar/architecture-map.html",
    mapLabel: "Carte d'architecture",
    evidenceNote:
      "Règle d'envoi et rapport du matin relus le 30 décembre 2026. Le passage quotidien tourne sur mon Mac. La preuve de déploiement du 25 août et les captures fictives du 8 septembre restent datées. Community v0.1.0-beta.1 reste la version publique : 336 tests backend, 36 frontend et 37 E2E sans échec ; 8 E2E ignorés intentionnellement dans cette preuve historique.",
    metaDescription:
      "Job Radar réunit les offres d'emploi, explique leur classement et suit les candidatures. Un projet personnel avec une édition open source sur données fictives.",
    cardLine:
      "Réunir les offres d'emploi, comprendre lesquelles examiner et garder une trace de mes candidatures.",
    need: {
      title: "Des offres dispersées, difficiles à comparer.",
      lead:
        "Les mêmes annonces reviennent sur plusieurs plateformes. Un titre intéressant peut cacher un poste trop senior ou des compétences manquantes. J'avais besoin de comparer les offres et de retrouver mes démarches au même endroit.",
      items: [
        "Réunir les offres autorisées dans un même endroit sans perdre leur source.",
        "Voir rapidement le métier réel, le niveau attendu et les compétences demandées.",
        "Savoir pourquoi une offre remonte, ce qui manque et quelle action faire ensuite."
      ]
    },
    intention: {
      title: "Classer les offres et me dire pourquoi.",
      lead:
        "Chaque note montre ses raisons et ce qui manque. Sous 60, rien ne part. À partir de 60, l'outil prépare un dossier. Il l'envoie par mail si ses contrôles passent, sinon il me le laisse.",
      items: [
        "Séparer pertinence, confiance dans les données et fraîcheur de l'offre.",
        "Montrer les extraits qui justifient la note et le niveau réel du poste.",
        "Faire remonter une courte file d'actions plutôt qu'un tableau infini.",
        "S'arrêter devant un captcha, un compte à créer ou un doute, et me passer la main."
      ]
    },
    architecture: [
      "L'interface React personnelle est servie par Vercel et appelle une API FastAPI sur Cloud Run.",
      "Des jobs Cloud Run collectent uniquement les sources autorisées, normalisent les annonces et retirent les doublons.",
      "Turso conserve les offres et leurs états ; Google Drive conserve les documents et sauvegardes prévus par le parcours privé.",
      "Le scoring reste déterministe : métier, compétences, preuves, séniorité et contraintes sont expliqués séparément.",
      "L'édition Community utilise le même principe avec un corpus fictif, FastAPI, React et SQLite sur la machine."
    ],
    versions: [
      {
        label: "Version personnelle",
        name: "Signal Desk déployé",
        status: "Déployée en privé",
        summary:
          "Elle collecte les sources autorisées, classe les offres, explique le métier réel et organise les prochaines actions. Le frontend, l'API et les tâches planifiées sont déployés.",
        evidence: [
          "Frontend Vercel et huit routes contrôlés en HTTP 200 le 25 août 2026.",
          "Dernière exécution de production vérifiée avec huit sources en état OK et intégrité de la base confirmée.",
          "QA privée sur cinq largeurs, navigation clavier et contrôles Axe."
        ],
        limits: [
          "L'application et ses données restent privées ; aucune démo publique connectée à la base réelle n'est proposée.",
          "Application Assist est validé localement mais pas activé en production."
        ]
      },
      {
        label: "Édition Community",
        name: "v0.1.0-beta.1",
        publicStatus: "Beta publique open source",
        status: "Publique sur GitHub sous licence MIT",
        summary:
          "Cette édition partage le noyau du Radar sans profil, CV, candidatures ni données privées. Elle fonctionne localement avec 42 offres fictives et un import JSON contrôlé.",
        evidence: [
          "336 tests backend, 36 tests frontend et 37 tests E2E sans échec.",
          "20 combinaisons route et viewport sans violation Axe ni débordement.",
          "Dépôt, historique nettoyé, archive et distributions audités dans la preuve publique."
        ],
        limits: [
          "La beta Community est plus petite que la version personnelle et ne contient pas son infrastructure cloud.",
          "Elle ne prouve ni adoption externe ni résultat de recherche d'emploi."
        ]
      }
    ],
    versionsTitle: "Deux versions, deux niveaux de preuve.",
    notMeasured: [
      "Gain de temps moyen et effet sur les réponses obtenues : pas encore mesurés sur un échantillon suffisant.",
      "Adoption externe de l'édition Community : pas encore mesurée."
    ],
    proofLine:
      "Un besoin personnel transformé en outil de travail, avec un classement explicable, un suivi des démarches et une édition publique sur données fictives.",
    summary:
      "J'ai construit la version personnelle de Job Radar pour réunir les offres, comprendre lesquelles examiner et suivre mes candidatures. Au-dessus d'un seuil, l'outil prépare le dossier et l'envoie par mail si ses contrôles passent. Sinon, c'est moi qui le dépose. Une édition Community partage le noyau avec des données fictives.",
    stack: ["Python", "FastAPI", "React", "Turso", "Cloud Run", "Vercel", "Playwright"],
    recruiterProof: [
      "Partir d'un besoin concret et relier collecte, classement et suivi dans une même application.",
      "Choisir ce qui peut être automatisé et ce qui doit rester une décision humaine.",
      "Partager une édition open source sans exposer les CV ni les candidatures."
    ],
    constraints: [
      "Ne collecter automatiquement que les sources et APIs qui l'autorisent.",
      "Garder le profil, les documents et les candidatures hors du dépôt public.",
      "Ne jamais contourner un captcha, créer un compte ou saisir un mot de passe.",
      "Conserver un chemin local et reproductible pour l'édition Community."
    ],
    decisions: [
      {
        decision: "Score déterministe et preuves visibles",
        why: "Chaque note peut être reliée à une règle et à un extrait de l'annonce.",
        rejected: "Un classement LLM opaque impossible à reproduire."
      },
      {
        decision: "Pertinence, confiance et fraîcheur séparées",
        why: "Une bonne offre peut être ancienne ou mal documentée ; un seul score cacherait cette différence.",
        rejected: "Une note globale sans explication."
      },
      {
        decision: "Version privée et édition Community séparées",
        why: "Le produit personnel garde ses données et son infrastructure ; le public reçoit uniquement le noyau partageable.",
        rejected: "Nettoyer à la main une copie du dépôt privé avec un risque de fuite."
      },
      {
        decision: "Envoyer seul uniquement quand tous les contrôles passent",
        why: "Un dossier prêt qui attend ne sert à rien. L'outil envoie donc le mail quand la note atteint 60, que la lettre et la langue sont bonnes et qu'aucun envoi n'existe déjà pour ce poste.",
        rejected: "Envoyer en masse, ou contourner un captcha pour aller plus vite."
      }
    ],
    delivered: [
      "J'ai relié la collecte des offres, leur classement et le suivi des candidatures dans une interface développée avec l'aide de l'IA.",
      "J'ai séparé la pertinence d'une offre de la fiabilité des informations. Chaque classement doit pouvoir être expliqué et vérifié.",
      "Une erreur concrète : des candidatures envoyées hors de l'application manquaient au suivi. Le rapprochement du 12 septembre a réintégré six candidatures à partir des justificatifs, en conservant leur origine externe sans inventer une validation dans l'outil.",
      "Depuis septembre 2026, des contrôles locaux du CV et des preuves manquantes dans la fiche offre et les documents, sans modifier le score ni déclencher un envoi.",
      "Depuis novembre 2026, un passage chaque matin : lire les réponses dans la boîte mail, collecter, noter, préparer les dossiers, envoyer ceux qui passent les contrôles, puis écrire un rapport.",
      "Un verrou par poste, posé avant chaque envoi, pour ne jamais candidater deux fois à la même offre.",
      "Une infrastructure privée Vercel, Cloud Run, Turso et Google Drive avec tâches planifiées.",
      "Une édition Community MIT, installable localement avec corpus fictif et preuve de release."
    ],
    results: [
      "Rapprochement local du 12 septembre 2026 : six candidatures réintégrées dans le rapport de suivi. Ce contrôle documenté ne constitue pas un audit de la base actuelle.",
      "Version personnelle contrôlée en production le 25 août 2026 : huit sources en état OK, base intègre et huit routes frontend en HTTP 200.",
      "Interface personnelle vérifiée en privé sur cinq largeurs, au clavier et avec Axe.",
      "Édition Community v0.1.0-beta.1 : 336 tests backend, 36 frontend et 37 E2E sans échec ; 8 E2E ignorés intentionnellement.",
      "Édition Community : 20 combinaisons route/viewport sans violation Axe ni débordement."
    ],
    limits: [
      "L'envoi automatique se limite au mail, à partir de 60. Un formulaire avec captcha ou compte à créer reste à déposer à la main.",
      "Application Assist est testé localement mais n'est pas activé en production.",
      "LinkedIn, Indeed et Welcome to the Jungle restent des imports manuels ; Job Radar ne les scrape pas automatiquement.",
      "La version personnelle et sa base ne sont pas publiques ; les captures du portfolio utilisent uniquement des données fictives.",
      "La preuve Community est datée et ne prouve ni adoption externe ni résultat de recherche d'emploi."
    ],
    gallery: [
      {
        "src": "/assets/proof/job-radar/radar-20260908.webp",
        "caption": "Radar : quatre offres retenues à partir d'une base de démonstration. Entreprises et données fictives.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/job-radar/insights-20260908.webp",
        "caption": "Insights : volumes, décisions et compétences. L'interface signale que l'échantillon est insuffisant pour une tendance. Données fictives.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/job-radar/radar-mobile-20260908.webp",
        "caption": "Détail d'une offre sur mobile, avec les mêmes raisons de classement. Données fictives.",
        "width": 390,
        "height": 844
      }
    ],
    links: [
      {
        label: "Repo GitHub",
        href: "https://github.com/Jonassuhard/job-radar-community",
        external: true
      },
      {
        label: "Configurer son radar",
        href: "https://github.com/Jonassuhard/job-radar-community/blob/main/docs/CONFIGURATION.md",
        external: true
      },
      {
        label: "Architecture publique",
        href: "https://github.com/Jonassuhard/job-radar-community/blob/main/docs/ARCHITECTURE.md",
        external: true
      },
      {
        label: "Preuve v0.1.0-beta.1",
        href: "https://github.com/Jonassuhard/job-radar-community/blob/main/docs/verification/v0.1.0-beta.1.json",
        external: true
      },
      { label: "Carte d'architecture", href: "/job-radar/architecture-map.html" },
      { label: "Version Markdown", href: "/projects/job-radar.md" }
    ]
  },
  {
    slug: "les-petites-griffes",
    stateNote: "Le site est en ligne et ma sœur le met à jour seule. Le 1er août 2026, j'ai contrôlé les 18 pages publiques sur mobile et sur grand écran. Je ne sais pas combien de demandes le site lui apporte, rien ne le mesure pour l'instant.",
    roleSummary: "J'ai conçu le site, développé l'espace de gestion et mis en place le référencement et l'assistant IA.",
    title: "Les Petites Griffes - site live, CMS et assistant IA",
    shortTitle: "Les Petites Griffes",
    type: "Site live + CMS + assistant IA",
    period: "Avril à juin 2026",
    role: "Stratégie, design, développement, SEO, déploiement, QA",
    status: "Prod live",
    cardStatus: "Site en ligne, tenu par la gérante",
    evidenceLevel: "private",
    tier: 1,
    image: "/assets/cards/les-petites-griffes-duotone-20261113-art.webp",
    fullColorMedia: true,
    video: "/assets/video/les-petites-griffes.mp4",
    repoStatus: "Privé, code et données client",
    liveLabel: "Site public",
    evidenceNote:
      "Captures anonymisées, démo privée et audit live daté du 2026-08-01. L'audit complet reste une preuve privée montrable en entretien, pas une source publique autonome.",
    metaDescription:
      "Site vitrine live d'un studio de nail art : Next.js, CMS maison, assistant IA cadré et audit live du 2026-08-01 sur 18 pages publiques.",
    cardLine:
      "Un site de nail art que ma sœur met à jour seule, avec un assistant IA pour répondre aux questions courantes.",
    architecture: [
      "Front Next.js (React) rendu et déployé sur Vercel.",
      "Contenus dynamiques (galerie, prestations, tarifs, FAQ) servis depuis Supabase, éditables via un CMS maison protégé.",
      "Authentification du back-office via Clerk.",
      "Assistant IA cadré par une base de connaissance avec garde-fous (prix, disponibilités, adresse).",
      "SEO local : JSON-LD, sitemap et contenus structurants."
    ],
    v2: [
      "Instrumenter les demandes entrantes pour mesurer la conversion.",
      "Itérer l'assistant à partir des vraies questions clientes."
    ],
    notMeasured: [
      "Impact business (CA, demandes générées) : non mesuré à ce stade.",
      "Taux d'usage de l'assistant côté visiteurs : non instrumenté."
    ],
    proofLine:
      "L'audit live du 2026-08-01 couvre 18 pages publiques contrôlées à 390 px et 1440 px, 36 captures pleine page, 30 images uniques chargées sur le live et cinq scores de performance Lighthouse mobile : Accueil 91, Galerie 87, Compose 97, Méthode 97, Le studio 66.",
    summary:
      "Site vitrine d'un studio de nail art : front Next.js, un CMS maison pour que la gérante édite seule sa galerie, ses tarifs et sa FAQ, et un assistant IA cadré sur ses prix et ses disponibilités.",
    stack: ["Next.js", "React", "Supabase", "Clerk", "Vercel", "LLM"],
    recruiterProof: [
      "Livraison d'un site public réel avec domaine et contraintes de production.",
      "Connexion entre SEO local, UX de conversion, CMS et assistant IA.",
      "Gestion d'incidents sur le domaine .fr, les données DB, les prix, la galerie et l'harmonisation du contenu."
    ],
    constraints: [
      "Contraintes de budget d'une TPE et besoin d'autonomie côté cliente.",
      "Données privées à ne pas exposer.",
      "Contenus variables servis par base de données, pas seulement par le code."
    ],
    decisions: [
      {
        decision: "Next.js + Vercel",
        why: "Performance, contrôle du rendu, déploiement rapide.",
        rejected: "WordPress trop lourd pour ce besoin précis."
      },
      {
        decision: "CMS maison",
        why: "La cliente peut modifier galerie, tarifs, FAQ et contenus sans toucher au code.",
        rejected: "CMS externe plus lent à cadrer et plus cher à maintenir."
      },
      {
        decision: "Assistant IA cadré",
        why: "Aider les clientes à formuler leur demande sans promettre une automation magique.",
        rejected: "Chatbot libre, trop risqué pour prix, disponibilités et adresse."
      }
    ],
    delivered: [
      "Site public responsive.",
      "CMS admin protégé.",
      "Galerie, prestations, tarifs, FAQ et parcours Compose ta pose.",
      "Assistant IA avec base de connaissance et garde-fous.",
      "SEO local, JSON-LD, sitemap et contenus structurants."
    ],
    results: [
      "L'audit live du 2026-08-01 couvre 18 pages publiques contrôlées à 390 px et 1440 px, 36 captures pleine page, 30 images uniques chargées sur le live et cinq scores de performance Lighthouse mobile : Accueil 91, Galerie 87, Compose 97, Méthode 97, Le studio 66.",
      "Site et back-office livrés pour permettre à la gérante de mettre ses contenus à jour."
    ],
    limits: [
      "Projet familial non facturé ; aucune vente à un client externe n'est prouvée ; mesures datées du 2026-08-01, non continues."
    ],
    gallery: [
      { src: "/assets/proof/les-petites-griffes/lpg-home.webp", caption: "Home du studio de nail art, front Next.js déployé sur Vercel.", width: 1400, height: 798 },
      { src: "/assets/proof/les-petites-griffes/lpg-compose.webp", caption: "« Compose ta pose » : devis guidé qui cadre la demande de la cliente.", width: 1400, height: 810 },
      { src: "/assets/proof/les-petites-griffes/lpg-assistant.webp", caption: "Assistant IA cadré sur les prix, la durée, la méthode et le style, avec garde-fous et sans promesse magique.", width: 816, height: 1142 },
      { src: "/assets/proof/les-petites-griffes/lpg-assistant-vision.webp", caption: "L'assistant analyse une photo d'ongles envoyée par la cliente.", width: 810, height: 1114 }
    ],
    links: [
      { label: "Version Markdown", href: "/projects/les-petites-griffes.md" },
      {
        label: "Site live",
        href: "https://lespetitesgriffes.fr/",
        external: true
      }
    ]
  },
  {
    slug: "educool-v2",
    stateNote: "La version du 29 décembre 2026 est en ligne, avec un accès réservé à l'enseignante. Une partie des fiches attend encore sa relecture. Je n'avance aucun gain de temps tant que personne ne l'a mesuré.",
    title: "Educool V2 - suivre les acquis de la classe",
    shortTitle: "Educool V2",
    type: "Application pour l'enseignante",
    period: "Depuis 2026, en cours",
    role: "Conception produit, interface, développement full-stack et vérification avec des données fictives",
    roleSummary: "Je transforme les besoins de l'enseignante en écrans pour suivre les élèves, saisir les acquis et préparer les livrets.",
    status: "En ligne avec un accès réservé, dernière version le 29 décembre 2026",
    cardStatus: "Outil enseignant",
    evidenceLevel: "private",
    tier: 1,
    image: "/assets/cards/educool-v2-duotone-20261113-art.webp",
    fullColorMedia: true,
    heroImage: {
      src: "/assets/proof/educool-v2/saisie-20261230.webp",
      caption: "La saisie des ceintures, une couleur par niveau. Capture du 30 décembre 2026, élèves inventés.",
      width: 1258, height: 873
    },
    cardLine: "Suivre les acquis des élèves et préparer leurs livrets dans un même outil.",
    summary: "Un outil pour l'enseignante : retrouver un élève, saisir ses ceintures de compétences et préparer ses livrets, sans multiplier les tableaux.",
    proofLine: "Une application en ligne pour une classe, des captures avec des élèves inventés et un code privé.",
    need: {
      title: "Saisir une fois, retrouver l'information",
      lead: "L'enseignante suit les acquis de chaque élève avec des ceintures de compétences. Le besoin : relier cette saisie aux livrets, sans recopier les mêmes informations partout.",
      items: ["Retrouver rapidement un élève et sa progression.", "Regrouper les matières, les validations et les appréciations.", "Préparer les livrets de progression et d'évaluation."]
    },
    intention: {
      title: "Un outil de travail, pas un jeu",
      lead: "Educool V2 est réservé à l'enseignante. Cool Bank est un projet distinct, centré sur la banque de classe et les parcours des élèves.",
      items: ["Garder les tâches courantes accessibles sur tablette.", "Montrer si les données sont locales ou synchronisées.", "Prévisualiser les imports avant de confirmer les changements."]
    },
    stack: ["Next.js", "React", "TypeScript", "Zustand", "Firebase", "Firestore", "Cloud Functions", "IndexedDB"],
    recruiterProof: ["Partir d'une façon de travailler réelle pour construire les écrans.", "Relier les données de classe aux documents de suivi.", "Prévoir les erreurs de saisie, la sauvegarde et les retours en arrière."],
    constraints: ["Les données scolaires ne doivent pas apparaître dans le portfolio.", "Les livrets existants imposent de conserver leur mise en page.", "L'écran, le PDF et la feuille imprimée doivent être identiques."],
    decisions: [
      { decision: "Replier les formulaires secondaires", why: "Laisser la liste des élèves visible avant d'ajouter une fiche.", rejected: "Un formulaire ouvert en permanence au-dessus de la classe." },
      { decision: "Distinguer sauvegarde locale et synchronisation", why: "Un message doit décrire ce que l'application a réellement enregistré.", rejected: "Afficher un succès avant confirmation de la sauvegarde." },
      { decision: "Demander une confirmation avant un import", why: "L'enseignante doit pouvoir vérifier ce qui va changer.", rejected: "Appliquer silencieusement les données d'un fichier." }
    ],
    delivered: ["Gestion des élèves et des matières, saisie des ceintures, appréciations et livrets.", "Filtres de classe et formulaire d'ajout repliable.", "Outils locaux de sauvegarde et assistant d'import avec prévisualisation et confirmation.", "Livret complet en quatre pages A4, avec le livret scolaire officiel (LSU). L'écran, le PDF et l'impression sont identiques.", "Appréciations refaites : une grille à cocher, plusieurs cases par ligne, puis le texte de l'enseignante.", "Fiches avec corrigés ajoutées fin décembre 2026 : 484 fiches d'éveil, 66 dictées et 66 entraînements."],
    results: ["Une interface de travail qui réunit le suivi des élèves et la préparation des livrets.", "Version mise en ligne le 29 décembre 2026, avec une sauvegarde de la base juste avant."],
    limits: ["Les captures du 30 décembre 2026 viennent d'une copie locale remplie d'élèves inventés, jamais de la vraie classe.", "Une seule classe s'en sert. Les contenus des fiches doivent encore être relus par l'enseignante.", "Aucun gain de temps ni bénéfice pédagogique chiffré n'est revendiqué.", "Le lien avec Cool Bank V5 est prêt en copie locale, mais éteint.", "La version pour les autres classes n'est pas publiée. Elle ne contient aucune donnée de la classe d'origine."],
    repoStatus: "Dépôt privé : application et données scolaires.",
    liveLabel: "Application à accès réservé",
    evidenceNote: "Journal de mise en ligne relu le 30 décembre 2026. Captures du même jour, prises sur une copie locale avec 24 élèves inventés.",
    metaDescription: "Educool V2 : un outil pour suivre les élèves, saisir les compétences et préparer les livrets. Projet de Jonas Suhard, écrans réels avec données fictives.",
    gallery: [
      { src: "/assets/proof/educool-v2/livret-20261230.webp", caption: "Le livret d'un élève inventé. Les tableaux se remplissent à partir de la saisie, sans recopie. Capture du 30 décembre 2026.", width: 1258, height: 873 },
      { src: "/assets/proof/educool-v2/appreciations-20261230.webp", caption: "L'onglet des appréciations : la grille à cocher, puis le texte de l'enseignante. Capture du 30 décembre 2026, élève inventé.", width: 1258, height: 873 },
      { src: "/assets/proof/educool-v2/mobile-20261230.webp", caption: "La liste de la classe sur un téléphone. Capture du 30 décembre 2026, élèves inventés.", width: 390, height: 844 },
      { src: "/assets/proof/educool-v2/autres-classes-decor-20261231.webp", caption: "Un décor de la version pour les autres classes. Image faite avec une IA. Je garde les écrans pour la sortie.", width: 1600, height: 686 }
    ],
    links: [
      { label: "Version Markdown", href: "/projects/educool-v2.md" },
      { label: "Application à accès réservé", href: "https://educool-v2.vercel.app", external: true },
      { label: "Projet distinct : Cool Bank", href: "/projets/educool-la-herse" }
    ]
  },
  {
    slug: "educool-la-herse",
    stateNote: "La V4 (version 0.3.1 du 13 novembre 2026) est installée sur des ordinateurs de l'école. Elle rame encore dehors sur les plus vieux postes. La V5, commencée fin novembre, tourne sur mon Mac avec neuf îles et dix châteaux. Elle n'est pas encore à l'école, et je n'ai pas mesuré sa vitesse sur un poste de la classe. Aucune séance en classe n'a encore été mesurée.",
    roleSummary: "J'ai conçu le jeu, dirigé les agents IA qui l'écrivent, testé chaque version et relié le jeu à l'outil de l'enseignante.",
    title: "Cool Bank - donner vie à une banque de classe",
    shortTitle: "Cool Bank / La Herse",
    type: "Jeu scolaire 3D multijoueur (Godot) + outil enseignant",
    period: "Depuis juin 2026",
    role: "Conception du jeu, direction, pilotage d'agents IA, tests, mises en ligne",
    status: "V4 dans Godot (version 0.3.1 du 13 novembre 2026) installée sur des ordinateurs de l'école ; V5 jouable sur mon Mac, neuf îles finies le 30 décembre 2026",
    evidenceLevel: "private",
    tier: 1,
    image: "/assets/cards/educool-la-herse-duotone-20261113-art.webp",
    heroImage: {
      src: "/assets/proof/educool/v5-mont-saint-michel-20261229.webp",
      caption: "Cool Bank V5, le Mont-Saint-Michel vu depuis Tombelaine. Capture du jeu du 29 décembre 2026.",
      width: 1600,
      height: 900
    },
    fullColorMedia: true,
    cardStatus: "V4 installée à l'école, V5 jouable en local",
    repoStatus: "Dépôts privés, données scolaires exclues des preuves",
    liveLabel: "Jeu réservé à la classe, accès par code",
    evidenceNote:
      "V5 : journal du projet relu le 30 décembre 2026. V4 : sources relues le 14 novembre 2026, avec le banc multijoueur du 5 novembre et la mesure sur un poste d'élève. V1, V2 et V3 restent des archives. Le jeu et son site sont réservés à la classe. Tous les élèves visibles dans les images sont inventés. Aucun résultat pédagogique n'est revendiqué.",
    metaDescription:
      "Cool Bank : un jeu 3D multijoueur fait dans Godot pour une classe de CM1-CM2, avec banque de classe, quêtes, ceintures et outils pour l'enseignante.",
    cardLine:
      "Un jeu 3D de classe fait dans Godot : les élèves gagnent des cools, les placent à la banque et font grandir leur maison, jusqu'à 30 dans la même partie.",
    story: {
      "purposeTitle": "Rendre l'argent et la responsabilité plus concrets.",
      "purposeLead": "La banque existait déjà dans la classe. Le projet lui donne des lieux, des personnages et des conséquences visibles, sans transformer l'outil de l'enseignante en jeu.",
      "purpose": [
        "Les élèves gagnent des cools et des centicools avec des quêtes, les placent à la banque, achètent un terrain et font grandir leur maison : tente, cabane, maison, puis manoir.",
        "Onze ceintures de progression, des habitants qui parlent, un marché, une mine, la pêche et le vol donnent au bourg une vie quotidienne, dans l'esprit de la classe coopérative de Freinet et Oury.",
        "Un serveur de classe réunit jusqu'à 30 élèves dans la même partie. L'enseignante peut geler le monde, rappeler tout le monde ou couper le chat, et l'économie reste reliée à Educool."
      ],
      "roles": [
        {
          "title": "L'élève",
          "text": "Il explore le bourg, parle aux habitants, accomplit des missions, économise et choisit comment utiliser ses centicools."
        },
        {
          "title": "Le banquier",
          "text": "C'est un élève responsabilisé. Il tient un guichet guidé, applique des plafonds et laisse une trace de chaque opération."
        },
        {
          "title": "L'enseignante",
          "text": "Elle suit la classe, garde le contrôle du monde et valide les progressions depuis une interface séparée du jeu."
        }
      ],
      "galleryGroups": [
        {
          kicker: "Version en chantier",
          title: "V5, neuf îles à explorer",
          description: "Captures du jeu du 29 décembre 2026, sur mon Mac. Les personnages sont inventés. La V5 n'est pas encore installée à l'école.",
          featuredFirst: true,
          images: [
            { src: "/assets/proof/educool/v5-saint-pierre-20261229.webp", caption: "V5 : le port de Saint-Pierre-et-Miquelon, ses maisons de couleur et son phare rouge.", width: 1600, height: 900 },
            { src: "/assets/proof/educool/v5-ouessant-20261229.webp", caption: "V5 : Ouessant et son phare rayé.", width: 1600, height: 900 },
            { src: "/assets/proof/educool/v5-noirmoutier-20261229.webp", caption: "V5 : le bourg de Noirmoutier, avec le four à pain, le puits et les marais au fond.", width: 1600, height: 900 }
          ]
        },
        {
          kicker: "Version installée",
          title: "V4, le jeu de la classe dans Godot",
          description: "Captures natives du 5 novembre 2026 sur des profils de démonstration : la banque, le profil allégé pour les vieux iPad et le site privé de la classe. Elles montrent le jeu en cours, pas une version finale ni un usage en classe.",
          featuredFirst: true,
          images: [
            { src: "/assets/proof/educool/v4-banque-20261105.webp", caption: "V4 : le compte de l'élève à la banque, ses cools et le bureau de change. Habitante et soldes fictifs, capture native du 5 novembre 2026.", width: 1440, height: 1003 },
            { src: "/assets/proof/educool/v4-ipad-profil-20261105.webp", caption: "V4 : même point de vue en profil PC (à gauche) et en profil « vieil iPad » (à droite). Le profil retire environ 70 % des appels de dessin ; les budgets de l'iPad Air 2 ne sont pas encore atteints.", width: 968, height: 588 },
            { src: "/assets/proof/educool/v4-site-classe-20261105.webp", caption: "Le site privé du jeu, fermé par un code de classe. Page d'accueil capturée en local le 5 novembre 2026 ; le téléchargement n'est pas encore ouvert.", width: 1440, height: 900 }
          ]
        },
        {
          "kicker": "Reconstruction V3",
          "title": "V3, la reconstruction locale",
          "description": "Nouvelles vues du build local du 7 septembre 2026, capturées le 8 septembre en mode de prévisualisation de carte. Le code source a encore évolué depuis ce build. Aucun usage en classe ni test humain n'est déduit de ces images.",
          "featuredFirst": true,
          "images": [
            {
              "src": "/assets/proof/educool/v3-map-city-20260908.webp",
              "caption": "V3 : vue du bourg dans le mode de prévisualisation de la carte. Build local du 7 septembre, capture du 8 septembre ; ce n'est pas une session élève.",
              "width": 1440,
              "height": 900
            },
            {
              "src": "/assets/proof/educool/v3-map-castle-20260908.webp",
              "caption": "V3 : vue du château dans le même build local, avec la caméra de contrôle de la carte.",
              "width": 1440,
              "height": 900
            },
            {
              "src": "/assets/proof/educool/v3-map-island-20260908.webp",
              "caption": "V3 : vue d'ensemble du terrain pour situer les zones. Prévisualisation technique, pas validation humaine du jeu.",
              "width": 1440,
              "height": 900
            }
          ]
        },
        {
          "kicker": "Version jouable",
          "title": "V2, la boucle 3D déjà jouable",
          "description": "Vues différentes issues des preuves locales d'août 2026 : bourg 3D, organisation du monde et intérieur de maison. Ce sont des archives de la V2, pas une nouvelle recette complète.",
          "images": [
            {
              "src": "/assets/proof/educool/v2-village-20260817.webp",
              "caption": "V2 : la place du village et les chemins, capture de contrôle locale du 17 août 2026.",
              "width": 1440,
              "height": 900
            },
            {
              "src": "/assets/proof/educool/v2-world-20260817.webp",
              "caption": "V2 : vue d'ensemble du monde 3D et du HUD, archive locale du 17 août 2026.",
              "width": 1440,
              "height": 900
            },
            {
              "src": "/assets/proof/educool/v2-house-20260822.webp",
              "caption": "V2 : intérieur de maison en 3D dans le scénario de test du 22 août 2026. Aucune donnée d'élève réelle.",
              "width": 910,
              "height": 522
            }
          ]
        }
      ]
    },
    architecture: [
      "V4 : client Godot 4.6 et serveur de classe Godot. Le serveur fait autorité sur l'économie, les achats de terrain, les dons et les positions ; jusqu'à 30 élèves par partie.",
      "V4 : les événements critiques (ordres de l'enseignante, récompenses) sont numérotés et accusés ; un message perdu, doublé ou arrivé dans le désordre ne crée ni ne perd de cool.",
      "V4 : un lanceur installe et met à jour le jeu (barre de progression, reprise, vérification sha256, bouton « Réparer le jeu ») sans toucher aux sauvegardes.",
      "V4 : un profil allégé « vieil iPad » s'active seul sur tablette (échelle 3D, ombres, eau, distance de vue, herbe, films des ceintures).",
      "V2 sépare le jeu web multijoueur, le runtime 3D et l'interface scolaire Educool, tout en partageant les contrats Firebase.",
      "V3 sépare quatre autorités : Game, Control, Product/UI Kit et Educool, réunies par une pile locale reproductible.",
      "Économie centicool, mouvements, collisions, rôles, soldes et récompenses restent autoritaires côté serveur.",
      "Authentification et données scolaires utilisent Firebase / Firestore / Cloud Functions sur un projet fictif local.",
      "V4 migre le monde dans Godot : chantier natif séparé, sans remplacer les sources V2 ou V3.",
      "Les preuves et limites restent attribuées à leur version, sans transférer une validation de V2 à V3 ou V4."
    ],
    versions: [
      {
        label: "V2",
        name: "Boucle 3D locale déjà jouable",
        publicStatus: "Jouable localement sur un appareil",
        status: "Jouable localement · LOCAL_SINGLE_DEVICE_READY : GO · V2_PRODUCT_COMPLETE et ONLINE_READY : NO-GO",
        summary:
          "La V2 relie déjà un monde 3D à architecture multijoueur, les trois rôles et Educool. La boucle a été validée localement sur un appareil avec des profils de démonstration.",
        evidence: [
          "État daté du 22/08/2026 avec parcours élève, professeure et banquier rejoués localement.",
          "HUD, clavier, première mission, guichet et pont Educool contrôlés sur des profils fictifs.",
          "Le monde 3D vient déjà du fork World of ClaudeCraft ; la V3 n'est pas le passage de la 2D à la 3D."
        ],
        limits: [
          "Deux PC et une tablette physique, coupure Wi-Fi et audio multi-appareils restent à rejouer ensemble.",
          "Le pré-RC reste bloqué par 3 échecs i18n, 20 assets provisoires et une gate online à 87/89."
        ]
      },
      {
        label: "V3",
        name: "Reconstruction séparée plus large",
        publicStatus: "Archive, remplacée par la V4",
        status:
          "Chantier de septembre non validé intégralement ; READY_FOR_HUMAN_RECIPE reste un objectif, pas un statut actuel",
        summary:
          "La V3 est une reconstruction séparée, avec une carte et un périmètre plus larges. Le travail portait sur le monde, les déplacements et les interfaces. En octobre 2026, j'ai quitté le navigateur pour Godot. La V3 n'a jamais eu de validation complète.",
        evidence: [
          "Sources relues le 23 septembre : le travail de septembre porte notamment sur la carte Blender, le terrain et les commandes à l'écran. La fluidité reste insuffisante dans le contrôle documenté ; aucun verdict global actuel n'est acquis.",
          "Recette visuelle du 26/08/2026 : trois rôles entrés dans le monde, mouvements réels et 396 placements chargés.",
          "Dialogues, guichet banquier et télécommande professeure rejoués localement sans requête externe.",
          "Les compteurs de tests exacts et les anciennes candidates restent hors de l'accroche tant que la gate complète actuelle n'est pas rejouée."
        ],
        limits: [
          "Validation de la direction artistique, test sur appareil enfant modeste et observation de la compréhension par un enfant encore requis.",
          "Aucun déploiement, aucune donnée réelle d'enfant et aucun verdict d'usage terrain ne sont revendiqués."
        ]
      },
      {
        label: "V4",
        name: "Le jeu de la classe dans Godot",
        publicStatus: "Installée sur des ordinateurs de l'école, non finalisée",
        status: "Version installée à l'école ; aucun verdict global de jeu terminé ni pilote en classe",
        summary: "La V4 est le jeu refait dans Godot 4.6.2 : quêtes, banque, terrains, maisons, ceintures, habitants, marché, mine, pêche et vol. Un serveur de classe réunit jusqu'à 30 élèves, avec les commandes de l'enseignante et le lien avec Educool. Le jeu est construit à la main avec plusieurs agents Claude coordonnés, un ticket et une preuve par correctif.",
        evidence: [
          "Banc multijoueur du 5 novembre 2026 : 18 scénarios sur 21 passent (30 élèves connectés en 15,1 s, coupure réseau de 10 s, 10 % de pertes, doublons, triche, ordres de l'enseignante reçus en moins de 400 ms par 23 élèves).",
          "Profil « vieil iPad » mesuré sur Mac aux 6 points les plus chargés : environ 70 % d'appels de dessin et 55 % de triangles en moins.",
          "Lanceur avec mises à jour et réparation : 15 contrôles sur 15 passent sur Mac."
        ],
        limits: [
          "Trois scénarios échouent encore : les habitants et l'heure du jeu ne sont pas identiques d'un PC à l'autre (correctif en cours). Le test d'endurance de 2 heures est prévu, pas encore joué.",
          "Le profil iPad reste 2,7 à 2,9 fois au-dessus du budget d'appels de dessin et ne réduit pas encore la mémoire ; aucun essai sur un vrai iPad.",
          "Sur un poste d'élève, la version 0.3.2 pas encore publiée reste lente dehors (11 à 13 images par seconde, un poste et un lancement, le 14 novembre 2026) et le premier chargement après une mise à jour prend 9 minutes."
        ]
      },
      {
        label: "V5",
        name: "Neuf îles et dix châteaux",
        publicStatus: "Jouable sur mon Mac, pas encore à l'école",
        status: "Version du 30 décembre 2026 sur Mac ; aucun paquet Windows livré à l'école",
        summary: "La V5 garde les règles de la V4 et refait le monde. Autour du bourg, neuf îles reprennent de vraies îles : le Mont-Saint-Michel, Noirmoutier, Ouessant, Yeu, la Corse, La Réunion, Moorea, Saint-Honorat et Saint-Pierre-et-Miquelon. Dix châteaux, un par matière, posent des questions adaptées à la ceinture de l'élève.",
        evidence: [
          "Neuf îles contrôlées dans le vrai jeu, sans erreur de script, le 30 décembre 2026.",
          "1 940 questions en géographie, histoire, sciences et éducation civique, en plus des maths et du français.",
          "Contrôles automatiques du 23 décembre 2026 : 91 réussis sur 92, un sauté, aucun échec."
        ],
        limits: [
          "Sur mon Mac, le bourg tourne entre 18 et 25 images par seconde. C'est encore trop peu.",
          "La vitesse sur un ordinateur de l'école n'est pas mesurée.",
          "Le lien avec Educool est prêt en copie locale, mais éteint."
        ]
      }
    ],
    notMeasured: [
      "Compréhension, plaisir et autonomie des enfants : recette terrain non publiée.",
      "Gain de temps pour l'enseignante : non chiffré publiquement."
    ],
    proofLine:
      "La V4 réunit une classe entière dans un jeu Godot, avec un multijoueur testé au banc comme dans un studio (mauvais réseau, charge, triche). La V5 refait le monde avec neuf îles et tourne sur mon Mac. V2 et V3 restent des archives. Aucune efficacité pédagogique ni utilisation en classe n'est revendiquée.",
    summary:
      "Une banque de classe transformée en jeu 3D multijoueur : les élèves gagnent des cools, les placent à la banque et font grandir leur maison, pendant que l'enseignante garde la main sur la partie.",
    stack: ["Godot 4.6", "GDScript", "Blender", "Python", "Educool", "Firebase", "Vercel", "TypeScript", "Three.js", "Next.js", "Playwright"],
    recruiterProof: [
      "Partir d'un besoin réel de classe, construire une expérience testable, puis séparer clairement ce qui fonctionne de ce qui reste à valider.",
      "Coordonner plusieurs agents Claude sur un même jeu : une session cheffe, un seul écrivain par fichier, un ticket et une preuve courte par correctif.",
      "Tester un multijoueur à la manière des studios : mauvais réseau, arrivée en rafale, triche, puis corriger à la cause.",
      "Dire clairement ce qui fonctionne et ce qui reste bloqué avant un pilote."
    ],
    constraints: [
      "Aucune donnée réelle de mineur dans les preuves, captures ou environnements de démonstration.",
      "Trois rôles distincts : élève, professeure et banquier, sans classement financier humiliant.",
      "Usage clavier, tactile et tablette, y compris sur matériel modeste (PC de classe, vieux iPad).",
      "V2, V3 et V4 physiquement et techniquement séparées : aucune preuve recyclée d'une version à l'autre."
    ],
    decisions: [
      {
        decision: "Refaire le jeu dans Godot plutôt que dans le navigateur",
        why: "Un client natif tient mieux un monde 3D chargé sur les PC de la classe et permet un profil dédié aux vieilles tablettes.",
        rejected: "Continuer à alourdir la version web V3."
      },
      {
        decision: "Mesurer le multijoueur avec un banc de scénarios avant de corriger",
        why: "Le banc rejoue 21 situations de classe (30 élèves, coupure, pertes, triche) et montre ce qui casse vraiment.",
        rejected: "Corriger à l'intuition après un essai à deux postes."
      },
      {
        decision: "Conserver les preuves de chaque version séparément",
        why: "V2 est une base locale jouable ; V3 reconstruit le jeu web et V4 le migre dans Godot. Chaque chantier a ses propres limites.",
        rejected: "Présenter V3 comme une simple mise à jour visuelle de V2."
      },
      {
        decision: "Autorité serveur pour l'économie et les actions sensibles",
        why: "Les soldes, récompenses, mouvements et rôles ne doivent pas dépendre d'un client modifiable.",
        rejected: "Faire confiance au navigateur pour valider les transactions."
      },
      {
        decision: "Fixtures exclusivement fictives dans les preuves",
        why: "Le contexte scolaire implique des mineurs et interdit toute démonstration publique sur données réelles.",
        rejected: "Publier des captures de classe pour rendre la preuve plus spectaculaire."
      }
    ],
    delivered: [
      "V5 : neuf îles, dix châteaux, 1 940 questions hors maths et français, 45 gestes de sorts et un suivi de classe sans prénom.",
      "V4 : jeu Godot avec quêtes, banque, terrains, maisons, 11 ceintures, habitants, marché, mine, pêche et vol ; serveur de classe jusqu'à 30 élèves ; commandes de l'enseignante ; lien avec Educool.",
      "V4 : banc multijoueur de 21 scénarios, profil « vieil iPad », lanceur avec mises à jour et réparation, site privé de la classe.",
      "V2 : prototype local à architecture multijoueur, validé sur un appareil avec trois rôles, quêtes, maisons, mini-jeux et pont Educool/Firebase.",
      "V3 : monde 3D, économie fictive, marchands et maisons présents dans les versions précédentes ; chantier arrêté avant validation complète.",
      "Interface Educool : authentification, rôles, règles Firestore, Cloud Functions et suivi scolaire.",
      "Harnais de tests, preuves responsive, manifestes de candidate et scripts de démarrage/arrêt locaux."
    ],
    results: [
      "V4 : 30 élèves simulés entrent dans la même partie en 15,1 s ; aucun cool perdu ni doublé sous 5 % de pertes de messages.",
      "V4 : les ordres de l'enseignante (geler, rappeler, couper le vol ou le chat) arrivent chez 23 élèves en moins de 400 ms sur un réseau d'école simulé.",
      "La boucle V2 se joue localement sur un appareil avec les trois rôles et des données fictives.",
      "Les parcours visuels V3 élève, banquier et professeure ont été rejoués localement le 26/08/2026.",
      "Chaque version garde ses preuves séparées ; aucune utilisation réelle en classe n'est inventée."
    ],
    limits: [
      "Preuve privée : code, captures complètes et données de contexte se montrent uniquement sur fixtures anonymisées.",
      "V2 n'est pas prête pour Internet ; V3 n'a jamais été validée auprès d'enfants ; aucune mesure d'usage en classe n'est publiée pour la V4.",
      "Les mesures V4 viennent de bancs techniques avec des élèves simulés, pas d'une séance réelle en classe.",
      "Les volumes de tests prouvent le comportement technique, pas l'utilité pédagogique ni l'adoption."
    ],
    links: [
      { label: "Télécharger le jeu (code de la classe)", href: "https://cool-bank-v4.vercel.app", external: true },
      { label: "Installer au collège (un clic, réseau du 49)", href: "https://jonassuhard.com/cool-bank/CoolBank_college.cmd", external: true, besidePrimary: true },
      { label: "Version Markdown", href: "/projects/educool-la-herse.md" }
    ]
  },
  {
    slug: "capselys",
    stateNote: "La refonte est restée sur la copie de travail. Elle n'a pas été mise en production, et le lien plus bas mène au site actuel de Capsélys, que je n'ai pas modifié.",
    roleSummary: "J'ai revu le parcours d'adhésion, les contenus et le prototype d'assistant, puis présenté les choix à la cliente.",
    title: "Capsélys - refonte conversion et expérimentation IA",
    shortTitle: "Capsélys",
    type: "Conversion + expérimentation IA",
    period: "Juin et juillet 2026",
    role: "Stratégie, audit, UX, contenus, expérimentation IA, présentation client",
    status: "Staging / workshop MBA",
    evidenceLevel: "private",
    tier: 1,
    image: "/assets/cards/capselys-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Privé, projet client",
    liveLabel: "Production actuelle, hors staging",
    evidenceNote:
      "Trois vues d'archive du staging : navigation, formulaire et en-tête. La date de capture d'origine n'est pas certifiée. Au 9 septembre 2026, les sources locales consultées n'apportent pas de nouvelle validation du staging ou de livraison ; ces images ne montrent pas l'état public actuel.",
    metaDescription:
      "Refonte de conversion (WordPress / Divi) sur staging sécurisé : nouveau parcours d'adhésion, audits Playwright multi-viewports, prototype d'assistant IA.",
    cardLine:
      "Simplifier le parcours d'adhésion d'un site WordPress et tester un assistant qui oriente vers le bon service.",
    cardStatus: "Version de test, atelier MBA",
    architecture: [
      "WordPress + Divi imposés ; refonte sur un environnement de staging sécurisé.",
      "Audits de rendu multi-viewports via Playwright (le DOM Divi ne suffit pas à prouver le visuel).",
      "Déploiement séquentiel sur staging pour ne pas casser la prod client.",
      "Prototype d'assistant IA qualifiant orientant vers le bon service.",
      "Frontière nette entre le contenu éditable dans Divi (textes, images, modules) et les composants système gardés en code (assistant IA, popup d'adhésion, SEO, sécurité, formulaires)."
    ],
    v2: [
      "Passage en production après validation client.",
      "Mesure des retombées conversion une fois en ligne."
    ],
    notMeasured: [
      "Retombées business (conversion, adhésions) non mesurées, c'est un staging, pas une prod utilisée.",
      "Les gains attendus restent des hypothèses à valider après déploiement."
    ],
    proofLine:
      "Refonte orientée conversion, staging WordPress sécurisé, présentation orale client et audits multi-viewports.",
    summary:
      "J'ai revu sur un staging le parcours d'adhésion d'un site WordPress. J'ai aussi testé le rendu sur plusieurs écrans et construit un assistant qui oriente vers le bon service.",
    stack: ["WordPress", "Divi", "Playwright", "PHP", "PDF", "LLM workflows"],
    recruiterProof: [
      "Cadrage client et conversion, pas seulement exécution front.",
      "Capacité à travailler avec une stack existante imposée.",
      "Sait arbitrer entre un builder et du code selon qui maintiendra le site, pas par dogme.",
      "Présentation honnête du staging, des mesures lab, des limites et du plan d'action."
    ],
    constraints: [
      "Staging, pas prod finale.",
      "Client présent à l'oral MBA.",
      "WordPress et Divi imposés, avec un risque de régression visuelle."
    ],
    decisions: [
      {
        decision: "Déploiement séquentiel sur staging",
        why: "Valider sans casser la prod client.",
        rejected: "Push prod direct."
      },
      {
        decision: "Audits Playwright multi-viewport",
        why: "Le DOM Divi ne suffit pas à prouver le rendu.",
        rejected: "Validation visuelle ponctuelle."
      },
      {
        decision: "Assistant IA qualifiant",
        why: "Orienter vers le bon service et contact humain.",
        rejected: "Chatbot gadget sans cadre métier."
      },
      {
        decision: "Contenu éditable dans Divi, système en code",
        why: "La gérante modifie ses textes et ses images sans risquer de casser la sécurité, le SEO, les formulaires ou l'assistant IA.",
        rejected: "Promettre du 100 % Divi, fragile et faux."
      },
      {
        decision: "Rester sur Divi 4 pour la partie éditable",
        why: "J'ai testé Divi 5, l'édition visuelle et les interactions cassaient une fois le contenu en place.",
        rejected: "Migrer le site sur Divi 5."
      }
    ],
    delivered: [
      "Staging visuel retravaillé.",
      "Pages service et adhésion mieux structurées.",
      "Présentation orale client (14 slides).",
      "Audits visuels et rapports.",
      "Prototype d'assistant / tunnel."
    ],
    results: [
      "Support oral MBA prêt avec garde-fous client.",
      "Refonte staging auditée sur plusieurs tailles.",
      "Frontière éditable/code documentée pour la cliente. Sur ce type de site, un CMS léger sur mesure évite souvent les limites d'un builder lourd.",
      "Mesures business réelles à qualifier après déploiement."
    ],
    limits: [
      "Environnement de staging, non déployé en production : les effets conversion restent à mesurer une fois en ligne.",
      "Retombées business non disponibles à court terme.",
      "Certaines décisions dépendent de la validation du client."
    ],
    gallery: [
      {
        "src": "/assets/proof/capselys/navigation-archive-20260908.webp",
        "caption": "Archive du staging : accès aux services depuis la navigation. Ce visuel ne représente pas le site public actuel.",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/assets/proof/capselys/adhesion-archive-20260908.webp",
        "caption": "Archive du staging : formulaire d'adhésion ouvert, sans donnée renseignée.",
        "width": 1440,
        "height": 900
      },
      {
        "src": "/assets/proof/capselys/header-archive-20260908.webp",
        "caption": "Archive du staging : l'en-tête reste accessible pendant le défilement.",
        "width": 1440,
        "height": 900
      }
    ],
    links: [
      { label: "Version Markdown", href: "/projects/capselys.md" },
      {
        label: "Production actuelle, hors staging",
        href: "https://www.capselys.fr/",
        external: true
      }
    ]
  },
  {
    slug: "iscom",
    stateNote: "L'alternance est terminée depuis fin août 2026. Les articles sont en ligne sur iscom.fr. Le trafic se mesure chez l'employeur et je n'ai pas le droit de le publier, mais je peux montrer le reste en entretien.",
    roleSummary: "J'ai préparé les contenus SEO, leur publication dans Drupal et l'automatisation d'une partie des vérifications.",
    cardLine: "Préparer et publier des contenus SEO dans Drupal, avec des vérifications automatisées et la validation de l'équipe.",
    title: "ISCOM - SEO, Drupal et production éditoriale",
    shortTitle: "ISCOM",
    type: "SEO + Drupal + production éditoriale",
    period: "Alternance, jusqu'en août 2026",
    role: "SEO, fact-check, contenu, audits, CMS, process qualité",
    status: "Alternance terminée fin août 2026",
    cardStatus: "Alternance terminée",
    evidenceLevel: "public",
    tier: 1,
    image: "/assets/cards/iscom-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "CMS de l'employeur, non publiable",
    liveLabel: "Actu publiée (lien)",
    evidenceNote:
      "Captures fraîches d'un article public. Elles prouvent sa publication et sa mise en page, pas l'exactitude de chacune de ses affirmations ni un gain de trafic.",
    metaDescription:
      "Production SEO dans Drupal : rédaction, recherche de sources, audits Semrush et validation éditoriale avant publication.",
    architecture: [
      "Production éditoriale SEO saisie dans Drupal (CMS sensible).",
      "Audits de cannibalisation et inter-marques via Semrush.",
      "Automatisations Playwright pour la saisie et les contrôles.",
      "Checklist de pré-publication et vérification de chaque information avant mise en ligne."
    ],
    v2: [
      "Étendre les garde-fous qualité à d'autres types de contenus."
    ],
    notMeasured: [
      "Impact trafic SEO des contenus : suivi côté employeur, non publiable ici."
    ],
    proofLine:
      "Des contenus publiés dans Drupal et un travail d'audit SEO mené dans le processus éditorial de l'employeur.",
    summary:
      "Pendant mon alternance, j'ai préparé des contenus SEO, je les ai montés dans Drupal et j'ai utilisé Semrush pour repérer les pages qui se faisaient concurrence. Je vérifiais chaque information à sa source, et l'équipe éditoriale validait avant publication.",
    stack: ["Drupal", "Playwright", "Semrush", "SEO", "LLM-assisted QA"],
    recruiterProof: [
      "Livrer dans le process de publication d'un employeur sans court-circuiter la validation éditoriale.",
      "Capacité à transformer un audit SEO en décisions nommées.",
      "Discipline sur les actions sensibles, avec validation avant publication."
    ],
    constraints: [
      "Publication CMS sensible.",
      "Faits, chiffres et sources à vérifier.",
      "Validation éditoriale interne avant publication."
    ],
    decisions: [
      {
        decision: "Checklist avant publication",
        why: "Éviter erreurs live et publication irréversible.",
        rejected: "Automatiser le bouton enregistrer."
      },
      {
        decision: "Vérifier chaque information",
        why: "Les contenus IA inventent vite des chiffres plausibles.",
        rejected: "Rédaction IA brute."
      }
    ],
    delivered: [
      "Actus SEO montées dans Drupal.",
      "Audits cannibalisation et inter-marques.",
      "Payloads éditoriaux prêts à coller.",
      "Images et champs médias contrôlés.",
      "Lessons qualité et garde-fous."
    ],
    results: [
      "Périmètre de la refonte : 359 pages du site Drupal iscom.fr (preuve privée, montrable en entretien).",
      "Actu IA agentique publiée sur iscom.fr.",
      "Audit cannibalisation livré en PDF.",
      "Process de pré-publication durci après erreurs."
    ],
    limits: [
      "Impact trafic mesuré côté employeur, non publiable ici.",
      "Chaque publication passe par une validation humaine ; l'automatisation couvre la saisie et les contrôles.",
      "Certaines preuves sont montrables en entretien, pas en ligne."
    ],
    gallery: [
      {
        "src": "/assets/proof/iscom/public-0-20260908.webp",
        "caption": "Article public : titre et mise en page vérifiés le 8 septembre 2026.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/iscom/public-750-20260908.webp",
        "caption": "Corps de l'article dans Drupal : introduction et hiérarchie des sections.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/iscom/public-1500-20260908.webp",
        "caption": "Suite de l'article public : développement et sous-titre. Le trafic et la performance SEO ne sont pas déduits de cette capture.",
        "width": 1440,
        "height": 960
      }
    ],
    links: [
      {
        label: "Article public",
        href: "https://www.iscom.fr/actualites/lia-change-de-role-les-communicants-aussi",
        external: true
      },
      { label: "Version Markdown", href: "/projects/iscom.md" }
    ]
  },
  {
    slug: "preuvia",
    stateNote: "Offre arrêtée à l'automne 2026, sans client. Le site reste en ligne comme archive. Les notes d'un audit valaient pour le jour du test, puisque les réponses des assistants changent d'une semaine à l'autre.",
    heroImage: { src: "/assets/proof/preuvia/live-20260923.webp", caption: "Accueil public contrôlé le 23 septembre 2026. L'exemple de benchmark est fictif, pas un résultat client.", width: 1397, height: 848 },
    roleSummary: "J'ai conçu l'offre, la méthode d'audit, le site et un exemple de livrable.",
    title: "Preuvia - audit de visibilité dans les réponses des IA",
    shortTitle: "Preuvia",
    type: "Produit, audit GEO (visibilité IA)",
    period: "De juin à l'automne 2026",
    role: "Conception produit, méthode d'audit, site, prototypage du livrable",
    status: "Offre arrêtée à l'automne 2026, site gardé en archive",
    cardStatus: "Offre arrêtée, site en archive",
    evidenceLevel: "public",
    tier: 1,
    image: "/assets/cards/preuvia-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Privé",
    liveLabel: "Site en archive (preuvia.vercel.app)",
    evidenceNote:
      "Le site et le détail de l'offre sont encore en ligne. L'offre est arrêtée depuis l'automne 2026 et n'a pas eu de client.",
    metaDescription:
      "Preuvia, une offre d'audit arrêtée en 2026 : vérifier si une marque apparaît dans les réponses des assistants IA, et qui ressort à sa place.",
    architecture: [
      "Site et tunnel de prise de contact en Next.js, déployés et suivis en production.",
      "Protocole d'audit reproductible : un jeu de requêtes testé sur quatre IA principales (ChatGPT, Claude, Perplexity et Gemini), avec Mistral selon le contexte.",
      "Grille de lecture publique : présence, exactitude, fraîcheur et citabilité, notées de 0 à 3 par assistant.",
      "Comparaison des sources citées (concurrents, comparatifs, forums) pour situer la marque.",
      "Livrable PDF structuré : score de visibilité, écarts, contenus et balisage à publier, puis éléments à re-tester au prochain audit."
    ],
    v2: [
      "Aucune suite prévue. La méthode sert encore pour ce portfolio."
    ],
    notMeasured: [
      "Effet d'un audit sur les citations d'une marque : jamais mesuré, l'offre n'a pas eu de client."
    ],
    proofLine:
      "Un audit sur quatre IA principales, avec Mistral selon le contexte, qui montre si elles citent une marque, qui apparaît à sa place et quoi publier avant le prochain contrôle.",
    summary:
      "Une offre d'audit que j'ai conçue puis arrêtée. Elle vérifiait si une marque apparaît dans les réponses des assistants IA, qui ressort à sa place et quoi publier pour y remédier.",
    stack: ["Next.js", "GEO / AEO", "LLM multi-modèles", "Schema JSON-LD", "PDF"],
    recruiterProof: [
      "Produit pensé de bout en bout : positionnement, offre, site, livraison.",
      "Méthode d'audit rejouable de la visibilité d'une marque dans les réponses des assistants IA.",
      "Protocole, grille de lecture et livrable conçus pour être rejoués et comparés dans le temps."
    ],
    constraints: [
      "Sujet mouvant : les réponses des IA varient selon le modèle, le prompt et le moment.",
      "Promesse honnête imposée : ne jamais garantir l'apparition dans les IA.",
      "Méthode et template d'audit = actif commercial, non publiés."
    ],
    decisions: [
      {
        decision: "Score public sur 4 dimensions",
        why: "Rendre l'audit vérifiable : présence, exactitude, fraîcheur et citabilité peuvent être re-testées au lieu de rester dans un score opaque.",
        rejected: "Score propriétaire impossible à expliquer."
      },
      {
        decision: "Offre productisée plutôt que SaaS",
        why: "Livrer une valeur claire et facturable tout de suite, sans construire une plateforme avant d'avoir des clients.",
        rejected: "Développer un outil de monitoring self-service d'emblée."
      },
      {
        decision: "Promesse explicitement non garantie",
        why: "Question de crédibilité, personne ne contrôle ce que les modèles citent.",
        rejected: "Vendre une garantie d'apparition invérifiable."
      },
      {
        decision: "Sortie = contenus prêts à publier",
        why: "Donner l'action, pas seulement le constat.",
        rejected: "Se limiter à un score de visibilité."
      }
    ],
    delivered: [
      "Site en ligne avec formulaire de prise de contact.",
      "Protocole d'audit multi-modèles reproductible.",
      "Questions test séparant requêtes génériques et requêtes marque.",
      "Livrable PDF avec le score, les sources citées, les écarts et un plan d'action à vérifier lors du prochain audit.",
      "Prototype de mini-audit et modèle de livrable."
    ],
    results: [
      "Offre, site et principes de la méthode présentés publiquement.",
      "Grille de lecture et structure de livrable documentées.",
      "Ce portfolio est lui-même optimisé selon cette méthode (llms.txt, profile.json, données structurées)."
    ],
    limits: [
      "Ne garantit pas l'apparition dans les réponses IA.",
      "Ne force pas les modèles à citer une marque.",
      "Les scores sont datés : ils dépendent du modèle, du prompt et du moment du test.",
      "Ne remplace pas le SEO classique ; il ajoute une couche de visibilité dans les moteurs de réponse."
    ],
    gallery: [
      {
        "src": "/assets/proof/preuvia/public-0-20260908.webp",
        "caption": "Accueil public : la promesse et un exemple de comparaison entre réponses d'IA.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/preuvia/public-750-20260908.webp",
        "caption": "Le site explique ce que l'audit observe et les étapes de la prestation.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/preuvia/public-1500-20260908.webp",
        "caption": "Exemple de matrice de citations sur la page publique. C'est une démonstration du livrable, pas un résultat client.",
        "width": 1440,
        "height": 960
      }
    ],
    links: [
      { label: "Site en archive", href: "https://preuvia.vercel.app", external: true },
      { label: "Version Markdown", href: "/projects/preuvia.md" }
    ]
  },
  {
    slug: "cortex-bridge",
    stateNote: "Le code est public sous licence MIT. La version v0.6.5-preview.1 n'est pas finie. Elle tourne sur Mac avec Chrome, l'extension s'installe à la main, et une mise à jour de l'interface de ChatGPT peut la casser du jour au lendemain.",
    roleSummary: "J'ai conçu le fonctionnement et développé l'extension Chrome, la console et l'exécuteur local.",
    title: "Cortex Bridge - ChatGPT comme cerveau d'un agent de code local",
    shortTitle: "Cortex Bridge",
    type: "Agent de code local open source piloté par ChatGPT",
    period: "Juillet à septembre 2026, v0.6.5-preview.1",
    role: "Conception produit, architecture, extension MV3, backend FastAPI, sécurité, QA",
    status: "Preview technique open source, v0.6.5-preview.1 non finalisée",
    cardStatus: "Preview v0.6.5, non finalisée",
    cardLine:
      "Utiliser ChatGPT comme cerveau d'un agent de code. Vous validez les actions, Cortex les exécute sur votre ordinateur.",
    evidenceLevel: "public",
    tier: 1,
    image: "/assets/cards/cortex-bridge-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Repo public sous MIT : github.com/Jonassuhard/cortex-bridge",
    liveLabel: "Repo GitHub (lien)",
    evidenceNote:
      "Revue du dépôt public le 23 septembre 2026 : v0.6.5-preview.1 est une preview non finalisée, pas une release stable. Le document de publication laisse plusieurs validations ouvertes. La preuve historique v0.6.1 rapporte 724 tests backend, 207 frontend, 138 extension, 26 E2E et 4 accessibilité sans échec ; ces résultats ne valident pas la nouvelle version.",
    metaDescription:
      "Cortex Bridge utilise ChatGPT comme cerveau d'un agent de code local open source : vous validez, puis il exécute dans le dossier choisi.",
    architecture: [
      "Extension Chrome MV3 : service worker, scripts de contenu, commandes DOM structurées en liste blanche.",
      "Console FastAPI en loopback (port 8420) : appairage WebSocket à token unique, chat, pièces jointes, captures d'onglet, missions.",
      "Interface React et Next.js statique en français : appairage, états d'envoi explicites, navigation sur 50 conversations.",
      "Orchestration SQLite + exécuteur déterministe confiné au workspace ; Ollama optionnel pour les modèles locaux.",
      "Boucle contrôlée : ChatGPT planifie, Cortex extrait la décision, l'exécuteur local agit après validation, puis le rapport revient dans la conversation."
    ],
    v2: [
      "Sonde DOM quotidienne pour détecter une mise à jour de ChatGPT cassant le bridge avant usage.",
      "Transport officiellement supporté par le fournisseur si une option locale compatible devient disponible.",
      "Distribution de l'extension au-delà de l'installation locale manuelle."
    ],
    notMeasured: [
      "Stabilité de la boucle sur plusieurs semaines d'usage réel : pas encore de métrique publiable.",
      "Compatibilité continue avec l'interface ChatGPT : les preuves restent datées et une modification du DOM peut casser le transport."
    ],
    proofLine:
      "ChatGPT réfléchit et prépare le travail. Vous validez. Cortex exécute dans le dossier choisi et garde une trace de chaque étape.",
    summary:
      "Cortex Bridge transforme ChatGPT en cerveau d'un agent de code local open source. ChatGPT analyse et planifie ; vous validez ; Cortex exécute dans le dossier choisi et garde une trace. Le projet vise l'usage d'un agent de code sans ajouter un second abonnement dédié. La preview v0.6.5 ajoute le suivi des fichiers transmis et la supervision des actions. Elle reste non finalisée : l'installation complète, l'isolation entre projets et l'acceptation fournisseur ne sont pas acquises.",
    stack: ["Chrome MV3", "FastAPI", "Next.js", "React", "SQLite", "Python", "Ollama"],
    recruiterProof: [
      "Construire un produit complet avec une extension, un backend local, une interface et des tests.",
      "Limiter les actions au dossier choisi et bloquer l'exécution en cas de doute.",
      "Publier le code, les preuves de release et les limites du projet."
    ],
    constraints: [
      "Éviter le copier-coller entre la conversation et l'exécution locale sans laisser le modèle agir librement.",
      "Fonctionner dans le vrai profil Chrome de l'utilisateur, avec un exécuteur déterministe disponible sans Ollama.",
      "Lignes rouges assumées : pas d'endpoints privés, pas de cookies de session, pas de contournement de protections ou de limites.",
      "Transport ChatGPT grand public en opt-in explicite, jamais présenté comme affilié, autorisé ou supporté par OpenAI."
    ],
    decisions: [
      {
        decision: "Exécuteur déterministe confiné au workspace",
        why: "L'IA propose, mais seule une action bornée et validée s'exécute ; le système reste utile même sans modèle local disponible.",
        rejected: "Laisser le LLM lancer librement des commandes shell."
      },
      {
        decision: "Bridge DOM en module opt-in explicite",
        why: "Le conflit avec les conditions du fournisseur est réel : l'utilisateur doit comprendre le risque avant d'activer ce transport.",
        rejected: "Activer le bridge par défaut ou le présenter comme officiellement supporté."
      },
      {
        decision: "Transport extension MV3 par défaut",
        why: "Travailler dans le vrai Chrome avec la vraie session, sans environnement parallèle fragile.",
        rejected: "Piloter un navigateur Playwright séparé comme produit principal."
      },
      {
        decision: "Bloquer en cas de doute",
        why: "Une validation mal formée arrête la mission au lieu de l'autoriser : ce comportement est testé.",
        rejected: "Mode permissif avec simples alertes."
      }
    ],
    delivered: [
      "Extension Chrome MV3 (service worker, scripts de contenu, commandes DOM en liste blanche).",
      "Console FastAPI loopback : appairage à token unique, chat, pièces jointes, captures d'onglet, missions.",
      "Interface React et Next.js statique en français avec états d'envoi explicites.",
      "Orchestration SQLite et exécuteur déterministe confiné au workspace, fonctionnel sans Ollama.",
      "Installation macOS contrôlée par plan immuable et diagnostic local reproductible."
    ],
    results: [
      "Le tag v0.6.5-preview.1 et son état d'avancement sont publics. Les fichiers demandés, les autorisations et les étapes d'envoi sont suivis explicitement.",
      "La note de publication rapporte un build et 45 contrôles ciblés réussis, mais pas une validation complète : un échec de la suite backend a été corrigé puis retesté seulement sur un sous-ensemble.",
      "Dix scénarios à deux conversations exécutés sans croisement ; le brouillon du troisième writer est conservé lors du refus.",
      "Le diagnostic d'arrêt rend visibles les processus actifs et permet de couper immédiatement l'exécution locale."
    ],
    limits: [
      "Les suites automatisées utilisent aussi des fixtures : elles ne prouvent pas une compatibilité continue avec un compte ChatGPT réel.",
      "Installation sur un nouveau compte macOS, validation Windows et isolation complète de plusieurs projets restent à vérifier. Le contrôle de confidentialité signale encore une fixture de test ; la preview n'est pas déclarée entièrement validée.",
      "Le transport automatique par l'interface ChatGPT entre en conflit avec les conditions du fournisseur : activation opt-in et risque de restriction du compte.",
      "Preview technique macOS/Chrome : extension installée manuellement et dépendance à un DOM externe susceptible de changer."
    ],
    gallery: [
      {
        src: "/assets/proof/cortex-bridge/context-request-v062.webp",
        caption: "Autoriser un fichier, une capture ou un lien séparément. Écran de test v0.6.2 conservé dans le package v0.6.5 : données synthétiques, aucune exécution réelle revendiquée.",
        width: 1440,
        height: 1000
      },
      {
        "src": "/assets/proof/cortex-bridge/workspace-20260908.webp",
        "caption": "Console locale : conversations et dossier de travail, avec les données fictives des tests du dépôt. Ce n'est pas une exécution réelle.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/cortex-bridge/approval-20260908.webp",
        "caption": "Avant exécution : dossier, durée et permissions à vérifier. Scénario fictif rejoué dans l'interface locale.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/cortex-bridge/public-0-20260908.webp",
        "caption": "Archive du dépôt GitHub capturée le 8 septembre 2026. Pour la preview actuelle, consulter le lien v0.6.5 ci-dessous.",
        "width": 1440,
        "height": 960
      }
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Jonassuhard/cortex-bridge",
        external: true
      },
      {
        label: "État de la preview v0.6.5",
        href: "https://github.com/Jonassuhard/cortex-bridge/blob/v0.6.5-preview.1/PREVIEW_V065.md",
        external: true
      },
      {
        label: "Preuve du tag v0.6.1",
        href: "https://github.com/Jonassuhard/cortex-bridge/blob/v0.6.1/docs/verification/v0.6.1.json",
        external: true
      },
      { label: "Version Markdown", href: "/projects/cortex-bridge.md" }
    ]
  },
  {
    videoWidth: 360,
    videoHeight: 640,
    slug: "battle-engine",
    stateNote: "C'est mon laboratoire personnel. En novembre 2026, j'ai refait le montage, les décors et les personnages. Les vidéos sortent sur YouTube, la dernière date du 21 novembre 2026. Je ne cite aucun chiffre d'audience. Le montage du roster et le teaser montrés ici datent du printemps 2026.",
    roleSummary: "J'ai automatisé le rendu, le montage et la publication des vidéos.",
    cardLine: "Produire des vidéos de combats de bout en bout, du rendu du jeu à la publication sur YouTube.",
    title: "Battle Engine - pipeline vidéo automatisé",
    shortTitle: "Battle Engine",
    type: "Pipeline vidéo / automation",
    period: "2026",
    role: "Pipeline Python, Godot, rendu, FFmpeg, publication",
    status: "Laboratoire personnel, combats publiés sur YouTube, le dernier le 21 novembre 2026",
    evidenceLevel: "private",
    tier: 2,
    image: "/assets/cards/battle-engine-duotone-20261113-art.webp",
    fullColorMedia: true,
    video: "/assets/video/battle-saitama-escanor-20261118.mp4",
    repoStatus: "Dépôt privé",
    liveLabel: "Lab",
    noindex: true,
    evidenceNote:
      "Extrait du 18 novembre 2026 : Saitama contre Escanor, 16 secondes. La vidéo complète est liée plus bas. L'extrait Gojo contre Sukuna date du 23 septembre 2026. Les autres extraits sont des archives datées. Vidéos muettes à démarrage automatique, sauf préférence de réduction des animations.",
    architecture: [
      "Pipeline Python orchestrant : rendu Godot → FFmpeg → interpolation RIFE → publication via l'API YouTube."
    ],
    v2: [
      "Cadrer le contenu pour ne pas brouiller le positionnement CDI."
    ],
    notMeasured: [
      "Audience YouTube : à vérifier, non avancée comme preuve recruteur."
    ],
    proofLine:
      "Un pipeline Python lance le combat dans Godot, prépare la vidéo avec FFmpeg et reprend la publication si une étape est interrompue.",
    summary:
      "Battle Engine fabrique des vidéos de combats 1 contre 1. Python lance le rendu Godot, FFmpeg prépare le montage, RIFE lisse les mouvements et le pipeline gère la publication YouTube. Les extraits ci-dessous montrent ce qu'il produit.",
    stack: ["Godot", "Python", "FFmpeg", "RIFE", "YouTube API"],
    recruiterProof: [
      "Automatiser un travail qui traverse plusieurs outils.",
      "Reprendre une publication après une interruption sans recommencer tout le rendu.",
      "Documenter les droits audio, les contrôles qualité et les étapes d'exploitation."
    ],
    constraints: [
      "Enchaîner rendu, montage et publication sans perdre l'état du travail après une interruption.",
      "Vérifier le résultat vidéo et les droits des contenus avant publication."
    ],
    decisions: [
      {
        "decision": "Sauvegarder l'état entre les étapes",
        "why": "Reprendre au dernier travail terminé après une interruption, sans recalculer toute la vidéo.",
        "rejected": "Relancer systématiquement le pipeline depuis le début."
      }
    ],
    delivered: [
      "Pipeline Python de rendu et de publication reprenable.",
      "Combats rendus dans Godot et montés avec FFmpeg.",
      "Montages courts, roster animé et teaser.",
      "En novembre 2026, un nouveau format : personnages dessinés, décors propres à chaque duel, montage calé sur la musique."
    ],
    results: [
      "Le pipeline nightly peut reprendre après une interruption au lieu de recommencer toute la chaîne.",
      "Le 23 septembre, le contrôle de lisibilité a été corrigé pour analyser le bandeau de l'épisode plutôt que l'image entière. Un témoin avec bandeau masqué reste refusé ; le seuil n'a pas été abaissé.",
      "L'épisode BL05 a ensuite été publié sur YouTube. Cette publication prouve une sortie du pipeline, pas un résultat d'audience.",
      "Aucune métrique d'audience n'est citée."
    ],
    limits: [
      "Laboratoire personnel, pas un service vidéo exploité pour des clients.",
      "Les extraits montrent le rendu obtenu, pas une preuve de succès d'audience.",
      "Le roster et le teaser sont des archives : leurs personnages et leurs chiffres décrivent la version de l'époque."
    ],
    gallery: [
      {
        "src": "/assets/video/battle-bl05-20260923.mp4",
        "poster": "/assets/video/battle-bl05-20260923-poster.webp",
        "caption": "Gojo contre Sukuna, extrait du 23 septembre 2026, avant la refonte du montage.",
        "width": 360,
        "height": 640
      },
      {
        "src": "/assets/video/battle-saitama-20260908.mp4",
        "poster": "/assets/video/battle-saitama-20260908-poster.webp",
        "caption": "Extrait de combat issu du corpus local : arène sombre, effets et fin de combat. Archive de juillet 2026, 20 secondes.",
        "width": 540,
        "height": 960
      },
      {
        "src": "/assets/video/battle-goku-20260908.mp4",
        "poster": "/assets/video/battle-goku-20260908-poster.webp",
        "caption": "Goku contre MrBeast : extrait du rendu local d'août 2026. Combat, effets et barre de vie, 20 secondes.",
        "width": 720,
        "height": 1280
      },
      {
        "src": "/assets/video/battle-roster-20260908.mp4",
        "poster": "/assets/video/battle-roster-20260908-poster.webp",
        "caption": "Montage du roster de juin 2026 : 44 personnages présentés dans cette archive. Ce nombre ne décrit pas le roster actuel.",
        "width": 1280,
        "height": 720
      },
      {
        "src": "/assets/video/battle-teaser-20260908.mp4",
        "poster": "/assets/video/battle-teaser-20260908-poster.webp",
        "caption": "Teaser d'avril 2026 : montage de présentation du projet. Archive de lancement, distincte du rendu actuel des combats.",
        "width": 1280,
        "height": 720
      }
    ],
    links: [
      {
        "label": "Version Markdown",
        "href": "/projects/battle-engine.md"
      },
      {
        "label": "Chaîne YouTube",
        "href": "https://www.youtube.com/channel/UCBdIZLI1Z_EmaZgalR8GsHw",
        "external": true
      },
      {
        "label": "Saitama contre Escanor, publié le 18 novembre",
        "href": "https://www.youtube.com/shorts/WVonp2U8ouE",
        "external": true
      },
      {
        "label": "BL05 publié le 23 septembre",
        "href": "https://www.youtube.com/watch?v=kDvb_gy8W18",
        "external": true
      }
    ]
  },
  {
    evidenceNote: "Nouvelles captures locales de la landing d'équipe archivée. Elles situent le concept ; elles ne prouvent ni une application distribuée ni des résultats d'acquisition. Le design et le développement sont ceux de l'équipe.",
    slug: "hoopsphere",
    stateNote: "Projet de MBA terminé, gardé ici comme archive. L'application n'a pas été distribuée.",
    roleSummary: "J'étais chargé du marketing, de l'étude de marché et des projections financières.",
    cardLine: "Un projet d'équipe autour des statistiques de basket. Ma part : le marketing et les projections financières, pas le code.",
    title: "HoopSphere - prototype produit MBA",
    shortTitle: "HoopSphere",
    type: "Prototype produit",
    period: "2025 et 2026",
    role: "Co-fondateur, responsable marketing et projections financières",
    status: "Archive / MBA",
    evidenceLevel: "self-declared",
    tier: 3,
    image: "/assets/cards/hoopsphere-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Projet d'équipe (MBA)",
    liveLabel: "Lab / archive",
    noindex: true,
    codeByOthers: true,
    v2: [
      "Aucune suite prévue : gardé comme apprentissage produit."
    ],
    notMeasured: [
      "Aucune traction marché ni revenu : projet scolaire."
    ],
    proofLine:
      "Projet MBA à quatre : responsabilité marketing, étude de marché et projections financières. Les résultats d'acquisition restent à documenter avant citation.",
    summary:
      "Application mobile de stats de basket amateur (lecture OCR des feuilles e-Marque FFBB), montée à quatre en MBA. Je suis co-fondateur et responsable marketing : acquisition, contenu et les projections financières du business plan. Le développement est porté par l'équipe, le design par une associée.",
    stack: ["Business plan", "Projections financières", "Étude de marché", "Personas", "Instagram", "Emailing (Brevo)"],
    recruiterProof: [
      "Responsabilité du marketing dans un projet MBA mené à quatre.",
      "Étude de marché, personas, plan d'acquisition et campagnes organiques.",
      "Business plan et projections financières à présenter avec leurs sources en entretien."
    ],
    constraints: ["Projet scolaire, pas de traction marché."],
    decisions: [
      {
        decision: "Le présenter comme archive honnête",
        why: "La lucidité vaut mieux qu'un pitch startup vide.",
        rejected: "Le vendre comme SaaS abouti."
      }
    ],
    delivered: [
      "Business plan et projections financières",
      "Étude de marché et personas",
      "Plan d'acquisition Instagram",
      "Campagne d'emailing coachs via Brevo"
    ],
    results: [
      "Prototype produit et plan de lancement réalisés dans le cadre du MBA.",
      "Métriques d'acquisition et statut de publication à confirmer par des exports ou liens publics avant de les citer."
    ],
    limits: [
      "Le développement et le design ne sont pas de moi : ma part est le marketing, l'acquisition et le business plan.",
      "Projet MBA : audience construite, mais pas encore de traction payante."
    ],
    gallery: [
      {
        "src": "/assets/proof/hoopsphere/landing-20260908.webp",
        "caption": "Landing d'équipe archivée : proposition de valeur pour les joueurs de basket. Ma contribution porte sur le marketing, pas sur le design de cet écran.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/hoopsphere/product-20260908.webp",
        "caption": "Landing d'équipe : les publics joueur, club et entraîneur. Capture locale de l'archive, pas une application mobile en production.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/hoopsphere/landing-mobile-20260908.webp",
        "caption": "La landing d'équipe sur mobile, capturée depuis l'archive locale. Elle présente le concept, pas une application distribuée.",
        "width": 390,
        "height": 844
      }
    ],
    links: [{ label: "Version Markdown", href: "/projects/hoopsphere.md" }]
  },
  {
    slug: "rag-starter-kit",
    stateNote: "Prototype de 2026 qui ne tourne plus, faute de code source. Je n'avance aucune performance.",
    roleSummary: "J'ai construit un prototype de recherche dans les documents, avec une séparation par client.",
    cardLine: "Interroger des documents sans mélanger ceux de plusieurs clients. Prototype historique, non exécutable aujourd'hui.",
    title: "RAG Starter Kit - rechercher dans des documents avec leurs sources",
    shortTitle: "RAG Starter Kit",
    type: "Projet perso / preuve technique",
    period: "2026",
    role: "Conception et développement (full-stack)",
    status: "Prototype privé historique, source à restaurer",
    evidenceLevel: "private",
    tier: 2,
    image: "/assets/cards/rag-starter-kit-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Source d'origine absente après migration, historique Git privé conservé",
    liveLabel: "Archive privée non exécutable",
    noindex: true,
    evidenceNote:
      "Audit privé du 29 juin 2026 : dépôt master au commit 1fc9629, quatre commits et structure complète documentés. Le manifeste du 29 avril recensait 3,4 Go. Les octets de la source et de sa copie de publication sont absents des volumes montés au 28 août 2026.",
    proofLine:
      "Un prototype privé multi-tenant a été audité en juin 2026 : ingestion de documents, recherche Qdrant, réponses Mistral avec citations et cas d'évaluation. Sa source doit maintenant être restaurée.",
    summary:
      "Prototype privé historique pour interroger des documents sans mélanger les données de plusieurs clients. Son architecture et son historique Git sont documentés, mais le code n'est plus présent localement et aucune exécution actuelle n'est revendiquée.",
    stack: ["FastAPI", "Qdrant", "Mistral AI", "LangChain", "SQLite", "Next.js 15", "React 19", "Docker Compose"],
    recruiterProof: [
      "Construire historiquement un parcours complet : ingestion, recherche, réponse et citations.",
      "Séparer les données par client_id avec authentification, journaux d'usage et filtres de recherche.",
      "Prévoir des cas versionnés pour mesurer le retrieval sans inventer de score actuel."
    ],
    constraints: [
      "Données de démonstration, secrets et identités retirés avant toute future publication.",
      "L'isolation des données doit être prouvée par des tests avant toute présentation comme produit utilisable."
    ],
    decisions: [
      {
        decision: "Séparer l'ingestion, la recherche, les citations et l'évaluation.",
        why: "Le dépôt historique séparait déjà ces étapes pour permettre leur vérification et leur maintenance.",
        rejected: "Recherche full-text classique sans vecteurs, insuffisante pour gérer la similarité sémantique."
      },
      {
        decision: "Prévoir des cas d'évaluation versionnés.",
        why: "Mesurer la qualité du retrieval au lieu de juger les réponses à l'œil.",
        rejected: "Validation manuelle ad hoc, difficile à reproduire et à comparer entre versions."
      }
    ],
    delivered: [
      "Le prototype historique audité réunissait ingestion, retriever, chat avec citations, authentification multi-tenant et journaux d'usage.",
      "Interface historique Next.js 15 / React 19 avec espaces cabinet, administration et portail.",
      "Docker Compose, documentation d'onboarding et cas d'évaluation inspirés de Ragas."
    ],
    results: [
      "L'audit privé du 29/06/2026 a documenté quatre commits, les modules du prototype et les cas d'évaluation présents dans le dépôt.",
      "Aucune performance, qualité de réponse ou exécution actuelle n'est revendiquée sans les octets de la source."
    ],
    limits: [
      "Source d'origine et copie de publication absentes après migration ; le prototype n'est pas exécutable aujourd'hui.",
      "La présence historique de fichiers de test ne prouve pas leur réussite actuelle.",
      "L'ancienne copie anonymisée conservait encore des coordonnées professionnelles et son historique Git ; elle n'était pas publiable telle quelle."
    ],
    gallery: [
      { src: "/assets/proof/rag-starter-kit/rag-document-pipeline-20260828.webp", caption: "Reconstitution éditoriale du parcours historique : ingestion, indexation, recherche puis réponse avec ses sources.", width: 1600, height: 960 },
      { src: "/assets/proof/rag-starter-kit/rag-tenant-isolation-20260828.webp", caption: "Reconstitution de l'isolation historique par client_id ; ce schéma n'est pas une certification de sécurité actuelle.", width: 1600, height: 960 },
      { src: "/assets/proof/rag-starter-kit/rag-evaluation-loop-20260828.webp", caption: "Cas d'évaluation présents dans le dépôt historique ; aucun résultat actuel n'est publié sans restauration de la source.", width: 1600, height: 960 }
    ],
    links: [{ label: "Version Markdown", href: "/projects/rag-starter-kit.md" }]
  },
  {
    slug: "board-ia-pme",
    stateNote: "Prototype arrêté. Il n'a jamais été essayé sur le cas réel d'une entreprise.",
    roleSummary: "J'ai conçu le principe de comparaison et un premier socle Python.",
    cardLine: "Comparer cinq analyses IA pour repérer leurs désaccords. Prototype historique dont la source reste à restaurer.",
    title: "Board IA PME - comité consultatif multi-agents",
    shortTitle: "Board IA PME",
    type: "POC / preuve technique",
    period: "2026",
    role: "Conception et développement (POC)",
    status: "Prototype privé historique, source à restaurer",
    evidenceLevel: "private",
    tier: 2,
    image: "/assets/cards/board-ia-pme-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Source d'origine absente après migration, historique Git privé conservé",
    liveLabel: "Archive privée non exécutable",
    noindex: true,
    evidenceNote:
      "Audit privé du 29 juin 2026 : commit unique 0b9a4cb, 437 lignes dans 10 fichiers, cinq agents, cio.py et run_board.py. Les octets de la source et de sa copie de publication sont absents des volumes montés au 28 août 2026.",
    proofLine:
      "Un prototype Python historique de 437 lignes faisait travailler cinq agents, puis appliquait un classement, une pondération et une gate déterministes avant une conclusion rédigée par Mistral Large.",
    summary:
      "Prototype privé historique conçu pour faire ressortir les désaccords entre cinq analyses. Le petit socle Python a existé, mais sa source n'est plus présente et les infrastructures décrites dans le README n'étaient pas implémentées.",
    stack: ["Python", "Mistral Large", "Pondération déterministe", "JSON"],
    recruiterProof: [
      "Prototyper cinq rôles d'analyse et une orchestration minimale dans un socle Python court.",
      "Garder le classement, la pondération et la gate de confiance lisibles dans cio.py.",
      "Distinguer le code réellement audité de l'infrastructure seulement décrite dans les dépendances et le README."
    ],
    constraints: [
      "Éviter le piège des comités d'agents qui se reformulent entre eux, en forçant la divergence par l'isolation des données.",
      "POC à valeur business pour PME françaises : contrainte de souveraineté des données."
    ],
    decisions: [
      {
        decision: "Classement, pondération et gate de confiance déterministes.",
        why: "Garder une partie de l'arbitrage lisible et reproductible avant la rédaction finale.",
        rejected: "Déléguer aussi le classement et la gate au modèle."
      },
      {
        decision: "Mistral Large pour la conclusion narrative.",
        why: "Transformer les sorties classées en une réponse lisible, sans prétendre que toute la synthèse est déterministe.",
        rejected: "Présenter la conclusion comme entièrement produite par des règles fixes."
      }
    ],
    delivered: [
      "Prototype historique de 437 lignes réparties dans 10 fichiers : cinq agents, cio.py et run_board.py.",
      "Classement, pondération et gate déterministes, puis conclusion narrative par Mistral Large."
    ],
    results: [
      "L'audit privé du 29/06/2026 confirme le commit 0b9a4cb et la structure du prototype.",
      "Validation sur cas client réel : pas encore mesurée."
    ],
    limits: [
      "Source d'origine et copie de publication absentes après migration ; aucune exécution actuelle n'est possible.",
      "FastAPI, Celery, Redis et Qdrant apparaissaient dans le README ou les dépendances, pas dans l'implémentation auditée.",
      "Frontend, tests et documentation applicative étaient vides ; aucun résultat client n'est revendiqué."
    ],
    gallery: [
      { src: "/assets/proof/board-ia-pme/board-isolated-agents-20260828.webp", caption: "Reconstitution éditoriale des cinq rôles du prototype historique ; ce n'est pas une capture d'exécution.", width: 1600, height: 960 },
      { src: "/assets/proof/board-ia-pme/board-orchestration-20260828.webp", caption: "Structure auditée : cinq agents, règles de classement et conclusion Mistral Large, sans infrastructure distribuée implémentée.", width: 1600, height: 960 },
      { src: "/assets/proof/board-ia-pme/board-status-20260828.webp", caption: "État vérifié : 437 lignes et 10 fichiers historiques ; source absente, frontend et tests non implémentés.", width: 1600, height: 960 }
    ],
    links: [{ label: "Version Markdown", href: "/projects/board-ia-pme.md" }]
  },
  {
    evidenceNote: "Trois captures de la démo publique du 8 septembre 2026, dans une session anonyme Joueur Preview. Les scores proviennent des propositions réellement jouées pour la capture.",
    slug: "edusemantix",
    stateNote: "La démo est en ligne et jouable. Le code est privé. Personne ne l'a utilisée en classe à ma connaissance.",
    heroImage: { src: "/assets/proof/edusemantix/live-20260923.webp", caption: "Partie publique du 23 septembre 2026 : le mot « livre » reçoit un score de proximité. Session de contrôle, pas une mesure d'audience.", width: 1422, height: 863 },
    roleSummary: "J'ai conçu et développé le jeu et sa progression en temps réel.",
    title: "Edusemantix - jeu de devinette sémantique multijoueur",
    shortTitle: "Edusemantix",
    type: "Lab / projet perso",
    period: "2026",
    role: "Conception et développement",
    status: "Démo publique en ligne, projet personnel",
    evidenceLevel: "public",
    tier: 3,
    image: "/assets/cards/edusemantix-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Code privé, démo publique sur Render",
    liveLabel: "Jouer à la démo",
    noindex: true,
    proofLine:
      "Jeu multijoueur en temps réel où l'on cherche un mot secret : chaque proposition reçoit un score de proximité sémantique (similarité cosinus sur vecteurs de mots), scores en direct via WebSocket.",
    summary:
      "Deviner un mot à partir de sa proximité avec d'autres mots. Chaque proposition reçoit un score, et les joueurs voient la progression de la partie en direct.",
    stack: ["React 19 / Vite 6", "Node.js / Express / Socket.io", "ConceptNet Numberbatch", "Python (pré-calcul)", "Firebase Firestore"],
    recruiterProof: [
      "Scoring sémantique sur vecteurs de mots (similarité cosinus) avec pré-calcul Python et stockage binaire pour la performance.",
      "Temps réel multijoueur via Socket.io (parties simultanées, scores en direct)."
    ],
    constraints: [
      "Servir un gros jeu de vecteurs sans pénaliser le temps de réponse : réduction et stockage binaire.",
      "Persistance optionnelle : le serveur tourne même sans Firestore (mode mémoire)."
    ],
    decisions: [
      {
        decision: "Vecteurs réduits puis stockés en binaire, un seul process Node servant le build et le WebSocket.",
        why: "Réduire l'empreinte et simplifier le déploiement sur une cible légère.",
        rejected: "Appel à une API d'embeddings à chaque proposition, avec une latence et un coût incompatibles avec le temps réel."
      }
    ],
    delivered: [
      "Application React + serveur Node/Socket.io avec moteur de jeu et scoring sémantique.",
      "Scripts Python de génération/pré-calcul des vecteurs."
    ],
    results: [
      "Démo publique accessible sur Render, avec propositions et scores en direct.",
      "Audience et engagement non mesurés ici."
    ],
    limits: [
      "L'hébergement peut demander un temps de réveil à la première visite.",
      "Cette démonstration ne prouve pas un bénéfice pédagogique ni une utilisation en classe.",
      "La persistance des statistiques dépend de la configuration du serveur."
    ],
    gallery: [
      {
        "src": "/assets/proof/edusemantix/game-20260908.webp",
        "caption": "Démo publique : trois propositions jouées dans une session anonyme, avec leur score sémantique.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/edusemantix/rules-20260908.webp",
        "caption": "Règles accessibles depuis la partie : proximité, température et progression.",
        "width": 1440,
        "height": 960
      },
      {
        "src": "/assets/proof/edusemantix/mobile-20260908.webp",
        "caption": "La même partie sur un écran de 390 px : proposition, score et historique.",
        "width": 390,
        "height": 844
      }
    ],
    links: [
      {
        "label": "Jouer à la démo",
        "href": "https://edusemantix.onrender.com",
        "external": true
      },
      {
        "label": "Version Markdown",
        "href": "/projects/edusemantix.md"
      }
    ]
  },
  {
    slug: "pokemon-gen4-toolkit",
    stateNote: "Outils privés, limités à la quatrième génération. Ils marchent sur ma copie du jeu.",
    roleSummary: "J'ai développé des outils Python pour lire et modifier des données de jeu.",
    title: "Pokémon Gen-4 Toolkit - outils d'exploration de données de jeu",
    shortTitle: "Pokémon Gen-4 Toolkit",
    type: "Lab / projet perso",
    period: "2026",
    role: "Conception et développement",
    status: "Lab privé, aucune ROM distribuée",
    evidenceLevel: "private",
    tier: 3,
    image: "/assets/cards/pokemon-gen4-toolkit-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Archive privée, aucune donnée de jeu publiée",
    liveLabel: "Lab",
    noindex: true,
    proofLine:
      "Boîte à outils Python (ndspy) pour explorer des formats de données de jeu (textes, events, scripts, stats) et écrire ses propres outils d'édition. Aucune ROM ni asset distribué.",
    summary:
      "Explorer des formats de données de jeu et écrire mes propres outils d'édition Python, sans publier d'assets ni de ROM.",
    stack: ["Python 3", "ndspy", "Format NARC", "Moteur de texte Gen 4 maison"],
    recruiterProof: [
      "Reverse-engineering d'un format binaire propriétaire, avec décodage et encodage du texte chiffré Gen 4 (charmap + chiffrement seed/XOR) écrits à la main.",
      "Outillage complet : édition des events (PNJ, warps, triggers), du bytecode des scripts, des stats/espèces, et cartographie des zones."
    ],
    constraints: [
      "Aucune ROM ou save versionnés (copyright) : l'utilisateur fournit sa propre copie légale.",
      "Format binaire non documenté officiellement : analyse de headers et d'archives NARC."
    ],
    decisions: [
      {
        decision: "Moteur de texte Gen 4 réimplémenté en Python plutôt qu'une dépendance d'un éditeur existant.",
        why: "Contrôle total du chiffrement/charmap et intégration au reste de l'outillage.",
        rejected: "Éditeurs ROM grand public, des boîtes noires peu scriptables."
      }
    ],
    delivered: [
      "Scripts d'édition (textes, events, scripts, espèces) et d'analyse de zones.",
      "Notes techniques sur les formats explorés et les limites de publication."
    ],
    results: ["Outils fonctionnels sur ROM Gen 4 fournie par l'utilisateur.", "Aucune métrique d'usage (exploration technique)."],
    limits: [
      "Sans ROM légale fournie, le toolkit ne fait rien : aucun contenu jouable distribué.",
      "Lab ciblé sur la 4e génération NDS, non généralisé."
    ],
    gallery: [
      { src: "/assets/proof/pokemon-gen4-toolkit/narc-anatomy.webp", caption: "Schéma d'une archive NARC : en-tête, table de fichiers, noms et données sont séparés avant toute édition.", width: 1600, height: 960 },
      { src: "/assets/proof/pokemon-gen4-toolkit/text-codec.webp", caption: "Chaîne du codec de texte réimplémenté en Python : caractères, codes Gen 4, seed puis chiffrement XOR.", width: 1600, height: 960 },
      { src: "/assets/proof/pokemon-gen4-toolkit/editor-surface.webp", caption: "Périmètre des outils : textes, événements, scripts et statistiques, sans ROM ni asset distribué.", width: 1600, height: 960 }
    ],
    links: [{ label: "Version Markdown", href: "/projects/pokemon-gen4-toolkit.md" }]
  },
  {
    slug: "claude-code-soul",
    stateNote: "Le dépôt est public sur GitHub. Certaines briques tierces n'y sont pas et doivent être installées à part.",
    roleSummary: "J'ai écrit les règles de comportement, organisé la configuration et préparé le dépôt public.",
    cardLine: "Un pack public pour définir le ton, les règles et les outils de Claude Code, sans y inclure de données privées.",
    title: "claude-code-soul - pack de configuration Claude Code",
    shortTitle: "claude-code-soul",
    type: "Projet open source (config / outillage)",
    period: "2026",
    role: "Auteur",
    status: "Public",
    evidenceLevel: "public",
    tier: 3,
    image: "/assets/cards/claude-code-soul-duotone-20261113-art.webp",
    fullColorMedia: true,
    repoStatus: "Public",
    noindex: true,
    proofLine:
      "Pack de configuration open source pour Claude Code CLI : un soul.md (identité/ton/refus) plus skills, agents, hooks et rules, pour transformer le CLI en assistant à personnalité dosée plutôt qu'en chatbot poli.",
    summary:
      "Séparer l'« âme » de l'assistant (ton, valeurs, refus) de la config technique, et packager un outillage Claude Code réutilisable et publiable sans fuite de données.",
    stack: ["Claude Code CLI", "Shell (hooks)", "Markdown", "macOS Keychain + Touch ID", "gitleaks"],
    recruiterProof: [
      "Conception d'un système de configuration en couches (identité, personnalité, workflow, skills, agents, hooks) documenté et installable via script.",
      "Sécurité pensée dès le départ, avec Touch ID sur actions sensibles, secrets via Keychain, rédaction des secrets dans les transcrits et règle 0 PII / 0 chemin perso.",
      "Publication open source propre (MIT) avec crédits explicites des packs tiers exclus."
    ],
    constraints: [
      "Publier une config personnelle sans fuiter de données : 0 PII, 0 secret, 0 chemin absolu personnel.",
      "Rester une couche par-dessus Claude Code, pas une refonte de l'outil."
    ],
    decisions: [
      {
        decision: "Séparer soul.md (identité/ton) de la config technique.",
        why: "Isoler l'âme de la config rend les deux plus lisibles et réutilisables.",
        rejected: "Tout mélanger dans un seul fichier, illisible et difficile à réutiliser."
      },
      {
        decision: "Lazy-load des MCP, LaunchAgents et agents lourds (à la demande, pas au startup).",
        why: "Réduire la consommation de tokens et de RAM au démarrage.",
        rejected: "Tout charger au démarrage, avec un coût inutile en tokens et en RAM."
      }
    ],
    delivered: [
      "Repo public MIT : soul.md, rules, skills, agents, hooks, script setup et docs.",
      "Pipeline de publication propre : gitleaks, exclusion des packs tiers, crédits."
    ],
    results: ["Repo public en ligne sur GitHub.", "Étoiles / adoption : pas encore mesurées."],
    limits: [
      "Config opinionnée (ton majordome, workflow personnel) : à adapter avant réutilisation.",
      "Certaines briques tierces sont exclues du repo et doivent être réinstallées séparément."
    ],
    gallery: [
      {
        "src": "/assets/proof/claude-code-soul/soul-layers.webp",
        "caption": "Architecture du pack : l'identité, les règles, les skills, les agents et les hooks restent dans des couches séparées.",
        "width": 1600,
        "height": 960
      },
      {
        "src": "/assets/proof/claude-code-soul/soul-security-gates.webp",
        "caption": "Garde-fous de publication : secrets dans le trousseau, validation locale et contrôle gitleaks avant le dépôt public.",
        "width": 1600,
        "height": 960
      },
      {
        "src": "/assets/proof/claude-code-soul/public-0-20260908.webp",
        "caption": "Dépôt GitHub public consulté le 8 septembre 2026 : fichiers, licence et documentation du pack.",
        "width": 1440,
        "height": 960
      }
    ],
    links: [
      { label: "Version Markdown", href: "/projects/claude-code-soul.md" },
      { label: "GitHub", href: "https://github.com/Jonassuhard/claude-code-soul", external: true }
    ]
  }
];

export const featuredProjects = ["iscom", "les-petites-griffes", "job-radar"]
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));

export const orderedProjects = [
  ...featuredProjects,
  ...projects.filter((project) => !featuredProjects.some((featured) => featured.slug === project.slug))
];

// Meme selection et meme ordre sur les trois points d'entree.
export const recruiterFeatured = ["iscom", "les-petites-griffes", "job-radar"]
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));

export type SkillGroup = "IA & automatisation" | "Web & produit" | "Growth & SEO";

export const skillGroups: SkillGroup[] = ["IA & automatisation", "Web & produit", "Growth & SEO"];

export const skills = [
  {
    name: "SEO / contenu / CMS",
    group: "Growth & SEO" as SkillGroup,
    proofSlugs: ["iscom", "capselys", "les-petites-griffes"],
    proofExtra: "",
    proof: "ISCOM, Capsélys, Les Petites Griffes",
    note: "Je recherche les sujets, j'organise les pages, je prépare les contenus et je vérifie chaque information avant publication.",
    limit: "Pas encore de programmatic SEO à grande échelle ni de domaine à fort trafic historisé."
  },
  {
    name: "Automatisation / QA / Playwright",
    group: "IA & automatisation" as SkillGroup,
    proofSlugs: ["job-radar", "cortex-bridge", "battle-engine"],
    proofExtra: "audits Playwright, scripts Python",
    proof: "Job Radar, Cortex Bridge, Battle Engine, audits Playwright, scripts Python",
    note: "J'automatise les tâches répétitives et je contrôle le résultat sur plusieurs tailles d'écran.",
    limit: "Automatisation de projets perso ; pas encore de QA en CI/CD dans une équipe multi-dev."
  },
  {
    name: "IA appliquée / workflows LLM",
    group: "IA & automatisation" as SkillGroup,
    proofSlugs: ["cortex-bridge", "capselys", "les-petites-griffes", "iscom"],
    proofExtra: "RAG Starter Kit, Board IA PME",
    proof: "Cortex Bridge, Capsélys, Les Petites Griffes, ISCOM",
    note: "Je construis des assistants avec des sources, des limites claires et une vérification humaine avant publication.",
    limit: "POC et projets cadrés ; pas encore de LLM en production sous charge avec SLA."
  },
  {
    name: "Full-stack web",
    group: "Web & produit" as SkillGroup,
    proofSlugs: ["job-radar", "cortex-bridge", "les-petites-griffes", "educool-la-herse"],
    proofExtra: "ce portfolio",
    proof: "Job Radar, Cortex Bridge, Les Petites Griffes, Cool Bank / La Herse, ce portfolio",
    note: "Je construis des sites et des outils web, du premier écran au déploiement.",
    limit: "Surtout front et intégrations ; pas de backend distribué à forte charge."
  },
  {
    name: "Documentation / transmission",
    group: "Web & produit" as SkillGroup,
    proofSlugs: ["job-radar", "claude-code-soul", "educool-la-herse"],
    proofExtra: "ce portfolio",
    proof: "Job Radar, claude-code-soul, Cool Bank / La Herse, ce portfolio",
    note: "Je note les décisions et les étapes pour qu'une autre personne puisse reprendre le projet.",
    limit: "Documentation de projets solo ; pas encore d'onboarding formalisé sur un codebase partagé."
  },
  {
    name: "Sécurité / RGPD / limites",
    group: "IA & automatisation" as SkillGroup,
    proofSlugs: ["job-radar", "cortex-bridge", "educool-la-herse", "les-petites-griffes"],
    proofExtra: "",
    proof: "Job Radar, Cortex Bridge, Cool Bank / La Herse, Les Petites Griffes",
    note: "Je limite les droits, bloque en cas de doute, anonymise les données sensibles et garde les secrets hors du code.",
    limit: "Bonnes pratiques appliquées ; pas d'audit sécurité formel ni de conformité validée par un DPO."
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
