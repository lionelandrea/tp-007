// Création de la classe Commande
class Commande {
    article: string;
    nombre: number;
    prixUnitaire: number;

    // Constructeur
    constructor(article: string, nombre: number, prixUnitaire: number) {
        this.article = article;
        this.nombre = nombre;
        this.prixUnitaire = prixUnitaire;
    }

    // Méthode pour calculer le coût total
    calculerTotal(): number {
        return this.nombre * this.prixUnitaire;
    }
}

// Création de deux commandes
const commande1 = new Commande("Ordinateur", 2, 750);
const commande2 = new Commande("Clavier", 5, 25);

// Affichage des résultats
console.log("Commande 1 :", commande1.article);
console.log("Coût total :", commande1.calculerTotal(), "€");

console.log("Commande 2 :", commande2.article);
console.log("Coût total :", commande2.calculerTotal(), "€");