import { catalogue } from "./catalogue";
import { formatPrix } from "./outils";
import "./style.css"
import type { Produit } from "./types";

function trouver<T extends HTMLElement>(selecteur: string): T {
    const element = document.querySelector<T>(selecteur);
    if (!element) {
        throw new Error(`Elément ${selecteur} introuviable : vérifiez index.html`);
    }
    return element;
}

const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const compteur = trouver<HTMLSpanElement>("#compteur");
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreSelect = trouver<HTMLSelectElement>("#filtre-categorie");


function creerCarte(produit: Produit): HTMLElement {
    const carte = document.createElement("article");
    carte.className = "carte";
    const titre = document.createElement("h3");
    titre.textContent = produit.nom;
    const prix = document.createElement("p");
    prix.className = "prix";
    prix.textContent = formatPrix(produit.prix);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Ajouter au panier";
    if (produit.stock === 0) {
        btn.textContent = "Épuisé";
        btn.disabled = true;
    } else if(produit.stock > 5) {
        const reste = document.createElement("p");
        reste.textContent = "Plus que 4 en stock";
        carte.append(reste);
    }
    carte.append(titre, prix, btn);
    return carte;
}

function afficheCatalogue(): void {     //void renvoie rien
    zoneCatalogue.replaceChildren(...catalogue.map(creerCarte));
}

afficheCatalogue();
