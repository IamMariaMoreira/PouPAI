const saldoInicialElemento = document.getElementById("saldoInicial");
const saldoElemento = document.getElementById("saldo");
const totalGastosElemento = document.getElementById("total-gastos");
const gastosRecentesElemento = document.getElementById("gastos-recentes");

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

function atualizarTela() {
    saldoInicialElemento.textContent = formatarMoeda(saldoInicial);

    if (saldoVisivel) {
        saldoElemento.textContent = formatarMoeda(saldoAtual);
    } else {
        saldoElemento.textContent = "R$ ••••••";
    }

    localStorage.setItem("saldoInicial", saldoInicial);
    localStorage.setItem("saldoAtual", saldoAtual);

    let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

    let total = 0;

    gastos.forEach(function(gasto) {
        total += Number(gasto.valor);
    });

    totalGastosElemento.textContent = formatarMoeda(total);

    gastosRecentesElemento.innerHTML = "";

    if (gastos.length === 0) {
        gastosRecentesElemento.textContent = "Nenhum gasto cadastrado.";
    } else {
        gastos.slice(-3).reverse().forEach(function(gasto) {
            const item = document.createElement("p");

            item.textContent = gasto.nome + " - " + formatarMoeda(Number(gasto.valor));

            gastosRecentesElemento.appendChild(item);
        });
    }
}

function editarSaldoInicial() {
    document.getElementById("areaEditarSaldo").style.display = "block";

    document.getElementById("novoSaldo").value = saldoInicial;
}

function salvarSaldoInicial() {
    const novoSaldo = Number(document.getElementById("novoSaldo").value);

    if (novoSaldo < 0 || document.getElementById("novoSaldo").value === "") {
        alert("Digite um saldo válido!");
        return;
    }

    saldoAtual = saldoAtual + (novoSaldo - saldoInicial);

    saldoInicial = novoSaldo;

    document.getElementById("areaEditarSaldo").style.display = "none";

    atualizarTela();
}

function cancelarEdicao() {
    document.getElementById("areaEditarSaldo").style.display = "none";
}

function mostrarSaldo() {
    saldoVisivel = !saldoVisivel;

    atualizarTela();

    if (saldoVisivel) {
        document.getElementById("olho").textContent = "👁️";
    } else {
        document.getElementById("olho").textContent = "🙈";
    }
}

atualizarTela();