/*
Exercício 10: Escreva um programa que recebe duas notas de um aluno,
calcula a média e imprime se o aluno foi aprovado ou reprovado
(considerando que a média para aprovação é 7).
*/

const entrada_nota_1 = prompt("insira a primeira nota do aluno: \n");
const nota_1 = parseFloat(entrada_nota_1);
const entrada_nota_2 = prompt("insira a segunda nota do aluno: \n");
const nota_2 = parseFloat(entrada_nota_2);

const media = (nota_1 + nota_2) / 2;

if (media >= 7) {
    alert("aprovado!");
} else {
    alert("Reprovado!");
}