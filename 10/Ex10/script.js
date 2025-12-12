const entrada = document.querySelector("#entradaNumero");
const botao = document.querySelector("#botaoNumero");

function validar(){

    const molde = /^\(\d{2}\) \d{4,5}-\d{4}$/;
    if(molde.test(entrada.value)){
        alert("telefone aceito");
    }else{
        alert("Não é um telefone válido");

    }
}



botao.addEventListener("click", validar)


/* "/^" junto do "$/" delimitam começo e fim
Sempre que precisar de um simbolo usar \ antes
\d significa caracter 
{X} significa que a regra vai ser repetida X vezes
"-" é um literal traço 
*/