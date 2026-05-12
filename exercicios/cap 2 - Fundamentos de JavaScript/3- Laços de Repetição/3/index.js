/*
Exercício 26: Usando um laço do-while, imprima todos os números ímpares
de 1 a 20.
*/
let n, res;

n = 1;
res = "";

do{
    if(n % 2 !== 0){
        res += "\n" + n;
    }

    n++
} while(n <= 20);

alert(res)