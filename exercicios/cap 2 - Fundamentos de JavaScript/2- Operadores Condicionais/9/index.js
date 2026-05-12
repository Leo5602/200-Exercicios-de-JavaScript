/*
Exercício 17: Escreva um programa que determina se um número é par ou
ímpar.
*/

let n_entrada, n;

n_entrada = prompt("Digite o número: \n");
n = parseFloat(n_entrada);

if (n % 2 == 0){
    alert("Este número é par.");
} else{
    alert("Este número é impar")
}