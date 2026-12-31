# Educool V2 - suivre les acquis de la classe

## Repères

| Repère | Détail |
| --- | --- |
| Format | Application pour l'enseignante |
| Période | Depuis 2026, en cours |
| Rôle de Jonas | Conception produit, interface, développement full-stack et vérification avec des données fictives |
| Statut | En ligne avec un accès réservé, dernière version le 29 décembre 2026 |
| Niveau de preuve | Preuves privées |
| Stack | Next.js, React, TypeScript, Zustand, Firebase, Firestore, Cloud Functions, IndexedDB |

## À quoi ça sert

Un outil pour l'enseignante : retrouver un élève, saisir ses ceintures de compétences et préparer ses livrets, sans multiplier les tableaux.

## Besoin

### Saisir une fois, retrouver l'information

L'enseignante suit les acquis de chaque élève avec des ceintures de compétences. Le besoin : relier cette saisie aux livrets, sans recopier les mêmes informations partout.

- Retrouver rapidement un élève et sa progression.
- Regrouper les matières, les validations et les appréciations.
- Préparer les livrets de progression et d'évaluation.

## Intention

### Un outil de travail, pas un jeu

Educool V2 est réservé à l'enseignante. Cool Bank est un projet distinct, centré sur la banque de classe et les parcours des élèves.

- Garder les tâches courantes accessibles sur tablette.
- Montrer si les données sont locales ou synchronisées.
- Prévisualiser les imports avant de confirmer les changements.

## Ce que Jonas a fait

- Gestion des élèves et des matières, saisie des ceintures, appréciations et livrets.
- Filtres de classe et formulaire d'ajout repliable.
- Outils locaux de sauvegarde et assistant d'import avec prévisualisation et confirmation.
- Livret complet en quatre pages A4, avec le livret scolaire officiel (LSU). L'écran, le PDF et l'impression sont identiques.
- Appréciations refaites : une grille à cocher, plusieurs cases par ligne, puis le texte de l'enseignante.
- Fiches avec corrigés ajoutées fin décembre 2026 : 484 fiches d'éveil, 66 dictées et 66 entraînements.

## Ce que ça prouve

Une application en ligne pour une classe, des captures avec des élèves inventés et un code privé.

- Partir d'une façon de travailler réelle pour construire les écrans.
- Relier les données de classe aux documents de suivi.
- Prévoir les erreurs de saisie, la sauvegarde et les retours en arrière.

Journal de mise en ligne relu le 30 décembre 2026. Captures du même jour, prises sur une copie locale avec 24 élèves inventés.

## Visuels

![La saisie des ceintures, une couleur par niveau. Capture du 30 décembre 2026, élèves inventés.](/assets/proof/educool-v2/saisie-20261230.webp)

![Le livret d'un élève inventé. Les tableaux se remplissent à partir de la saisie, sans recopie. Capture du 30 décembre 2026.](/assets/proof/educool-v2/livret-20261230.webp)

![L'onglet des appréciations : la grille à cocher, puis le texte de l'enseignante. Capture du 30 décembre 2026, élève inventé.](/assets/proof/educool-v2/appreciations-20261230.webp)

![La liste de la classe sur un téléphone. Capture du 30 décembre 2026, élèves inventés.](/assets/proof/educool-v2/mobile-20261230.webp)

![Un décor de la version pour les autres classes. Image faite avec une IA. Je garde les écrans pour la sortie.](/assets/proof/educool-v2/autres-classes-decor-20261231.webp)


## Résultats vérifiés

- Une interface de travail qui réunit le suivi des élèves et la préparation des livrets.
- Version mise en ligne le 29 décembre 2026, avec une sauvegarde de la base juste avant.

## Limites

- Les captures du 30 décembre 2026 viennent d'une copie locale remplie d'élèves inventés, jamais de la vraie classe.
- Une seule classe s'en sert. Les contenus des fiches doivent encore être relus par l'enseignante.
- Aucun gain de temps ni bénéfice pédagogique chiffré n'est revendiqué.
- Le lien avec Cool Bank V5 est prêt en copie locale, mais éteint.
- La version pour les autres classes n'est pas publiée. Elle ne contient aucune donnée de la classe d'origine.

## Liens

- [Étude de cas](/projets/educool-v2)
- [Application à accès réservé](https://educool-v2.vercel.app)
- [Projet distinct : Cool Bank](/projets/educool-la-herse)
