"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isVille(v) {
    return typeof v === "object"
        && v !== null
        && "nom" in v
        && typeof v.nom === "string"
        && "population" in v
        && typeof v.population === "number";
}
let v;
v = { nom: "Montpellier", population: 300000 };
if (isVille(v)) {
    console.log(v.nom, v.population);
}
//# sourceMappingURL=tp02.js.map