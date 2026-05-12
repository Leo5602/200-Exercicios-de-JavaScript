/*
Exercício 12: Escreva um programa que verifica a situação de um estudante
de acordo com sua média final.

Descrição: Neste exercício, você vai criar uma função que recebe a média final de um
estudante e verifica sua situação, se aprovado (média igual ou superior a 7), se em
recuperação (média entre 5 e 6.9) ou se reprovado (média abaixo de 5).
*/

const entrada_media_final = prompt("Digite a média final do estudante: \n");
const media_final = parseFloat(entrada_media_final);

if (media_final >= 7) {
    alert("Aprovado!");
} else if (media_final >= 5 && media_final <= 6.9) {
    alert("Em recuperação!");
} else {
    alert("Reprovado!");
}

