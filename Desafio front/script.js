function validarCampos(nome, sobrenome, email, idade) {
    const regexEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (nome.length < 3 || nome.length > 50) return "Nome inválido.";
    if (sobrenome.length < 3 || sobrenome.length > 50) return "Sobrenome inválido.";
    if (!regexEmail.test(email)) return "E-mail inválido.";
    if (isNaN(idade) || idade <= 0 || idade >= 120) return "Idade inválida.";

    return "";
}

const form = document.getElementById("formDados");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const sobrenome = document.getElementById("sobrenome").value.trim();
        const email = document.getElementById("email").value.trim();
        const idade = document.getElementById("idade").value.trim();

        const erro = validarCampos(nome, sobrenome, email, idade);

        if (erro !== "") {
            document.getElementById("erro").innerText = erro;
            return;
        }

        sessionStorage.setItem("dados", JSON.stringify({ nome, sobrenome, email, idade }));

        window.location.href = "confirmation.html";
    });
}

const info = document.getElementById("info");

if (info) {
    const dados = JSON.parse(sessionStorage.getItem("dados") || '{}');

    info.innerHTML = `
        <p><strong>Nome:</strong> ${dados.nome || ''}</p>
        <p><strong>Sobrenome:</strong> ${dados.sobrenome || ''}</p>
        <p><strong>Email:</strong> ${dados.email || ''}</p>
        <p><strong>Idade:</strong> ${dados.idade || ''}</p>
    `;

    document.getElementById("btnEditar").onclick = () => {
        window.location.href = "form.html";
    };

    document.getElementById("btnConfirmar").onclick = () => {
        baixarJSON(dados);
        window.location.href = "index.html";
    };
}

function baixarJSON(dados) {
    const blob = new Blob([JSON.stringify(dados, null, 4)], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    a.click();

    URL.revokeObjectURL(url);
}
