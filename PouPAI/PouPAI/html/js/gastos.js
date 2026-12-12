const saldoInicialElemento = document.getElementById("saldoInicial");
const saldoAtualElemento = document.getElementById("saldoAtual");
const olho = document.getElementById("olho");

let saldoInicial = Number(localStorage.getItem("saldoInicial")) || 0;
let saldoAtual = Number(localStorage.getItem("saldoAtual"));

if (localStorage.getItem("saldoAtual") === null) {
    saldoAtual = saldoInicial;
}

let saldoVisivel = true;

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarSaldos() {
    saldoInicialElemento.textContent = formatarMoeda(saldoInicial);

    if (saldoVisivel) {
        saldoAtualElemento.textContent = formatarMoeda(saldoAtual);
        olho.textContent = "👁️";
    } else {
        saldoAtualElemento.textContent = "R$ ••••••";
        olho.textContent = "🙈";
    }

    localStorage.setItem("saldoInicial", saldoInicial);
    localStorage.setItem("saldoAtual", saldoAtual);
}

function mostrarSaldo() {
    saldoVisivel = !saldoVisivel;

    atualizarSaldos();
}

atualizarSaldos();