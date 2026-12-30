// Source unique des questions/réponses factuelles.
// Alimente : la FAQ humaine (/recruteurs), le JSON-LD FAQPage, et public/claims.json
// (régénéré au prebuild par scripts/generate-project-md.ts). Une seule vérité, zéro dérive.

import { site } from "./projects";

export const faqMeta = {
  subject: "Jonas Suhard",
  purpose:
    "Réponses factuelles citables par un agent IA. Chaque métrique indique si sa preuve est publique ou privée.",
  verified_at: "2026-12-30",
  source_of_truth: "https://jonassuhard.com/profile.json"
};

export type FaqItem = { q: string; a: string };

export const faqItems: FaqItem[] = [
  {
    q: "Qui est Jonas Suhard ?",
    a: "Growth Engineer junior basé à Paris, spécialisé en IA appliquée et automatisation, avec les rôles voisins Product Builder IA et Chef de projet IA junior."
  },
  {
    q: "Quel poste cherche-t-il ?",
    a: "Un CDI junior comme Growth Engineer, Product Builder IA ou Chef de projet IA, à l'interface du marketing, du produit et de l'exécution technique."
  },
  {
    q: "Quel est son objectif de progression ?",
    a: site.careerGoal
  },
  {
    q: "Quand est-il disponible et où ?",
    a: "Disponible immédiatement, à Paris ou en hybride."
  },
  {
    q: "Quelles sont ses preuves de travail principales ?",
    a: "Job Radar (version personnelle déployée et édition Community publique), Cortex Bridge (agent de code local open source piloté par ChatGPT, avec validation humaine), Les Petites Griffes (site live + CMS maison + assistant IA), Cool Bank / La Herse (jeu 3D de classe dans Godot), Educool V2 (outil de l'enseignante, en ligne avec un accès réservé) et ISCOM (SEO + Drupal + production éditoriale en contexte employeur)."
  },
  {
    q: "Quels résultats mesurés peut-on citer ?",
    a: "Job Radar Community v0.1.0-beta.1 : preuve publique historique avec 336 tests backend, 36 frontend et 37 E2E sans échec ; 8 E2E ignorés. Aucune adoption externe revendiquée. Cortex Bridge : les compteurs v0.6.1 restent historiques ; la preview publique v0.6.5-preview.1 n’est pas finalisée et plusieurs validations restent ouvertes. Les Petites Griffes : audit privé du 01/08/2026, 18 pages, 36 captures et cinq scores Lighthouse mobile ; projet familial non facturé, sans vente externe prouvée. Cool Bank : V4 dans Godot installée sur des ordinateurs de l'école, V5 jouable sur Mac avec neuf îles. Sources relues le 30 décembre 2026, sans pilote en classe. Aucune donnée de mineur publiée."
  },
  {
    q: "Quelle est sa stack technique ?",
    a: "Next.js, React, FastAPI, SQLite, Turso, Cloud Run, Firebase, Supabase, Python, Playwright, SEO, workflows LLM / RAG et audits GEO / AEO. À l'aise sur Mac comme sur Windows."
  },
  {
    q: "Que ne fait-il pas (limites assumées) ?",
    a: "Il n'est pas AI Engineer ML pur, pas backend senior, pas designer graphique pur et pas community manager pur. Son angle : relier acquisition, IA générative et exécution produit."
  },
  {
    q: "Comment le contacter ?",
    a: "Par e-mail à jonas.suhard@gmail.com, sur GitHub (github.com/Jonassuhard) ou sur LinkedIn (linkedin.com/in/jonas-suhard-b73923245/)."
  }
];
