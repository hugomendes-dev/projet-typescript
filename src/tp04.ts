class Departement {
    code: string = "";
    nom: string = "";
}

class Ville {
    nom: string = "";
    population: number = 0;
    departement: Departement = new Departement();
}

let herault = new Departement();
herault.code = "34";
herault.nom = "Hérault";

let montpellier = new Ville();
montpellier.nom = "Montpellier";
montpellier.population = 300000;
montpellier.departement = herault;

console.log(montpellier);