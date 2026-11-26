const formulario = document.getElementById("form-agendamento");
const servico = document.getElementById("servico");
const horario = document.getElementById("horario");
const telefone = document.getElementById("telefone");
const resumo = document.getElementById("resumo");
const preco = document.getElementById("preco");
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function atualizarHorarioMinimo() {
    const proximoMinuto = new Date((Math.floor(Date.now() / 60000) + 1) * 60000);
    const horarioLocal = new Date(proximoMinuto.getTime() - proximoMinuto.getTimezoneOffset() * 60000);
    horario.min = horarioLocal.toISOString().slice(0, 16);
}

function modalidadeSelecionada() {
    return formulario.querySelector('input[name="modalidade"]:checked').value;
}

function atualizarAgendamento() {
    const modalidade = modalidadeSelecionada();
    const coleta = modalidade === "telebusca";
    document.getElementById("horario-rotulo").textContent = coleta
        ? "Dia e horário da coleta"
        : "Dia e horário da entrega na loja";
    preco.textContent = servico.value
        ? `Valor previsto ${moeda.format(servico.selectedOptions[0].dataset[modalidade])}`
        : "Selecione um serviço para consultar o valor.";
}

servico.addEventListener("change", atualizarAgendamento);
for (const opcao of formulario.querySelectorAll('input[name="modalidade"]')) {
    opcao.addEventListener("change", atualizarAgendamento);
}
telefone.addEventListener("input", () => telefone.setCustomValidity(""));
formulario.addEventListener("input", () => { resumo.hidden = true; });

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    atualizarHorarioMinimo();
    const digitos = telefone.value.replace(/\D/g, "");
    const telefoneValido = /^[0-9()\s-]+$/.test(telefone.value) && /^\d{10,11}$/.test(digitos);
    telefone.setCustomValidity(telefoneValido ? "" : "Informe o DDD e um telefone com 10 ou 11 dígitos.");
    if (!formulario.reportValidity()) {
        return;
    }

    const opcao = servico.selectedOptions[0];
    const modalidade = modalidadeSelecionada();
    const data = new Date(horario.value).toLocaleString("pt-BR", {
        dateStyle: "long",
        timeStyle: "short"
    });
    const tipo = modalidade === "telebusca" ? "Tele-busca" : "Entrega na loja";
    const pet = document.getElementById("pet-nome").value.trim();
    const valor = moeda.format(opcao.dataset[modalidade]);
    document.getElementById("resumo-detalhes").textContent =
        `${opcao.textContent} para ${pet}. ${tipo} em ${data}. Valor ${valor}.`;
    resumo.hidden = false;
    resumo.focus();
});

// Os botões da página de serviços podem preencher a escolha inicial.
const escolha = new URLSearchParams(window.location.search).get("servico");
if (escolha === "banho" || escolha === "tosa") {
    servico.value = escolha;
}
atualizarHorarioMinimo();
atualizarAgendamento();
setInterval(atualizarHorarioMinimo, 30000);
document.getElementById("campos-agendamento").disabled = false;
