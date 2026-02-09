//Exercício 1: O Cupom de Desconto

/* if (true) {
    let desconto = 10;
}
console.log(desconto); 
*/
//Resposta: O console não irá mostrar o valor do desconto, pois a váriavel "desconto" não foi declarada antes do bloco if.
//Arrumando o código:

let desconto;

if (true) {
    desconto = 10;
}
console.log(desconto); 


//Exercício 2: Escopo de Função vs. Global
let unidade = "São Paulo";

function alterarUnidade() {
    let unidade = "SBC";
    console.log("Dentro da função:", unidade);
}
alterarUnidade();
console.log("Fora da função:", unidade);

//Exercício 3: O Erro do Sensor de Temperatura
/*function verificarClima(temp) {
    if (temp > 30) {
        let mensagem = "Alerta: Temperatura Alta!";
    } else {
        let mensagem = "Temperatura Normal.";
    }
    console.log(mensagem);  Erro aqui!
}
verificarClima(32);
*/
//Correção:
let mensagem;
function verificarClima(temp) {
    if (temp > 30) {
         mensagem = "Alerta: Temperatura Alta!";
    } else {
         mensagem = "Temperatura Normal.";
    }
    console.log(mensagem);  
}
verificarClima(32);

//Exercício 4: Vazamento de Memória
/*
for (var i = 0; i < 5; i++) {
    // processando...
}
console.log("O valor final de i é: " + i);
*/
//Correção:
let i;
for (i = 0; i < 5; i++) {
    console.log("Processando: " + i);
}
console.log("O valor final de i é: " + i);

//Exercício 5: O Desafio do Hoisting
/*console.log(setor);
var setor = "Manutenção";

console.log(maquina);
let maquina = "Torno CNC";
*/
//Correção:
let maquina = "Torno CNC";
console.log(`maquina: ${maquina}`);
var setor = "Manutenção";
console.log(`setor: ${setor}`);
