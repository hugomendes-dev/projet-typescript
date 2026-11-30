"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Departement {
    code;
    nom;
    constructor(code, nom) {
        this.code = code;
        this.nom = nom;
    }
}
class Ville {
    nom;
    population;
    departement;
    constructor(nom, population, departement) {
        this.nom = nom;
        this.population = population;
        this.departement = departement;
    }
}
let herault = new Departement("34", "Hérault");
let montpellier = new Ville("Montpellier", 300000, herault);
console.log(montpellier);
//# sourceMappingURL=tp04.js.map