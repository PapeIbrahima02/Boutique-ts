import { formatPrix } from "./outils";
import "./style.css"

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


