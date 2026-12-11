/* const titulo = document.querySelector("h1");
const tituloteste = document.querySelector("#titulo");

if (titulo) {
  titulo.textContent = "Título alterado pelo JavaScript";
}

const botao = document.querySelector("button");

if (botao) {
    botao.addEventListener("click", function () {
        if (tituloteste) {
            tituloteste.textContent = "Olá, Artemis, tudo bem?";
        }    
    });
}

const subtitulo = document.querySelector("p");

if (subtitulo) {
    subtitulo.textContent = "Digite seu nome completo";
}
*/

const formulario = document.querySelector("#form-nome");
const inputNome = document.querySelector("#input-nome");
const mensagem = document.querySelector("#mensagem1");
const inputData = document.querySelector("#data");

function mostrarMensagem () {

    const nome = inputNome.value;
    const data = inputData.value;

    if (nome === "") {
        mensagem.textContent = "Digite seu nome primeiro";
        return;
    }

    if (data === "") {
        mensagem.textContent = "Informe sua data primeiro";
        return;
    }

    mensagem.textContent = "Olá, " + nome + " Você nasceu em " + data + " e está aprendendo JavaScript.";
    inputNome.value = "";
    inputData.value = "";
    inputData.focus();
    inputNome.focus();
};

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mostrarMensagem();
});

