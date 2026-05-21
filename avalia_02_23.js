let idadeFuncionario = parseInt(prompt("Digite sua idade:"));
let certificacao = prompt("Informe se você possui certificação técnica de segurança (sim/não):").toLowerCase();

if(idadeFuncionario > 18 && certificacao == "sim"){
    alert("Liberado");
}
else if(idadeFuncionario > 18 && certificacao == "não"){
    alert("Você precisa ter a certificação para ter acesso a esta área");
}
else if(idadeFuncionario <= 18 && certificacao == "não"){
    alert("Você precisa ter mais de 18 anos e a certificação para ter acesso a esta área");
}
else if(idadeFuncionario <= 18){
    alert("Você precisa ter mais de 18 anos para ter acesso a esta área");
}
