/*
Exercício 18: Escreva um programa que verifica se uma pessoa pode dirigir
com base na idade.
*/

let idade_pessoa_entrada, idade_pessoa;

idade_pessoa_entrada = prompt("qual a idade da pessoa?");
idade_pessoa = parseInt(idade_pessoa_entrada);

if(idade_pessoa >= 18){
    alert("Pode dirigir!");
} else {
    alert("Não pode dirigir");
}