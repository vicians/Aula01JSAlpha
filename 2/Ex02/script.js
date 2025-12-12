const corFonte = document.querySelector("#cor-da-fonte");
const corFundo = document.querySelector("#cor-do-fundo");
const areaTexto = document.querySelector("#area-do-texto");

function mudarFundo() {
    areaTexto.style.backgroundColor = corFundo.value;
}

function mudarFonte() {
    areaTexto.style.color = corFonte.value;
}

corFonte.addEventListener("input",mudarFonte);
corFundo.addEventListener("input",mudarFundo);