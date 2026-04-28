// a) Solicitar a entrada do nome
let nome = prompt("Digite o seu nome:");

// b) Solicitar a altura em centímetros
let alturaCentimetros = prompt("Digite sua altura em centímetros (ex: 175):");

// c) Solicitar o peso em kg
let pesoKg = prompt("Digite seu peso em kg (ex: 70):");

// d) Conversão das informações para float
alturaCentimetros = parseFloat(alturaCentimetros);
pesoKg = parseFloat(pesoKg);

// e) Converter altura de centímetros para metros
let alturaMetros = alturaCentimetros / 100;

// f) Cálculo do IMC (M = peso / altura²)
let m = pesoKg / (alturaMetros * alturaMetros);

// g) Classificação em faixas descritivas
let classificacao = "";

if (m < 16) {
    classificacao = "Baixo peso muito grave";
} else if (m >= 16 && m <= 16.99) {
    classificacao = "Baixo peso grave";
} else if (m >= 17 && m <= 18.49) {
    classificacao = "Baixo peso";
} else if (m >= 18.50 && m <= 24.99) {
    classificacao = "Peso normal";
} else if (m >= 25 && m <= 29.99) {
    classificacao = "Sobrepeso";
} else if (m >= 30 && m <= 34.99) {
    classificacao = "Obesidade grau I";
} else if (m >= 35 && m <= 39.99) {
    classificacao = "Obesidade grau II";
} else {
    classificacao = "Obesidade grau III";
}

// h) Saída para o usuário
// Usando toFixed(2) para arredondar o índice para duas casas decimais
document.write(`<h3>${nome} possui índice de massa corporal igual a ${m.toFixed(2)}, sendo classificado como: ${classificacao}.</h3>`);