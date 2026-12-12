document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formCaixinha");

    const campoId = document.getElementById("idCaixinha");
    const campoNome = document.getElementById("nome");
    const campoMeta = document.getElementById("meta");
    const campoValorInicial = document.getElementById("valorInicial");

    let caixinhas = JSON.parse(
        localStorage.getItem("caixinhas") || "[]"
    );

    const parametros = new URLSearchParams(window.location.search);
    const idEditar = parametros.get("id");

    if (idEditar) {

        const caixinha = caixinhas.find(function (item) {
            return String(item.id) === idEditar;
        });

        if (caixinha) {

            campoId.value = caixinha.id;
            campoNome.value = caixinha.nome;
            campoMeta.value = caixinha.meta;
            campoValorInicial.value = caixinha.valorGuardado;

            document.getElementById("botaoSalvar").textContent =
                "💾 Atualizar Caixinha";
        }
    }

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = campoNome.value.trim();
        const meta = Number(campoMeta.value);
        const valorInicial = Number(campoValorInicial.value);

        if (nome === "") {
            alert("Digite o nome da sua caixinha!");
            return;
        }

        if (!Number.isFinite(meta) || meta <= 0) {
            alert("Digite um valor de meta válido!");
            return;
        }

        if (!Number.isFinite(valorInicial) || valorInicial < 0) {
            alert("Digite um valor inicial válido!");
            return;
        }

        if (valorInicial > meta) {
            alert("O valor inicial não pode ser maior que a meta!");
            return;
        }

        if (campoId.value !== "") {

            const indice = caixinhas.findIndex(function (item) {
                return String(item.id) === campoId.value;
            });

            if (indice !== -1) {

                caixinhas[indice].nome = nome;
                caixinhas[indice].meta = meta;
                caixinhas[indice].valorGuardado = valorInicial;

            }

            alert("Caixinha atualizada com sucesso!");

        } else {

            const novaCaixinha = {
                id: Date.now(),
                nome: nome,
                meta: meta,
                valorGuardado: valorInicial,
                dataDeposito: ""
            };

            caixinhas.push(novaCaixinha);

            alert("Caixinha criada com sucesso!");

        }

        localStorage.setItem(
            "caixinhas",
            JSON.stringify(caixinhas)
        );

        window.location.href = "investimentos.html";

    });

});