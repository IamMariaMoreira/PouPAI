document.addEventListener("DOMContentLoaded", function () {
    console.log("JavaScript de criação carregado!");
    const formulario = document.getElementById("formCaixinha");
    const campoNome = document.getElementById("nome");
    const campoMeta = document.getElementById("meta");
    const campoValorInicial = document.getElementById("valorInicial");
    if (!formulario || !campoNome || !campoMeta || !campoValorInicial) {
        console.error("Erro: formulário ou campos não encontrados!");
        return;
    }
    formulario.addEventListener("submit", function (event) {
        event.preventDefault();
        console.log("Botão criar caixinha clicado!");
        const nome = campoNome.value.trim();
        const meta = Number(campoMeta.value);
        const valorInicial = Number(campoValorInicial.value);
        if (nome === "") {
            alert("Digite o nome da sua caixinha!");
            return;
        }
        if (!Number.isFinite(meta) || meta <= 0) {
            alert("Digite uma meta válida!");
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
        let caixinhas = [];
        try {
            caixinhas = JSON.parse(
                localStorage.getItem("caixinhas") || "[]"
            );
            if (!Array.isArray(caixinhas)) {
                caixinhas = [];
            }
        } catch (erro) {
            console.error("Erro ao ler caixinhas:", erro);
            alert("Erro ao acessar suas caixinhas!");
            return;
        }
        const novaCaixinha = {
            id: Date.now(),
            nome: nome,
            meta: meta,
            valorGuardado: valorInicial,
            dataDeposito: ""
        };
        caixinhas.push(novaCaixinha);
        try {
            localStorage.setItem(
                "caixinhas",
                JSON.stringify(caixinhas)
            );
        } catch (erro) {
            console.error("Erro ao salvar:", erro);
            alert("Não foi possível salvar sua caixinha!");
            return;
        }
        console.log("Caixinha salva:", novaCaixinha);
        alert("Caixinha criada com sucesso! 🎉");
        window.location.href = "investimentos.html"
    });
});