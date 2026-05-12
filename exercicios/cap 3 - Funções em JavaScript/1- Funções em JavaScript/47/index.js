/*
Exercício 47: Escreva uma função que aceite um número como argumento
e retorne o seu quadrado.
*/

let num, pergunta;

num = parseFloat(prompt("Digite o número: \n\n"));

function aoquadrado(n){
    return n * n;
}

alert(num + "² = " + aoquadrado(num));