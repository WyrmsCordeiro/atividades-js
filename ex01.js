const entrada = require("readline-sync");
let salario = entrada.questionFloat("Salario: ");
let abono = entrada.questionFloat("Abono: ");


let novoSalario = salario + abono;
console.log("O novo salario: ", novoSalario);
