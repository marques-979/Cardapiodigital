const telefone = "558591791388";

const catalogo = {
  // SOBREMESAS GELADAS //
  sobremesas: [
    {
      nome: "TORTA DE LIMÃO",
      desc: "Farofa de biscoito, mousse de limão, chantininho, raspas e rodela de limão.",
      preco: "P - 1000ml R$ 60,00 | G - 2000ml R$ 120,00",
      img: "https://i.ytimg.com/vi/FRNlsFSgjsk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCewZ4b5jiSMeYY5svtgUJ8L0-h5g"
    },
    {
      nome: "PAVÊ DE SONHO DE VALSA",
      desc: "Brigadeiro branco, brigadeiro chocolate, bombons sonho de valsa, creme de chocolate, finalizado com bombons.",
      preco: "P - 1000ml R$ 70,00 | G - 2000ml R$ 130,00",
      img: "https://receitasobremesa.com.br/wp-content/uploads/2023/07/sobremesa-sonho-de-valsa-na-travessa-com-cozinhandocomnane.webp"
    },
    {
      nome: "SENSAÇÃO DE MORANGO",
      desc: "Creme de chocolate branco, creme de ninho e geleia caseira de morango, finalizada com morangos frescos.",
      preco: "P - 1000ml R$ 70,00 | G - 2000ml R$ 130,00",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4y2x8mtXyqBiOF8aN40slCkuX9lO1Fh7aPA&s"
    },
    {
      nome: "DELÍCIA DE ABACAXI",
      desc: "Creme chocolate branco, com abacaxi em calda, creme de ninho, finalizado com chantininho e abacaxi.",
      preco: "P - 1000ml R$ 60,00 | G - 2000ml R$ 120,00",
      img: "https://i.ytimg.com/vi/zWB3JfddEUc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCerxVER6aNIPcc2qs3nEBygeGoOQ"
    },
    {
      nome: "BOMBOM DE UVA",
      desc: "Creme de chocolate branco, uvas verdes sem semente, creme de ninho e creme de chocolate, finalizado com granulado e uvas.",
      preco: "P - 1000ml R$ 60,00 | G - 2000ml R$ 120,00",
      img: "https://temperododia.com.br/wp-content/uploads/2025/06/bombom-de-uva-na-travessa.jpg"
    },
    {
      nome: "BOMBOM DE MORANGO",
      desc: "Creme de chocolate, morangos frescos, creme de ninho e creme de chocolate branco, finalizado com morangos e brigadeiros.",
      preco: "P - 1000ml R$ 70,00 | G - 2000ml R$ 130,00",
      img: "https://panelinhagrill.com.br/wp-content/uploads/2025/04/Bombom-de-Morango-na-Travessa-A-Delicia-Facil-que-Vai-Conquistar-Sua-Mesa-de-Almoco.webp"
    },
  ],
  
  // BOLOS 
  bolos: [
    {
      nome: "BOLOS COM COBERTURA",
      desc: "Massas: Tradicional, Chocolate ou Mesclado. Recheios: Chocolate, Ninho, Limão ou Caramelo Salgado.",
      preco: "10 pessoas R$ 44,90 | 15 pessoas R$ 64,90 | 20 pessoas R$ 89,90",
      img: "img/bolo cobertura.jpeg"
    },
    {
      nome: "NAKED CAKE",
      desc: "Massa tradicional ou chocolate, recheio ninho e brigadeiro chocolate, cobertura creme branco e chocolate, decorado com morangos frescos e brigadeiros.",
      preco: "15 pessoas R$ 90,00 | 20 pessoas R$ 120,00",
      img: "img/naked bolo.jpeg"
    },
    {
      nome: "BOLOS PERSONALIZADOS",
      desc: "Entrar em contato via WhatsApp para ver valores.",
      preco: "Sob consulta",
      img: "img/bolo-personalizado.jpg"
    }
  ],
 
}

// Render + card inteiro clicável
for (let categoria in catalogo) {
  const lista = document.querySelector(`#${categoria} .produtos-lista`);

  catalogo[categoria].forEach(p => {
    const msg = encodeURIComponent(
      `Olá, gostaria de saber se o ${p.nome} ainda está disponível.`
    );

    const link = `https://wa.me/${telefone}?text=${msg}`;

    lista.innerHTML += `
      <div class="produto">
        <img src="${p.img}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <p>${p.desc}</p>
        <span class="preco">${p.preco}</span>
        <a href="${link}" target="_blank" class="btn-whatsapp">
          <i class="bi bi-whatsapp"></i> Pedir
        </a>
      </div>
    `;
  });
}

// ==========================
// CONTROLE DAS ABAS
// ==========================
const tabs = document.querySelectorAll('.categoria');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // ativa botão
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const alvo = tab.dataset.tab;

    // troca conteúdo
    contents.forEach(section => {
      section.classList.remove('active');
      if (section.id === alvo) {
        section.classList.add('active');
      }
    });
  });
});
