// 1. Definir uma função anônima (ou função nomeada, como preferir, mas a anônima é boa prática)
// Vamos usar uma função nomeada simples ou Arrow Function para clareza.
const imprimirMensagem = () => {
    console.log("Conexão feita com sucesso");
};

// 2. Executar a função três vezes
imprimirMensagem();
imprimirMensagem();
imprimirMensagem();

// Alternativamente, usando um loop (embora a instrução peça para ser executada "três vezes", um loop é mais elegante):
/*
for (let i = 0; i < 3; i++) {
    console.log("Conexão feita com sucesso");
}
*/