const botaoVerde = document.querySelector("#btnverde");
const botaoFechar = document.querySelector("#btnfechar");
const fundoEscuro = document.querySelector("#fade");

function ligaFade(){

    fundoEscuro.classList.toggle("escondido");

}   


botaoVerde.addEventListener("click", ligaFade);
botaoFechar.addEventListener("click", ligaFade);
