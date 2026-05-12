/*
Exercício 14: Escreva um programa que verifica se um ano é bissexto.
*/

const entrada_ano = prompt("digite o ano a ser analisado: \n");
const ano = parseInt(entrada_ano);

const ano_divisivel = ano % 4;

switch (ano_divisivel) {
    case 0:
        alert("É um ano bissexto!");
        break
    default:
        alert("não é um ano bissexto!");
}