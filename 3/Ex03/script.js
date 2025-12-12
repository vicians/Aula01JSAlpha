
const lanches = document.querySelectorAll(".lanche");

function trocarSelecao(event) {
    
    const lancheAnterior = document.querySelector(".selecionado");
    lancheAnterior.classList.remove("selecionado");
    const lancheClicado = event.currentTarget;
    lancheClicado.classList.add("selecionado");

}


lanches.forEach(function(lanche) {
    lanche.addEventListener("click", trocarSelecao);
}
);