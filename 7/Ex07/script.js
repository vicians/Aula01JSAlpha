const contagem = document.querySelector("#botaoContador");

let i = 0;

function contarCliques(){

    i = i + 1;
    if(i <= 1){
        contagem.textContent = "Clicou " + i + " vez";
    }else if(i >= 11){
        contagem.textContent = "Ainda não enjoou ?";
    }else{
        contagem.textContent = "Clicou " + i + " vezes";
    }
}

contagem.addEventListener("click", contarCliques)