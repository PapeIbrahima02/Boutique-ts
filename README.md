# boutique-ts

Mini-boutique en ligne écrite en TypeScript avec Vite, sans bibliothèque d'interface.
Projet du cours « Développement front React avec TypeScript ».

## Installation et lancement

Prérequis : Node.js.

```bash
npm install
npm run dev
```

Ouvrez ensuite l'adresse affichée dans le terminal.

Pour vérifier les types et construire la version finale :

```bash
npm run build
```

## Partie 1 : la boutique de base

- Catalogue de produits avec les prix en francs CFA
- Recherche par nom et filtre par catégorie, combinables
- Ajout et retrait d'articles dans le panier
- Calcul du total et du nombre d'articles
- Bouton « Épuisé » désactivé pour les produits sans stock

## Partie 2 : la boutique enrichie

- Message de panier vide et bouton « Vider le panier » avec confirmation
- Respect du stock et affichage des quantités disponibles
- Boutons + et - pour modifier les quantités
- Tri par prix ou par nom
- Sous-total, remise, livraison et total
- Livraison à 2 000 F CFA, offerte dès 30 000 F CFA après remise
- Panier conservé après rechargement de la page

## Code promo pour tester

`TERANGA10` : 10 % de remise sur le sous-total.

## Organisation du code

| Fichier | Rôle |
|---|---|
| `src/types.ts` | Types des données |
| `src/catalogue.ts` | Liste des produits |
| `src/panier.ts` | Règles et calculs du panier |
| `src/outils.ts` | Prix, tri et sauvegarde |
| `src/main.ts` | Lecture de la page et affichage |# boutique-ts