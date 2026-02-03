import entradaDados from "readline-sync";

let nome = ["Goku", "Saitama", "Ash", "Yugi"];
let opcao = -1;

while (nome !== 2) {
  console.log("\n====Menu====");
  console.log("1 - Sortear um número aleatorio");
  console.log("2 - Sair");

  opcao = entradaDados.questionInt("escolha uma opcao: ");

  if (opcao === 1) {
    let total_nome = nome.length;
    let nome_aleatorio = Math.floor(Math.random() * total_nome);

    console.log(nome[nome_aleatorio]);

  } else if (opcao === 2) {
    console.log("Saindo...");
  } else {
    console.log("Opção invalida");
  }
}
