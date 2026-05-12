/*
Exercício 6: Declare duas variáveis e atribua valores booleanos a elas. Use
os operadores lógicos AND, OR e NOT para realizar operações lógicas
entre as variáveis. Imprima os resultados.
*/

let verdadeiro, falso;

verdadeiro = true;
falso = false;

console.log(verdadeiro || verdadeiro);
console.log(verdadeiro||falso||!verdadeiro && falso && !falso);