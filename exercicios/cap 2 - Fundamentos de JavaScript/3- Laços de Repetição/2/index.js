/*
Exercício 25: Usando um laço while, imprima os números de 10 a 1 (em
ordem decrescente).
*/
let n, res;

res = "";

n = 10;
res += n + "\n"

while(n > 1){

    res += n - 1 + '\n';
    n--;
}

alert(res)