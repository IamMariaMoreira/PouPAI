const saldoInicialElemento = document.getElementById("saldoInicial");
const saldoAtualElemento = document.getElementById("saldoAtual");
const olho = document.getElementById("olho");
let saldoInicial = Number(localStorage.getItem("saldoInicial")) || 0;
let saldoAtual = Number(localStorage.getItem("saldoAtual"));
if (localStorage.getItem("saldoAtual") === null) {
    saldoAtual = saldoInicial;
}
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
function atualizarSaldos() {
    saldoInicialElemento.textContent = formatarMoeda(saldoInicial);
    saldoAtualElemento.textContent = formatarMoeda(saldoAtual);
    localStorage.setItem("saldoInicial", saldoInicial);
    localStorage.setItem("saldoAtual", saldoAtual);
}
function mostrarSaldo() {
    console.log("Botão clicado!");

    if (saldoVisivel) {
        saldoAtualElemento.textContent = "R$ ••••••";
        olho.textContent = "🙈";
        saldoVisivel = false;
    } else {
        saldoAtualElemento.textContent = formatarMoeda(saldoAtual);
        olho.textContent = "👁️";
        saldoVisivel = true;
    }
}
atualizarSaldos();