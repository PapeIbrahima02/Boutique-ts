import type { LignePanier, Produit } from "./types";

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