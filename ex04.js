const entrada = require("readline-sync");

let n1 = entrada.questionFloat("Numero1: ");
let n2 = entrada.questionFloat("Numero2: ");
let n3 = entrada.questionFloat("Numero3: ");
let n4 = entrada.questionFloat("Numero4: ");

let calculo =  (n1 * n2) - (n3 * n4);
console.log("Calculo: ", calculo);