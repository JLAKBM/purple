# Purple - Jeu de Cartes Angular 20

Une application web complète du jeu de cartes "Purple" développée avec Angular 20.

## Caractéristiques

- **Angular 20** avec les dernières fonctionnalités (Signals, Standalone Components)
- **Architecture moderne** avec services réactifs
- **Animations fluides** pour une expérience de jeu immersive
- **Gestion d'état** avec Angular Signals
- **Système de prédictions personnalisées** entièrement configurable
- **Statistiques en temps réel** et classement des joueurs
- **Design responsive** adapté mobile et desktop

## Technologies Utilisées

- Angular 20.3
- TypeScript 5.9
- RxJS 7.8
- Angular Animations
- SCSS pour le styling

## Installation

```bash
npm install
```

## Lancement du Projet

### Mode Développement

```bash
npm start
```

L'application sera disponible sur [http://localhost:4200](http://localhost:4200)

### Build de Production

```bash
npm run build
```

Les fichiers de build seront dans le dossier `dist/purple`

## Structure du Projet

```
src/app/
├── core/                      # Services métier et modèles
│   ├── models/                # Modèles de données TypeScript
│   ├── services/              # Services avec Signals
│   ├── guards/                # Guards de navigation
│   └── utils/                 # Utilitaires
├── features/                  # Modules fonctionnels
│   ├── setup/                 # Configuration du jeu
│   ├── game/                  # Jeu principal
│   └── custom-prediction/     # Création de prédictions personnalisées
└── shared/                    # Composants réutilisables
    ├── components/            # Composants partagés
    ├── directives/            # Directives
    ├── pipes/                 # Pipes
    └── animations/            # Animations
```

## Règles du Jeu

Purple est un jeu de cartes multijoueur où les joueurs font des prédictions sur les cartes qu'ils vont tirer.

### Prédictions Standard

- **ROUGE/NOIR** : Prédire la couleur de la carte
- **PLUS/MOINS** : Comparer avec la dernière carte tirée
- **SIGNE SPÉCIFIQUE** : Prédire le signe exact (Cœur, Trèfle, etc.)
- **VALEUR SPÉCIFIQUE** : Prédire la valeur exacte
- **CARTE EXACTE** : Prédire exactement quelle carte sera tirée
- **PURPLE** : Tirer N×2 cartes avec exactement N rouges et N noires

### Prédictions Personnalisées

Les joueurs peuvent créer leurs propres prédictions avec des conditions complexes !

## Fonctionnalités Angular 20

Le projet utilise toutes les fonctionnalités modernes d'Angular 20 :

- **Signals** pour la gestion d'état réactive
- **Computed signals** pour les valeurs dérivées
- **Effect** pour les effets de bord
- **Standalone components** (pas de NgModules)
- **Inject function** au lieu de constructor injection
- **Control flow syntax** (@if, @for, @switch)
- **Signal inputs/outputs**

## Développement

### Commandes Utiles

```bash
# Lancer le serveur de développement
npm start

# Lancer les tests
npm test

# Build de production
npm run build
```

## Generated with Angular CLI

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.6.
