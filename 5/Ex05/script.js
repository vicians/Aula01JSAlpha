const botaoPneu = document.querySelector("#btn-pneu");
const botaoBomba = document.querySelector("#btn-bomba");
const imgPneu = document.querySelector("#img-pneu");


let pneuCheio = false;

function encherPneu(){

    pneuCheio = true;
    imgPneu.src="cheio.png"
    alert("Encheu! Já pode parar");
    
}


function vaiEstourar(){

    if (pneuCheio === true){
    alert("VROOM !");
    imgPneu.src="explosao.jpg"

}

}

botaoBomba.addEventListener("click", encherPneu);
botaoPneu.addEventListener("click", vaiEstourar);

