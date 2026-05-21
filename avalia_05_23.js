let soma = 0;

for(i = 1; i <= 5; i++){
    let pecas = parseFloat(prompt("Digite a quantidade de peças produzidas no dia:"));
    soma += pecas
}

let media = soma / 5
alert(`A média diária de peças produzidas essa semana foi de ${media}`);
