class Departement {
    constructor(public code: string, public nom: string) {}
}

class Ville {
    constructor(public nom: string, public population: number, public departement: Departement) {}
}

let herault = new Departement("34", "Hérault");
let montpellier = new Ville("Montpellier", 300000, herault);

console.log(montpellier);