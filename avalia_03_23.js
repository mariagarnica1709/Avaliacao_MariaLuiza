let salarioBruto = parseFloat(prompt("Digite seu salário bruto:"));
let anosEmpresa = parseInt(prompt("Digite seus anos de empresa (em anos inteiros):"));

if(anosEmpresa > 5){
    let bonus = salarioBruto * 0.1;
    let salarioLiquido = salarioBruto + bonus;
    console.log(`Tempo de empresa: ${anosEmpresa}\nSalário bruto: ${salarioBruto}\nBônus: ${bonus}\nSalário líquido: ${salarioLiquido}`);
}
else if(anosEmpresa <= 5){
    let bonus = salarioBruto * 0.05;
    let salarioLiquido = salarioBruto + bonus;
    console.log(`Tempo de empresa: ${anosEmpresa}\nSalário bruto: ${salarioBruto}\nBônus: ${bonus}\nSalário líquido: ${salarioLiquido}`);
}
