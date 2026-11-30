"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Departement {
    code;
    nom;
    constructor(code, nom) {
        this.code = code;
        this.nom = nom;
    }
    afficher() {
        console.log(this.code + " " + this.nom.toUpperCase());
    }
    setCode(code) {
        this.code = code;
    }
    getCode() {
        return this.code;
    }
    setNom(nom) {
        this.nom = nom;
    }
    getNom() {
        return this.nom;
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
herault.afficher();
herault.setCode("30");
herault.setNom("Gard");
console.log(herault.getCode());
console.log(herault.getNom());
herault.afficher();
//# sourceMappingURL=tp06.js.map