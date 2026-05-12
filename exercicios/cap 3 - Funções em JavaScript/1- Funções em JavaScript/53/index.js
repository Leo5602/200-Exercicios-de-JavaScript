/*
Exercício 53: Escreva uma função que verifique se um número é primo.

Descrição: Um número é primo se for maior do que 1 e tiver apenas dois divisores
distintos: 1 e ele mesmo. Neste exercício, você deve escrever uma função que recebe um
número e retorna true se o número for primo e false caso contrário.
*/

let num_entry;

num_entry = parseInt(prompt("Digite o número: \n"));

let ver_primo = function (n){

    let primo

        if (num_entry < 2){
           return primo = false
        } else if (num_entry == 2){
            return primo = true
        }

    for(i=2; i < num_entry; i++){
        if(num_entry % i == 0){
            primo = false
        }
        else{
            primo = true
        }
    }
    return primo
}

if(ver_primo(num_entry) == true){
    alert(num_entry + " é primo.")
} else{
    alert(num_entry + " não é primo")
}