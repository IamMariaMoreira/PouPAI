document.addEventListener("DOMContentLoaded", function () {

    const listaCaixinhas = document.getElementById("listaCaixinhas");
    const totalEconomias = document.getElementById("totalEconomias");

    function buscarCaixinhas() {
        try {
            return JSON.parse(localStorage.getItem("caixinhas")) || [];
        } catch (erro) {
            return [];
        }
    }

    function formatarMoeda(valor) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function exibirCaixinhas() {

        const caixinhas = buscarCaixinhas();

        listaCaixinhas.innerHTML = "";

        let total = 0;

        if (caixinhas.length === 0) {

            listaCaixinhas.innerHTML =
                "<p>Você ainda não criou nenhuma caixinha.</p>";

            totalEconomias.textContent = formatarMoeda(0);

            return;
        }

        caixinhas.forEach(function (caixinha) {

            const meta = Number(caixinha.meta) || 0;
            const valorGuardado = Number(caixinha.valorGuardado) || 0;

            total += valorGuardado;

            const porcentagem = meta > 0
                ? Math.min((valorGuardado / meta) * 100, 100)
                : 0;

            const card = document.createElement("div");

            card.classList.add("card-caixinha");

            const nome = document.createElement("h3");
            nome.textContent = "🎯 " + caixinha.nome;

            const valor = document.createElement("p");
            valor.textContent =
                "Valor guardado: " + formatarMoeda(valorGuardado);

            const metaTexto = document.createElement("p");
            metaTexto.textContent =
                "Meta: " + formatarMoeda(meta);

            const barra = document.createElement("div");
            barra.classList.add("barra-progresso");

            const progresso = document.createElement("div");
            progresso.classList.add("progresso-interno");

            progresso.style.width = porcentagem + "%";

            barra.appendChild(progresso);

            const percentual = document.createElement("p");

            percentual.textContent =
                porcentagem.toFixed(1) + "% concluído";

            card.appendChild(nome);
            card.appendChild(valor);
            card.appendChild(metaTexto);
            card.appendChild(barra);
            card.appendChild(percentual);

            listaCaixinhas.appendChild(card);

        });

        totalEconomias.textContent = formatarMoeda(total);
    }

    exibirCaixinhas();

});