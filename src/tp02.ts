type Ville = { nom: string, population: number };

function isVille(v: unknown): v is Ville {
    return typeof v === "object"
        && v !== null
        && "nom" in v
        && typeof v.nom === "string"
        && "population" in v
        && typeof v.population === "number";
}

let v: unknown;
v = { nom: "Montpellier", population: 300000 };

if (isVille(v)) {
    console.log(v.nom, v.population);
}