import { formatPrix } from "./outils";
import type { LignePanier, Produit } from "./types";
import type { Resume } from "./types";

export function ajouterAuPanier(panier: LignePanier[], produit: Produit): LignePanier[] {
    if(quantiteDans(panier, produit.id) >= produit.stock) {     //Vérifier si la quantité dépasse le stock ?
        return panier;
    }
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

//Etpae 12: Respecter le stock
export function quantiteDans(panier: LignePanier[], idProduit: number): number {
    const ligne = panier.find((p) => p.produit.id === idProduit);       //find; renvoie le premier élément qui convient
    if(!ligne) {
        return 0;
    }
    return ligne.quantite;
}

//Etape 13
export function changerQuantite(panier: LignePanier[], idProduit: number, ecart: number): LignePanier[] {
    return panier
    .map((ligne) => ligne.produit.id === idProduit ? {...ligne, quantite: Math.min(ligne.quantite + ecart, ligne.produit.stock)}: ligne)    //map, on change la quantité sans dépasser le stock
    .filter((ligne) => ligne.quantite > 0);
}

//Etape 15
export const CODE_PROMO = "TERANGA10";
export const TAUX_REMISE = 0.1;
export const SEUIL_LIVRAISON = 30000;
export const FRAIS_LIVRAISON = 2000;

export function codeValide(code: string): boolean {
    return code.trim().toUpperCase() === CODE_PROMO;    //Supprimer les espaces et convertir en majuscule avant de comparer
}

export function resumeCommande(panier: LignePanier[], code: string): Resume {
    const sousTotal = totalPanier(panier);
    const remise = codeValide(code) ? Math.round(sousTotal * TAUX_REMISE): 0;       // Si code valide : on calcule 10 %. Sinon : 0
    const apresRemise = sousTotal - remise;
    const livraison = panier.length === 0 || apresRemise >= SEUIL_LIVRAISON ? 0: FRAIS_LIVRAISON;   // Gratuite si panier vide OU seuil est atteint

    // return {sousTotal, remise, livraison, total: apresRemise + livraison}; ou 
    return {sousTotal: sousTotal, remise: remise, livraison: livraison, total: apresRemise + livraison};
}