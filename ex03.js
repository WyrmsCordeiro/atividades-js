const entrada = require("readline-sync");

let salarioBruto = entrada.questionFloat("Salario Bruto: ");
let adicionalNoturno = entrada.questionFloat("Adicional Noturno: ");
let horasExtras = entrada.questionFloat("Horas Extras: ");
let descontos = entrada.questionFloat("Descontos: ");

let valorLiquido = salarioBruto + adicionalNoturno + (horasExtras * 5) - descontos;
console.log("Salario liquido: ", valorLiquido);
