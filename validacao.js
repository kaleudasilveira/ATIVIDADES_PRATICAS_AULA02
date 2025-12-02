function classificarIdade(idade) {
  if (idade < 0) {
    return "Idade inválida";
  } else if (idade <= 12) {
    return "Criança";
  } else if (idade <= 17) {
    return "Adolescente";
  } else if (idade <= 64) {
    return "Adulto";
  } else {
    return "Idoso";
  }
}

// Testes:
console.log("\n=== EXERCÍCIO 2 ===");
console.log(classificarIdade(-5));   
console.log(classificarIdade(8));   
console.log(classificarIdade(15)); 
console.log(classificarIdade(30));   
console.log(classificarIdade(70));   
