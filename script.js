// ===============================
// FORMULÁRIO DE CONTATO
// ===============================

// Seleciona o formulário pelo ID
const formulario = document.getElementById("formulario");

// Adiciona evento de envio
formulario.addEventListener("submit", function (event) {

    // Impede recarregamento da página
    event.preventDefault();

    // Captura os valores digitados
    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email").value.trim();

    const mensagem = document.getElementById("mensagem").value.trim();

    // ===============================
    // VALIDAÇÃO DOS CAMPOS
    // ===============================

    // Verifica se existe campo vazio
    if (nome === "" || email === "" || mensagem === "") {

        alert("Preencha todos os campos!");

        return;
    }

    // Validação simples de e-mail
    if (!email.includes("@") || !email.includes(".")) {

        alert("Digite um e-mail válido!");

        return;
    }

    // ===============================
    // SUCESSO
    // ===============================

    alert("Mensagem enviada com sucesso!");

    // Limpa formulário
    formulario.reset();

});


// ===============================
// TEMA CLARO / ESCURO
// ===============================

// Seleciona botão de tema
const temaBtn = document.getElementById("temaBtn");

// Evento de clique
temaBtn.addEventListener("click", function () {

    // Alterna classe do body
    document.body.classList.toggle("light-mode");

    // ===============================
    // TROCA DO EMOJI
    // ===============================

    // Se estiver no tema claro
    if (document.body.classList.contains("light-mode")) {

        temaBtn.textContent = "☀️";

    }

    // Se estiver no tema escuro
    else {

        temaBtn.textContent = "🌙";

    }

});