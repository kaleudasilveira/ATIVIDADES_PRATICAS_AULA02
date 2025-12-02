// Função de soma
const somar = (a, b) => a + b;

// Função de subtração
const subtrair = (a, b) => a - b;

// Função de multiplicação
const multiplicar = (a, b) => a * b;

// Função de divisão
const dividir = (a, b) => {
  if (b === 0) {
    return "Erro: divisão por zero";
  }
  return a / b;
};

// Testes
console.log("\n=== EXERCÍCIO 1 ===");
console.log(somar(5, 3));           
console.log(subtrair(10, 4));       
console.log(multiplicar(3, 7));     
console.log(dividir(15, 3));       
console.log(dividir(10, 0));      
