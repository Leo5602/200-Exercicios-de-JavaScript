/*
Exercício 46: Escreva uma função que aceite dois números como
argumentos e retorne sua soma.
*/
let num1, num2;
    
    num1 = parseFloat(prompt("Insira o primeiro número: \n\n"));
    num2 = parseFloat(prompt("Insira o segundo número: \n\n"));

function soma(n1, n2){
    return(n1 + n2);
}

alert( num1 + "+" + num2+ " = "+ soma(num1, num2));