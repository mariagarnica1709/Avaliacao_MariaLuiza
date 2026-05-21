let insumo = prompt("informe o insumo:");
let quantidadeInsumo = parseInt(prompt(`Digite a quantidade atual de ${insumo} em estoque:`));
let quantidadeMínima = parseInt(prompt("Digite a quantidade mínima necessária:"));
let comprar;

if(quantidadeInsumo - quantidadeMínima != 0){
    comprar = quantidadeMínima - quantidadeInsumo;
    alert(`Produto: ${insumo}\nQuanto falta: ${comprar}`);
}
else{
    alert(`Temos a quantidade mínima em estoque!`);
}
