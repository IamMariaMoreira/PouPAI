const listaGastos = document.getElementById("lista-gastos");
const totalPeriodo = document.getElementById("total-periodo");
const tituloGrafico = document.getElementById("titulo-grafico");
const elementoGrafico = document.getElementById("graficoGastos");
let grafico = null;
let gastos = JSON.parse(localStorage.getItem("gastos")) || [];
function formatarMoeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
function converterData(data) {
    if (!data) return "Data não informada";
    const partes = data.split("-");
    if (partes.length !== 3) return data;
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}
function mostrarGastos() {
    listaGastos.innerHTML = "";
    if (gastos.length === 0) {
        listaGastos.textContent = "Nenhum gasto cadastrado.";
        return;
    }
    gastos.forEach(function(gasto) {
        const cartao = document.createElement("div");
        cartao.classList.add("cartao-gasto");
        const nome = document.createElement("h3");
        nome.textContent = gasto.nome || gasto.descricao || "Gasto";
        const categoria = document.createElement("p");
        categoria.textContent =
            "Categoria: " + (gasto.categoria || "Não informada");
        const data = document.createElement("p");
        data.textContent = "Data: " + converterData(gasto.data);
        const valor = document.createElement("p");
        valor.textContent = "Valor: " + formatarMoeda(gasto.valor);
        cartao.appendChild(nome);
        cartao.appendChild(categoria);
        cartao.appendChild(data);
        cartao.appendChild(valor);
        listaGastos.appendChild(cartao);
    });
}
function filtrarGastosMes() {
    const hoje = new Date();
    const mesAtual = hoje.getMonth();
    const anoAtual = hoje.getFullYear();
    return gastos.filter(function(gasto) {
        if (!gasto.data) return false;
        const partes = gasto.data.split("-");
        if (partes.length !== 3) return false;
        const ano = Number(partes[0]);
        const mes = Number(partes[1]) - 1;
        return mes === mesAtual && ano === anoAtual;
    });
}
function mostrarGrafico(periodo) {
    let gastosFiltrados = [];
    if (periodo === "mes") {
        gastosFiltrados = filtrarGastosMes();
        tituloGrafico.textContent = "Gastos do mês";
    }
    const categorias = {};
    let total = 0;
    gastosFiltrados.forEach(function(gasto) {
        const valor = Number(gasto.valor) || 0;
        const categoria = gasto.categoria || "Outros";
        categorias[categoria] =
            (categorias[categoria] || 0) + valor;
        total += valor;
    });
    totalPeriodo.textContent =
        "Total de despesas: " + formatarMoeda(total);
    const nomesCategorias = Object.keys(categorias);
    const valoresCategorias = Object.values(categorias);
    if (grafico) {
        grafico.destroy();
    }
    grafico = new Chart(elementoGrafico, {
        type: "doughnut",
        data: {
            labels: nomesCategorias,
            datasets: [{
                label: "Gastos por categoria",
                data: valoresCategorias,
                backgroundColor: [
                    "#4CAF50",
                    "#2196F3",
                    "#FFC107",
                    "#E91E63",
                    "#9C27B0",
                    "#FF5722",
                    "#607D8B"
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: "bottom"
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ": " +
                                formatarMoeda(context.raw);
                        }
                    }
                }
            }
        }
    });
}
mostrarGastos();
mostrarGrafico("mes");