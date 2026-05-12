/*
Exercício 30: Usando um laço for, imprima todos os números primos de 1 a
100.
*/
let i, divisiveis;


for(i = 2; i <= 100; i++){
    for(divisiveis = 2; divisiveis < i; divisiveis++){
        if(i % divisiveis == 0){
            break
        }
        else{
            console.log(i)}
    }
} 