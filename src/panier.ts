import type { LignePanier, Produit } from "./types";

export function ajouterAuPanier(panier: LignePanier[], produit: Produit): LignePanier[] {
    const present = panier.some((ligne) => ligne.produit.id === produit.id);    //some, vérifie une condition
    if (!present) {
        return [...panier, { produit: produit, quantite: 1 }];
    }

    return panier.map((ligne) => ligne.produit.id === produit.id ? { ...ligne, quantite: ligne.quantite + 1 } : ligne);
}

export function retirerDuPanier(panier: LignePanier[], id: number): LignePanier[] {
    return panier.filter((ligne) => ligne.produit.id !== id);       //filter, garde ou filtre certains éléments
}

export function nombreArticles(panier: LignePanier[]): number {
    return panier.reduce((total, ligne) => total + ligne.quantite, 0);  //reduce, Calcule en une valeur
}

export function totalPanier(panier: LignePanier[]): number {
    return panier.reduce((total, ligne) => total + ligne.produit.prix * ligne.quantite, 0);
}

