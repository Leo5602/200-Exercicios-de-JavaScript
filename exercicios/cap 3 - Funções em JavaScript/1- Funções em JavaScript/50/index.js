/*
Exercício 50: Escreva uma função que aceite uma string como argumento e
retorne a string invertida.
*/

let palavra, palavra__inversa;

palavra = prompt("digite sua palavra: \n\n").toString();

palavra__inversa = ""

function inverter(p){
    for (i = 0 ; i < p.length ; i++){
        palavra__inversa += p[(p.length - 1) - i];
    }
    
    return palavra__inversa.toString();
}

alert("Palavra normal: " + palavra + "\nPalavra inversa: " + inverter(palavra));