const container = document.getElementById("servicos-container");
const form = document.getElementById("form-orcamento");
const valorTexto = document.getElementById("valor");

const marca = document.getElementById("marca");

let total = 0;

function addServico() {

    const div = document.createElement("div");

    div.classList.add("input-group", "mb-2", "service-item");

    div.innerHTML = `
        <select class="form-select bg-secondary text-light border-0 service-select">
            <option value="0">Selecione o serviço...</option>
            <option value="300">Troca de Tela</option>
            <option value="150">Troca de Bateria</option>
            <option value="100">Limpeza/Banho Químico</option>
            <option value="120">Troca de Conector de Carga</option>
            <option value="200">Troca de Câmera Traseira</option>
            <option value="400">Reparo de Placa (Hardware)</option>
            <option value="50">Adicionar Pelicula</option>
        </select>

        <button type="button" class="btn btn-danger" onclick="removerServico(this)">
            -
        </button>
    `;

    container.appendChild(div);
}

function removerServico(btn) {
    btn.parentElement.remove();
    calcularTotal();
}

function calcularTotal() {

    const selects = document.querySelectorAll(".service-select");

    let base = 0;

    selects.forEach(select => {
        base += Number(select.value);
    });

    const multiplicador = Number(marca.value);

    total = base * multiplicador;

    valorTexto.innerText =
        "Valor Estimado: R$ " +
        total.toFixed(2).replace(".", ",");
}

document.addEventListener("change", function (e) {

    if (
        e.target.classList.contains("service-select") ||
        e.target.id === "marca"
    ) {
        calcularTotal();
    }

});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    if (nome === "" || email === "") {
        alert("Preencha Nome e E-mail!");
        return;
    }

    alert(
        `Obrigado, ${nome}! Seu orçamento de R$ ${total.toFixed(2).replace(".", ",")} foi enviado com sucesso!`
    );
});