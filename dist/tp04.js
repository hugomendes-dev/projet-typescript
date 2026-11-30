"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Departement {
    code = "";
    nom = "";
}
class Ville {
    nom = "";
    population = 0;
    departement = new Departement();
}
let herault = new Departement();
herault.code = "34";
herault.nom = "Hérault";
let montpellier = new Ville();
montpellier.nom = "Montpellier";
montpellier.population = 300000;
montpellier.departement = herault;
console.log(montpellier);
//# sourceMappingURL=tp04.js.map