// Atualiza o ano do rodapé.
const ano = document.querySelector("#ano-atual");
if (ano) {
  ano.textContent = new Date().getFullYear();
}

// Ajusta o tamanho do texto.
let tamanhoFonte = 100;
const html = document.documentElement;

function atualizarFonte() {
  html.style.fontSize = `${tamanhoFonte}%`;
}

document.querySelector("#aumentar-fonte")?.addEventListener("click", () => {
  tamanhoFonte = Math.min(tamanhoFonte + 10, 150);
  atualizarFonte();
});

document.querySelector("#diminuir-fonte")?.addEventListener("click", () => {
  tamanhoFonte = Math.max(tamanhoFonte - 10, 80);
  atualizarFonte();
});

// Liga e desliga o alto contraste.
const botaoContraste = document.querySelector("#alternar-alto-contraste");

botaoContraste?.addEventListener("click", () => {
  const ativo = document.body.classList.toggle("alto-contraste");
  botaoContraste.setAttribute("aria-pressed", String(ativo));
});

// Aplica ou remove um filtro na imagem do banner.
const imagemBanner = document.querySelector("#imagem-banner");
const botaoFiltro = document.querySelector("#alternar-filtro-imagem");

botaoFiltro?.addEventListener("click", () => {
  if (!imagemBanner) return;

  const ativo = imagemBanner.classList.toggle("filtro-visual");
  botaoFiltro.setAttribute("aria-pressed", String(ativo));
  botaoFiltro.textContent = ativo ? "Remover filtro da imagem" : "Ativar filtro da imagem";
});

// Informa que o formulário é apenas demonstrativo.
const formulario = document.querySelector("#formulario-contato");

formulario?.addEventListener("submit", (evento) => {
  evento.preventDefault();
  alert("Este formulário é demonstrativo e não envia dados.");
});
