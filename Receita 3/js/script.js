let divCerveja = document.getElementById("conteudoCerveja");
let botao = document.getElementById("botaoCarregar");

let exibindo = false;

function toggleCerveja() {
    if (!exibindo) {
        divCerveja.innerHTML = `<h1>Guinness</h1>`;
        divCerveja.style.opacity = 1; 
        exibindo = true;
    } else {
        divCerveja.style.opacity = 0; 
        setTimeout(() => {
            divCerveja.innerHTML = "";
            exibindo = false;
        }, 500);
    }
}

botao.addEventListener("click", toggleCerveja);