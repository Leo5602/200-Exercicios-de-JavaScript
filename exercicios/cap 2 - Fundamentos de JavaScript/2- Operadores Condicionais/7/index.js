/*
Exercício 15: Escreva um programa que verifica se uma palavra é um
palíndromo.
*/

let palavra_entrada, palavra, nova_palavra_entrada, nova_palavra, palindromo;

palavra_entrada = prompt("Digite a palavra: \n");
palavra = palavra_entrada.toString();

for(i = 0, nova_palavra_entrada = "";i < palavra.length; i++){
    nova_palavra_entrada += palavra[palavra.length - (i+1)];
}

nova_palavra = nova_palavra_entrada.toString();

if (nova_palavra == palavra){
    palindromo = alert(palavra + " == " + nova_palavra + "\nÉ um palíndromo.");
} else {
    palindromo = alert(palavra + " !== " + nova_palavra + "\nNão é um palíndromo.");
}