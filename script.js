// ================================
// CONFIGURAÇÃO
// ================================

// URL do Google Apps Script (Web App)
const urlGoogleScript = "https://script.google.com/macros/s/AKfycbysnNpRshpSrtoq8sD96is4ZI_eXtOBOZ3ZW-E6SnTwGUIYkRsn5cGZs_olDQhSYAo/exec";

// ================================
// ELEMENTOS DO DOM
// ================================

const listaMembros = document.getElementById("listaMembros");
const form = document.getElementById("relatorioForm");
const mensagem = document.getElementById("mensagemSucesso");

// ================================
// GERAR 30 CAMPOS DE MEMBROS
// ================================

for (let i = 1; i <= 30; i++) {
    const div = document.createElement("div");
    div.className = "membro";

    div.innerHTML = `
        <input type="text" placeholder="Nome do membro ${i}">
        <select>
            <option value="">Tipo</option>
            <option value="Membro Assíduo">Membro Assíduo</option>
            <option value="Visitante">Visitante</option>
            <option value="Membro">Membro</option>
        </select>
    `;

    listaMembros.appendChild(div);
}

// ================================
// ENVIO DO FORMULÁRIO
// ================================

form.addEventListener("submit", function (event) {
    event.preventDefault();
    mensagem.textContent = "";

    // Campos principais
    const lider = document.getElementById("lider").value.trim();
    const nomeCelula = document.getElementById("nomeCelula").value.trim();
    const semana = document.getElementById("semana").value;
    const observacoes = document.getElementById("observacoes").value.trim();

    // Validação básica
    if (!lider || !nomeCelula || !semana) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    // Coletar membros
    const membrosArray = [];
    const membros = document.querySelectorAll(".membro");

    for (const membro of membros) {
        const nome = membro.querySelector("input").value.trim();
        const tipo = membro.querySelector("select").value;

        if (tipo && !nome) {
            alert("Se selecionar o tipo do membro, o nome deve ser preenchido.");
            return;
        }

        if (nome && tipo) {
            membrosArray.push(`${nome} (${tipo})`);
        }
    }

    // Objeto de dados enviado ao Google Sheets
    const dados = {
        lider: lider,
        nomeCelula: nomeCelula,
        semana: semana,
        membros: membrosArray.join(" | "),
        observacoes: observacoes
    };

    // ================================
    // ENVIO PARA GOOGLE SHEETS
    // ================================

    fetch(urlGoogleScript, {
        method: "POST",
        body: JSON.stringify(dados),
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(response => response.json())
    .then(result => {
        if (result.status === "success") {
            mensagem.textContent = "Relatório enviado com sucesso!";
            form.reset();
        } else {
            alert("Erro ao enviar o relatório.");
        }
    })
    .catch(error => {
        alert("Erro de conexão. Tente novamente.");
        console.error(error);
    });
});
