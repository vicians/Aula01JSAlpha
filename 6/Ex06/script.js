const lista = document.querySelector("#listaTarefas");
const entrada = document.querySelector("#entradaTarefas");
const botao = document.querySelector("#botaoTarefas");

function adcionarTexto(){

    ///Pega o valor do input e limpa ele
    let conteudoEntrada = entrada.value;
    let limparTexto = conteudoEntrada.trim().toLowerCase();

    ///Cria um item na lista e coloca o valor la
    const criarLi = document.createElement("li");
    criarLi.textContent = limparTexto;
    lista.appendChild(criarLi);
    
}


botao.addEventListener("click", adcionarTexto)