/*
Exercício 51: Escreva uma função que calcule o fatorial de um número.
*/

let number;

number = parseInt(prompt("Digite o número: \n"));

let fatorial = function(n){
    if (n == 0 || n == 1) {
        return 1
    } else {
        return  n * fatorial(n-1)
    }
}

alert("!" + number + "= " + fatorial(number))