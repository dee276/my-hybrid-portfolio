# Dudley Orestil — Hybrid Engineering Portfolio

Portfolio professionnel présentant un parcours à l’intersection de l’automatisation
industrielle, du logiciel, de la simulation scientifique, des données et du cloud-native.

## Ce que le site présente

- une sélection de projets avec leur état réel : complété, actif ou en apprentissage;
- une matrice qui distingue les compétences pratiquées et démontrées, celles en développement actif et les objectifs professionnels;
- le parcours en génie physique, systèmes informatiques, opérations et GPA à l’ÉTS;
- une section Auteur consacrée aux manuels techniques;
- le manuel **GRAFCET et GEMMA — Manuel d’apprentissage**, terminé en décembre 2026, en 89 pages, pour les étudiants de première et deuxième année et les stagiaires.

Les statuts affichés reposent sur des projets, dépôts, laboratoires et formations vérifiables;
ils ne constituent pas une déclaration de maîtrise générale. Le manuel n’est pas distribué
depuis ce site.

## Stack

- Angular 20 et TypeScript;
- composants standalone et signals;
- rendu SSR/prérendu;
- tests Jasmine/Karma en mode zoneless;
- validation continue avec GitHub Actions.

## Développement local

```bash
npm ci
npm start
```

Le site est disponible à `http://localhost:4200`.

## Validation

```bash
npm run build
npm run test:ci
```

## Structure

```text
src/app/core/       modèles et services de données
src/app/features/   accueil, parcours, compétences, projets et auteur
src/app/shared/     en-tête et pied de page
```

## Auteur

Dudley Orestil — Montréal, Québec

[GitHub](https://github.com/dee276)
