/*
Exercício 49: Escreva uma função que aceite três números como
argumentos e retorne o maior deles.
*/

let num1,num2,num3;


num1 = parseFloat(prompt("insira o primeiro número: \n\n"));
num2 = parseFloat(prompt("insira o segundo número: \n\n"));
num3 = parseFloat(prompt("insira o terceiro número: \n\n"));

function maior(n1,n2,n3){
    if(n1 > n2 && n1 > n3){
            return n1;
    } else if( n2 > n1 && n2 > n3){
            return n2
    } else if (n3 > n1 && n3 > n2){
            return n3;
        }
}

alert("entre " + num1 + ", " + num2 + " e "+ num3 + ":   " + maior(num1, num2, num3) + " é maior.");