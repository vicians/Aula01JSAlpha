const minimo = document.querySelector("#min");
const maximo = document.querySelector("#max");
const botaoSorteio = document.querySelector("#btnSortear");
const resultado = document.querySelector("#resultado");


function sortear(){

    // Converte para número
   const valorMin = Number(minimo.value);
   const valorMax = Number(maximo.value);

   // Verifica se os valores são números
   // isNaN = "is Not a Number"
   if(isNaN(valorMin) || isNaN(valorMax)){
        resultado.textContent = "Por favor, insira números válidos.";
        resultado.style.color = "red";
        return;
   }

   if(Number.isInteger(valorMin) === false || Number.isInteger(valorMax) === false){
        resultado.textContent = "Por favor, insira números inteiros.";
        resultado.style.color = "red";
        return;
   }
   
   if(valorMin < 0 || valorMax < 0){
        resultado.textContent = "Por favor, insira números positivos.";
        resultado.style.color = "red";
        return;
   }

   if(valorMin > valorMax){
        resultado.textContent = "O valor mínimo deve ser menor ou igual ao valor máximo.";
        resultado.style.color = "red";
        return;
   }

    const numeroSorteado = Math.floor(Math.random() * (valorMax - valorMin + 1)) + valorMin;
    resultado.textContent = "Número sorteado: " + numeroSorteado;
    resultado.style.color = "Green";
}


botaoSorteio.addEventListener("click", sortear);