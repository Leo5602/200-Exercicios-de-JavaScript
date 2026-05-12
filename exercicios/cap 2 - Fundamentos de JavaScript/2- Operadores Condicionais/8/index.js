/*
Exercício 16: Escreva um programa que determina o maior entre três
números.
*/

let n1_entrada,n1, n2_entrada, n2, n3_entrada, n3, maior;

n1_entrada = prompt("digite o primeiro número: \n");
n1 = parseFloat(n1_entrada);

n2_entrada = prompt("digite o segundo número: \n");
n2 = parseFloat(n2_entrada);

n3_entrada = prompt("digite o terceiro número: \n");
n3 = parseFloat(n3_entrada);

if(n1 > n2){
    if(n1 > n3){
        alert("entre " + n1 + ", " + n2 + " e " + n3 + ":\n " + n1 + " é maior")
    }
} else if(n2 > n1){
    if(n2>n3){
        alert("entre " + n1 + ", " + n2 + " e " + n3 + ":\n " + n2 + " é maior")
    }
}if(n3 > n1){
    if(n3 > n2){
        alert("entre " + n1 + ", " + n2 + " e " + n3 + ":\n " + n3 + " é maior")
    }
}