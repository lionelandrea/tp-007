"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Création de la classe CalculMoyenne
class CalculMoyenne {
    // Tableau contenant des nombres
    nombres;
    // Constructeur
    constructor() {
        this.nombres = [];
    }
    // Méthode pour ajouter un nombre au tableau
    ajout(nombre) {
        this.nombres.push(nombre);
    }
    // Méthode pour calculer la moyenne
    calcul() {
        if (this.nombres.length === 0) {
            return 0;
        }
        const somme = this.nombres.reduce((total, nombre) => total + nombre, 0);
        return somme / this.nombres.length;
    }
}
// Création d'une instance
const moyenne = new CalculMoyenne();
// Ajout des nombres
moyenne.ajout(12);
moyenne.ajout(15);
moyenne.ajout(18);
moyenne.ajout(10);
// Affichage du tableau et de la moyenne
console.log("Nombres :", moyenne.nombres);
console.log("Moyenne :", moyenne.calcul());
//# sourceMappingURL=tp7-exo3.js.map