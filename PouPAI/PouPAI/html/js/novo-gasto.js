document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formGasto");

    const campoId = document.getElementById("idGasto");
    const campoNome = document.getElementById("nome");
    const campoData = document.getElementById("data");
    const campoValor = document.getElementById("valor");
    const campoCategoria = document.getElementById("categoria");

    const campoCategoriaPersonalizada =
        document.getElementById("categoriaPersonalizada");

    const areaOutraCategoria =
        document.getElementById("outraCategoria");

    let gastos = JSON.parse(
        localStorage.getItem("gastos") || "[]"
    );

    const parametros = new URLSearchParams(window.location.search);
    const idEditar = parametros.get("id");

    campoCategoria.addEventListener("change", function () {

        if (campoCategoria.value === "Outros") {
            areaOutraCategoria.style.display = "block";
        } else {
            areaOutraCategoria.style.display = "none";
        }

    });

    if (idEditar) {

        const gasto = gastos.find(function (item) {
            return String(item.id) === idEditar;
        });

        if (gasto) {

            campoId.value = gasto.id;
            campoNome.value = gasto.nome;
            campoData.value = gasto.data;
            campoValor.value = gasto.valor;

            const categorias = [
                "Alimentação",
                "Transporte",
                "Moradia",
                "Saúde",
                "Educação",
                "Lazer",
                "Compras",
                "Contas"
            ];

            if (categorias.includes(gasto.categoria)) {

                campoCategoria.value = gasto.categoria;

            } else {

                campoCategoria.value = "Outros";

                areaOutraCategoria.style.display = "block";

                campoCategoriaPersonalizada.value = gasto.categoria;

            }

            document.getElementById("botaoSalvar").textContent =
                "💾 Atualizar gasto";

        }
    }

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = campoNome.value.trim();
        const data = campoData.value;
        const valor = Number(campoValor.value);

        let categoria = campoCategoria.value;

        if (nome === "" || data === "" || valor <= 0 || categoria === "") {
            alert("Preencha todos os campos!");
            return;
        }

        if (categoria === "Outros") {

            categoria = campoCategoriaPersonalizada.value.trim();

            if (categoria === "") {
                alert("Digite o nome da categoria!");
                return;
            }

        }

        if (campoId.value !== "") {

            const indice = gastos.findIndex(function (item) {
                return String(item.id) === campoId.value;
            });

            if (indice !== -1) {

                gastos[indice].nome = nome;
                gastos[indice].data = data;
                gastos[indice].valor = valor;
                gastos[indice].categoria = categoria;

            }

            alert("Gasto atualizado com sucesso!");

        } else {

            let saldoInicial =
                Number(localStorage.getItem("saldoInicial")) || 0;

            let saldoAtual = Number(localStorage.getItem("saldoAtual"));

            if (localStorage.getItem("saldoAtual") === null) {
                saldoAtual = saldoInicial;
            }

            if (valor > saldoAtual) {
                alert("Saldo insuficiente!");
                return;
            }

            const novoGasto = {
                id: Date.now(),
                nome: nome,
                data: data,
                valor: valor,
                categoria: categoria
            };

            gastos.push(novoGasto);

            saldoAtual -= valor;

            localStorage.setItem("saldoAtual", saldoAtual);

            alert("Gasto cadastrado com sucesso!");

        }

        localStorage.setItem(
            "gastos",
            JSON.stringify(gastos)
        );

        window.location.href = "extrato.html";

    });

});