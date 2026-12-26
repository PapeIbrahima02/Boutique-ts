import { catalogue } from "./catalogue";
import { formatPrix, panierVersTexte, trierProduits } from "./outils";
import { ajouterAuPanier, codeValide, nombreArticles, resumeCommande, retirerDuPanier, totalPanier } from "./panier";
import "./style.css"
import type { LignePanier, Produit } from "./types";
import { quantiteDans } from "./panier";
import { changerQuantite } from "./panier";
import type { Tri } from "./types";
import { estTri } from "./outils";
import { texteVersPanier } from "./outils";

// 1. Récupérer les éléments de la page. querySelector peut renvoyer null : on vérifie une fois pour toutes.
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
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
const paragrapheVide = trouver<HTMLElement>("#panier-vide");
const btnVider = trouver<HTMLButtonElement>("#btn-vide");
const choixTri = trouver<HTMLSelectElement>("#tri");
const formulaire = trouver<HTMLFormElement>("#form-promo");
const champ = trouver<HTMLInputElement>("#code");
const zoneMessage = trouver<HTMLElement>("#message-promo")
const zoneSousTotal = trouver<HTMLElement>("#sous-total");
const zoneRemise = trouver<HTMLElement>("#remise");
const zoneLivraison = trouver<HTMLElement>("#livraison");

// 2. L'état de l'application : le contenu du panier
let panier: LignePanier[] = texteVersPanier(localStorage.getItem("boutique-panier"), catalogue);

let code = "";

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
    const reste = produit.stock - quantiteDans(panier, produit.id);
    const ligneStock = document.createElement("p");
    if(produit.stock === 0){
        ligneStock.textContent = "Rupture de stock";
        btn.textContent = "Épuisé";
        btn.disabled = true;
    }
    else if(reste === 0){
        ligneStock.textContent = "Tout le stock est dans votre panier";
        btn.textContent = "Stock atteind";
        btn.disabled = true;
    }
    else if(reste <= 3){
        ligneStock.textContent = `Plus que ${reste} disponible(s)`;
    }
    else{
        ligneStock.textContent = `En stock : ${reste}`;
    }
    carte.append(titre, prix, ligneStock, btn);
    btn.addEventListener("click", () => {
        panier = ajouterAuPanier(panier, produit);
        afficherPanier();
    })

    return carte;
}

function produitAffiches(): Produit[] {
    const texte = champRecherche.value.trim().toLowerCase();
    const categorie = filtreCategorie.value;
    return catalogue.filter((p) => {
        const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
        const bonNon = p.nom.toLowerCase().includes(texte);
        return bonneCategorie && bonNon;
    })
}

function afficheCatalogue(): void {     //void renvoie rien
    const produits = trierProduits(produitAffiches(), tri)
    if(produits.length === 0) {
        zoneCatalogue.textContent = "Aucun produit ne correspond à votre recherche.";
        return;
    }
    zoneCatalogue.replaceChildren(...produits.map(creerCarte));
}

// 4. Le panier / Etape 13 (+ et -)
function creerLignePanier(ligne: LignePanier): HTMLLIElement {
    const btnMoyen = document.createElement("button");
    btnMoyen.type = "button";
    btnMoyen.textContent = "-";
    const quantite = document.createElement("span");
    quantite.textContent = String(ligne.quantite);
    const btnPlus = document.createElement("button");
    btnPlus.type = "button";
    btnPlus.textContent = "+";
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Retirer";
    li.append(btnMoyen, quantite, btnPlus, `${ligne.produit.nom} : ${formatPrix(ligne.produit.prix * ligne.quantite)}`, btn);

    btnMoyen.addEventListener("click", () => {
        panier = changerQuantite(panier, ligne.produit.id, -1);     //On change la quantité de -1
        afficherPanier();
    })

    btnPlus.disabled = ligne.quantite >= ligne.produit.stock;       //Si quantité > au stoch, on grise le btn

    btnPlus.addEventListener("click", () => {
        panier = changerQuantite(panier, ligne.produit.id, 1);       //On change la quantité de +1
        afficherPanier();
    })

    btn.addEventListener("click", () => {
        panier = retirerDuPanier(panier, ligne.produit.id)
        afficherPanier();
    })

    return li;
}

function afficherPanier(): void {
    listePanier.replaceChildren(...panier.map(creerLignePanier));
    const resume = resumeCommande(panier, code);
    zoneSousTotal.textContent = formatPrix(resume.sousTotal);
    zoneRemise.textContent = String(resume.remise);
    zoneLivraison.textContent = resume.livraison === 0 ? "Offerte": String(resume.livraison);
    zoneTotal.textContent = String(resume.total);
    compteur.textContent = String(nombreArticles(panier));
    paragrapheVide.hidden = panier.length !== 0;    //.hidden = false, on affiche / = true, on cahe
    btnVider.disabled = panier.length === 0;        //.disable = true, on grise le bouton
    afficheCatalogue();     //affiche le catalogue à chaque changement du panier

    localStorage.setItem("Boutique-panier", panierVersTexte(panier));
}

// 5. Les filtres : on réaffiche le catalogue à chaque saisie ou changement de catégorie
champRecherche.addEventListener("input", afficheCatalogue);
filtreCategorie.addEventListener("change", afficheCatalogue);

btnVider.addEventListener("click", () => {
    if(confirm("Vider le panier ?")) {
        panier = [];        //On modifie le panier à un tab vide
        afficherPanier();
    }
});

//Etape 14 : Trier le catalogue
let tri : Tri = "aucun";
choixTri.addEventListener("change", () => {
    if(estTri(choixTri.value)){
        tri = choixTri.value;
        afficheCatalogue();
    }
});

//Etape 15: L'envoi du formulaire
formulaire.addEventListener("submit", (e) => {
    e.preventDefault();
    code = champ.value;     // empêche la page de se recharger
    zoneMessage.textContent = codeValide(code) ? "Code TERANGA10 appliqué : 10% de remise.": "Code inconnu !";

    afficherPanier();       // Mettre la page à jour
})

afficherPanier();