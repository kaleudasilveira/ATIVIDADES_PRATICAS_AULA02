function contarPares(array) {
  let qtd = 0;
  for (let n of array) {
    if (n % 2 === 0) qtd++;
  }
  return qtd;
}

// Teste
console.log("Quantidade de pares:", contarPares([1, 2, 3, 4, 6, 7, 8]));
function contarParesImpares(numeros) {
  let pares = 0;
  let impares = 0;

  for (let n of numeros) {
    if (n % 2 === 0) {
      pares++;
    } else {
      impares++;
    }
  }

  return { pares, impares };
}

// Testes:
console.log("\n=== EXERCÍCIO 4 ===");
const resultado1 = contarParesImpares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
console.log(resultado1); 

const resultado2 = contarParesImpares([2, 4, 6, 8]);
console.log(resultado2); 

const resultado3 = contarParesImpares([1, 3, 5, 7, 9]);
console.log(resultado3); 
