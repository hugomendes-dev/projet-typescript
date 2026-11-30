class Departement {
    constructor(public code: string, public nom: string) {}

    afficher(): void {
        console.log(this.code + " " + this.nom.toUpperCase());
    }

    setCode(code: string): void {
        this.code = code;
    }

    getCode(): string {
        return this.code;
    }

    setNom(nom: string): void {
        this.nom = nom;
    }

    getNom(): string {
        return this.nom;
    }
}

class Ville {
    constructor(public nom: string, public population: number, public departement: Departement) {}
}

let herault = new Departement("34", "Hérault");

herault.afficher();

herault.setCode("30");
herault.setNom("Gard");

console.log(herault.getCode());
console.log(herault.getNom());

herault.afficher();