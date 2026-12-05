// Lista com todas as poções da loja
// Lista com todas as armas da loja
const produtos = [
    {
        nome: "Espada bonita",
        raridade: "Comum",
        classe: "comum",
        preco: "20 Moedas de Ouro",
        imagem: "espadinha 1.png",
        descricao: "Bonita, mas pouco eficiente. Pode ser uma boa escolha para quem está começando a aventura.",
        ingredientes: "Lâmina simples, cabo de madeira e uma guarda decorativa.",
        efeitos: "Uma arma básica, ideal para combates leves."
    },
    {
        nome: "Espada de aço",
        raridade: "Raro",
        classe: "raro",
        preco: "50 Moedas de Ouro",
        imagem: "espadinha 2.jpg",
        descricao: "Espada afiada usada por um bruxo. Tem bom alcance e é confiável em combate.",
        ingredientes: "Aço temperado, couro no cabo e uma lâmina bem afiada.",
        efeitos: "Oferece maior alcance e eficiência nos ataques."
    },
    {
        nome: "Dragon Slayer",
        raridade: "Épico",
        classe: "epico",
        preco: "150 Moedas de Ouro",
        imagem: "espadinha 3.jpg",
        descricao: "Tem grande eficiência contra demônios. Mesmo desgastada, ainda possui grande poder.",
        ingredientes: "Aço antigo, marcas de batalhas e energia acumulada em sua lâmina.",
        efeitos: "Causa grande dano contra demônios."
    },
    {
        nome: "Sol e Eclipse",
        raridade: "Lendário",
        classe: "lendario",
        preco: "500 Moedas de Ouro",
        imagem: "espadinha 4.jpg",
        descricao: "Espada de empunhadura dupla cujo poder cresce com o sol e dobra durante um eclipse.",
        ingredientes: "Duas lâminas antigas, uma ligada ao sol e outra ao eclipse.",
        efeitos: "Seu poder aumenta durante o dia e dobra quando ocorre um eclipse."
    }
];

// Descobre qual poção abrir pelo endereço (ex: produto.html?id=2)
let atual = Number(new URLSearchParams(window.location.search).get("id")) || 0;

// Coloca as informações da poção na tela
function mostrarProduto() {
    const produto = produtos[atual];

    document.getElementById("produto-nome").textContent = produto.nome;
    document.getElementById("produto-preco").textContent = produto.preco;
    document.getElementById("produto-imagem").src = produto.imagem;
    document.getElementById("produto-imagem").alt = produto.nome;
    document.getElementById("descricao").textContent = produto.descricao;
    document.getElementById("ingredientes").textContent = produto.ingredientes;
    document.getElementById("efeitos").textContent = produto.efeitos;

    const raridade = document.getElementById("produto-raridade");
    raridade.textContent = produto.raridade;
    raridade.className = "raridade " + produto.classe;
}

// Botões Anterior / Próxima
function trocarProduto(passo) {
    atual = atual + passo;

    if (atual < 0) {
        atual = produtos.length - 1;
    }
    if (atual >= produtos.length) {
        atual = 0;
    }

    mostrarProduto();
}

// Abas Descrição / Ingredientes / Efeitos
function mostrarAba(idDaAba, botaoClicado) {
    const conteudos = document.querySelectorAll(".conteudo-aba");
    conteudos.forEach(function (conteudo) {
        conteudo.classList.add("escondido");
    });

    const botoes = document.querySelectorAll(".aba");
    botoes.forEach(function (botao) {
        botao.classList.remove("ativa");
    });

    document.getElementById(idDaAba).classList.remove("escondido");
    botaoClicado.classList.add("ativa");
}

mostrarProduto();
