import { catalogue } from "./catalogue";
import { quantiteDans } from "./panier";
import type { Tri } from "./types";
import type { Produit } from "./types";
import type { LignePanier } from "./types";

const formateur = new Intl.NumberFormat("fr-SN", { style: "currency", currency: "xof" });

export function formatPrix(montant: number): string {
    return formateur.format(montant);
};

//Etape 14 : Trier le catalogue
export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
    switch (tri) {
        case "aucun":
            return produits;
        case "prix-croissant":
            return produits.toSorted((a, b) => a.prix - b.prix);             //Trier par ordre croissant
        case "prix-decroissant":
            return produits.toSorted((a, b) => b.prix - a.prix);             //Trier par ordre décroissant
        case "nom":
            return produits.toSorted((a, b) => a.nom.localeCompare(b.nom));      //Trier les nom par ordre croissant
    }
};

export function estTri(valeur: string): valeur is Tri {
    return valeur === "aucun" || valeur === "prix-croissant" || valeur === "prix-decroissant" || valeur === "nom";
};

//Etape 16
export function panierVersTexte(panier: LignePanier[]): string {
    const simple = panier.map((ligne) => ({id: ligne.produit.id, quantite: ligne.quantite}));
    return JSON.stringify(simple);
};

export function texteVersPanier(texte: string | null, catalogue: Produit[]): LignePanier[] {
    if (texte === null) return [];

    let donnees : unknown;
    try{
        donnees = JSON.parse(texte);
    } catch{
        return [];
    }
    if (!Array.isArray(donnees)) return [];

    const panier: LignePanier[] = [];
    for (const element of donnees as unknown[]) {
        if (typeof element !== "object" || element === null) continue;
        if (!("id" in element) || !("quantite" in element)) continue;
        const { id, quantite} = element;
        if (typeof quantite !== "number" || !Number.isInteger(quantite) || quantite < 1) continue;

        const produit = catalogue.find((p) => p.id === id);
        if (!produit || produit.stock === 0 || panier.some((ligne) => ligne.produit.id === id)) continue;

        panier.push({ produit, quantite: Math.min(quantite, produit.stock) });
    }
    
    return panier;
} 