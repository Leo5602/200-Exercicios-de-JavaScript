/*
Exercício 48: Escreva uma função que aceite um número como argumento
e retorne se ele é par ou ímpar.
*/

let num = parseFloat(prompt("Insira o número: \n\n"));

function parouimpar(n) {
  if (n % 2 == 0) {
    return "par";
  } else {
    return "impar";
  }
}
console.log("oi");
alert(num + " é: " + parouimpar(num));
