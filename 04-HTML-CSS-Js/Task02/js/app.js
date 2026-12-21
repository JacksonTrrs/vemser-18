'use strict';

// 1. VARIÁVEIS
const numeroWhatsapp = '5551999999999';
let listaCaes = [];

const listaCards = document.getElementById('lista-cards');
const mensagem = document.getElementById('mensagem');
const inputBusca = document.getElementById('input-busca');
const btnCarregar = document.getElementById('btn-carregar');
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
const btnContraste = document.getElementById('btn-contraste');


// 2. FUNÇÕES AUXILIARES

// a url da imagem vem assim: https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
// então a raça é a parte depois de "breeds/"
function pegarNomeDaRaca(url) {
  const partes = url.split('/');
  const raca = partes[4];
  return raca.replace('-', ' ');
}

function criarLinkWhatsapp(raca) {
  const texto = `Olá! Vi o ${raca} no site PetPerto e queria saber mais sobre essa raça.`;
  return `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(texto)}`;
}


// 3. CRIAR OS CARDS NA TELA
function mostrarCards(caes) {
  listaCards.innerHTML = '';

  if (caes.length === 0) {
    mensagem.textContent = 'Nenhuma raça encontrada.';
    return;
  }

  caes.forEach((cao) => {
    const card = document.createElement('article');
    card.className = 'card';

    card.innerHTML = `
      <img src="${cao.imagem}" alt="Foto de um cachorro da raça ${cao.raca}">
      <div class="card-corpo">
        <h3>${cao.raca}</h3>
        <p>Cada cachorro tem seu jeito e precisa de cuidados especiais.</p>
        <a href="${criarLinkWhatsapp(cao.raca)}" target="_blank" class="btn-whatsapp">Perguntar no WhatsApp</a>
      </div>
    `;

    listaCards.appendChild(card);
  });

  mensagem.textContent = `Mostrando ${caes.length} cães.`;
}


// 4. CONSUMO DA API (ASSÍNCRONO)
async function buscarCaes() {
  btnCarregar.disabled = true;
  btnCarregar.textContent = 'Carregando...';

  try {
    const resposta = await fetch('https://dog.ceo/api/breeds/image/random/6');

    if (!resposta.ok) {
      throw new Error('Erro ao buscar os cães');
    }

    const dados = await resposta.json();

    dados.message.forEach((url) => {
      listaCaes.push({
        raca: pegarNomeDaRaca(url),
        imagem: url
      });
    });

    filtrarCaes();
  } catch (erro) {
    console.log(erro);
    mensagem.textContent = 'Não foi possível carregar os cães. Tente de novo mais tarde.';
  } finally {
    btnCarregar.disabled = false;
    btnCarregar.textContent = 'Carregar mais cães';
  }
}


// 5. BUSCA
function filtrarCaes() {
  const textoBusca = inputBusca.value.toLowerCase();

  const filtrados = listaCaes.filter((cao) => {
    return cao.raca.toLowerCase().includes(textoBusca);
  });

  mostrarCards(filtrados);
}


// 6. EVENTOS

// menu no celular
btnMenu.addEventListener('click', () => {
  menu.classList.toggle('aberto');
});

// alto contraste
btnContraste.addEventListener('click', () => {
  const ativo = document.body.classList.toggle('alto-contraste');
  btnContraste.setAttribute('aria-pressed', ativo);
});

inputBusca.addEventListener('input', filtrarCaes);
btnCarregar.addEventListener('click', buscarCaes);


// 7. INICIO
document.getElementById('ano-atual').textContent = new Date().getFullYear();
buscarCaes();
