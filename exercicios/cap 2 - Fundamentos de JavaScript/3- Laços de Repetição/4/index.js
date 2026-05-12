/*
Exercício 27: Usando um laço for, imprima a tabuada de multiplicação do
número 5.
*/
let n, res;

n = 5;
res = "";

for(i = 1; i <= 10 ; i++){
    res += n * i  + "\n";
}

alert(res);