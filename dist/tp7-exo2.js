"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Création de la classe Facture
class Facture {
    consommation;
    coutKwh;
    // Constructeur
    constructor(consommation, coutKwh) {
        this.consommation = consommation;
        this.coutKwh = coutKwh;
    }
    // Méthode pour calculer le montant de la facture
    calculerMontant() {
        return this.consommation * this.coutKwh;
    }
}
// Création de deux factures
const facture1 = new Facture(150, 0.25);
const facture2 = new Facture(300, 0.20);
// Affichage des résultats
console.log("Facture 1 :", facture1.calculerMontant(), "€");
console.log("Facture 2 :", facture2.calculerMontant(), "€");
//# sourceMappingURL=tp7-exo2.js.map