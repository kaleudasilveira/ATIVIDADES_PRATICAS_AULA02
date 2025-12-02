function validarSenha(senha) {
  const tem8 = senha.length >= 8;
  const temMaiuscula = senha !== senha.toLowerCase();
  const temMinuscula = senha !== senha.toUpperCase();
  const temNumero = /[0-9]/.test(senha);

  return tem8 && temMaiuscula && temMinuscula && temNumero;
}

// Testes:
console.log("\n=== EXERCÍCIO 5 (BÔNUS) ===");
console.log(validarSenha("Abc12345"));   
console.log(validarSenha("abc12345"));   
console.log(validarSenha("ABC12345"));   
console.log(validarSenha("AbcDefgh"));   
console.log(validarSenha("Abc123"));     
