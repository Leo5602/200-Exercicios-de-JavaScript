/*
Exercício 13: Escreva um programa que calcula o IMC (Índice de Massa
Corporal) de uma pessoa e imprime uma mensagem indicando se a pessoa
está abaixo do peso, com peso normal, com sobrepeso ou obesa.

Obs: IMC = peso/altura²

Descrição: Nesse exercício, você vai criar uma função que recebe o peso (em kg) e a
altura (em m) de uma pessoa, calcula o IMC e verifica em qual faixa o valor se encaixa.
As faixas são: abaixo do peso (IMC < 18.5), normal (18.5 ≤ IMC < 25), sobrepeso (25 ≤
IMC < 30) e obesidade (IMC ≥ 30).

*/

const entrada_peso = prompt("Insira seu peso (em Kg): \n");
const peso = parseFloat(entrada_peso);

const entrada_altura = prompt("Insira sua altura (em m): \n");
const altura = parseFloat(entrada_altura);

const IMC = peso / (altura * altura);

if (IMC < 18.5) {
    alert("abaixo do peso!");
} else if (IMC >= 18.5 && IMC < 25) {
    alert("peso normal!");
} else if (IMC >= 25 && IMC < 30) {
    alert("Sobrepeso!");
} else {
    alert("Obesidade!");
}