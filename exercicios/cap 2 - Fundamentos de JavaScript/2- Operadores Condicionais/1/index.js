/*
Exercício 9: Escreva um programa que recebe um número e verifica se ele
é positivo, negativo ou zero.
*/

const entrada_numero = prompt("Digite um número abaixo:\n");
const numero = parseInt(entrada_numero);

if (numero > 0) {
    console.log("Este número é positivo");
} else if (numero < 0) {
    console.log("Este número é negativo.");
} else {
    console.log("Este número é zero.");
}

/*

switch (numero) {
    case numero > 0:
        console.log("Este número é positivo");
        break
    case numero < 0:
        console.log("Este número é negativo.");
        break
    default:
        console.log("Este número é zero.");
}
        
Por que desta forma não dá certo?

R:
O código não funciona porque o switch no JavaScript exige valores constantes literais nos case,
não expressões booleanas como numero > 0. A sintaxe case numero > 0: é inválida. O switch compara
o valor da expressão principal (numero) com valores fixos nos case usando igualdade estrita (===).
Expressões dinâmicas como numero > 0 sempre avaliam para true ou false, mas não podem ser usadas
dessa forma.​
*/