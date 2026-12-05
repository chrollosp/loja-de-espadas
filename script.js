// Contador de itens na mochila
let itensNaMochila = 0;

function equiparNaMochila(nomeDaPocao) {
    itensNaMochila = itensNaMochila + 1;
    document.getElementById("contador-mochila").textContent = itensNaMochila;
    alert(nomeDaPocao + " foi guardada na sua mochila!");
}
