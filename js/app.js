const titulo = document.querySelector("h1");

if (titulo) {
  titulo.textContent = "título alterado pelo JavaScript";
}

const botao = document.querySelector("button");

if (botao) {
    botao.addEventListener("click", function () {     
        console.log("o botão foi clicado!");
    });
}

const subtitulo = document.querySelector("p");

if (subtitulo) {
    subtitulo.textContent = "digite seu nome completo";
}