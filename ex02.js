const entrada = require("readline-sync");
let nota1 = entrada.questionFloat("Qual a primeira nota?: ");

let nota2 = entrada.questionFloat("Qual a segunda nota?: ");

let nota3 = entrada.questionFloat("Qual a terceira nota?: ");

let nota4 = entrada.questionFloat("Qual a quarta nota?: ");

let media = (nota1 + nota2 + nota3 + nota4) / 4;
console.log("A media das notas foi: ", media);