/*
Exercício 11: Escreva um programa que verifica se uma pessoa pode votar
com base na idade.
*/

const entrada_idade = prompt("Digite sua idade: \n");
const idade = parseInt(entrada_idade);

if (idade >= 18) {
    alert("Você já pode votar!");
} else {
    alert("Você ainda é menor de idade!");
}