// Os eventos e as seleções iniciais já estão conectados.
// Investigue os comportamentos indicados nas pistas e complete a rotina.
const botaoDesenvolvimento = document.querySelector("#modo-desenvolvimento");
const botaoProducao = document.querySelector("#modo-producao");
const mensagem = document.querySelector("#mensagem-modo");
const imagem = document.querySelector("#imagem-modo");

function alterarModo(modo) {
  let texto;             
  let botaoSelecionado; 
  let arquivoImagem;    
  let textoAlternativo; 
  if (modo === "desenvolvimento") {
    texto = "Desenvolvimento: experimente e teste alterações antes de publicar.";
    botaoSelecionado = botaoDesenvolvimento;
    arquivoImagem = "img/desenvolvimento.svg";
    textoAlternativo = "Ilustração de uma estação de desenvolvimento com editor de código.";
  } else {
    texto = "Produção: disponibilize a versão aprovada para os usuários.";
    botaoSelecionado = botaoProducao;
    arquivoImagem = "img/producao.svg";
    textoAlternativo = "Ilustração de uma aplicação publicada e disponível para os usuários.";
  }
  mensagem.textContent += " " + texto;
  botaoSelecionado.classList.add("ativo");

  // A COMPLETAR: atualizar a imagem e seu texto alternativo conforme o modo.
  // Arquivos disponíveis: img/desenvolvimento.svg e img/producao.svg.
}

botaoDesenvolvimento.addEventListener("click", function () {
  alterarModo("desenvolvimento");
});

botaoProducao.addEventListener("click", function () {
  alterarModo("producao");
});
