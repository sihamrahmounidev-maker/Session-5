let notes = [15, 12, 18, 11];

function calculerSomme(tableau){
    let somme = 0;
    for (let i = 0; i < tableau.length; i++) {
        somme = somme + tableau[i];
    }
    return somme;
}

function calculerMoyenne(tableau){
    let moyenne = calculerSomme(tableau) / tableau.length;
    return moyenne;
}

function trouverMaximum(tableau){
    let max = tableau[0];
    for (let i = 0; i < tableau.length; i++) {
        if(max < tableau[i]){
            max=tableau[i];
        }
    }
    return max;
}
let moyenne = calculerMoyenne(notes);
let noteMax = trouverMaximum(notes);

console.log("=== BILAN DE CLASSE ===");
console.log("Moyenne : "+ moyenne +"/20");
console.log("Meilleure note : " + noteMax + "/20");