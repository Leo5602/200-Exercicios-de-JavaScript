/*
Exercício 29: Usando um laço do-while, imprima todos os números pares de
1 a 100.
*/

let i,res;

i = 1
res = "";

do{
    if( i % 2 == 0){
        res += i + "\n";
    }

    i++
}while(i <= 100);

alert(res);