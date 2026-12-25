import type { Tri } from "./types";
import type { Produit } from "./types";

const formateur = new Intl.NumberFormat("fr-SN", { style: "currency", currency: "xof" });

export function formatPrix(montant: number): string {
    return formateur.format(montant);
}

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
}

export function estTri(valeur: string): valeur is Tri {
    return valeur === "aucun" || valeur === "prix-croissant" || valeur === "prix-decroissant" || valeur === "nom";
}