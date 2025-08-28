let cervejas = ["Beats Red Mix", "Beats Sense", "Skol Puro Malte", "Heineken", "Corona"];

let divPrincipal = document.getElementById("meuAmor");
let botaoMostrar = document.getElementById("botaoMostrar");
let botaoOrdenar = document.getElementById("botaoOrdenar");
let botaoEmbaralhar = document.getElementById("botaoEmbaralhar");

function criarDiv(cerveja) {
    return `<div class="cervejaDiv">${cerveja}</div>`;
}

function criarTabela(array) {
    let linhas = array.map(cerveja => `<tr><td>${cerveja}</td></tr>`).join("");
    return `<table>${linhas}</table>`;
}

function mostrarCervejas() {
    divPrincipal.innerHTML = cervejas.map(criarDiv).join("\n");
}

function mostrarTabela() {
    divPrincipal.innerHTML = criarTabela(cervejas);
}

function ordenarCervejas() {
    cervejas.sort();
    mostrarTabela();
}

function embaralharCervejas() {
    cervejas.sort(() => Math.random() - 0.5);
    mostrarTabela();
}

botaoMostrar.addEventListener("click", mostrarCervejas);
botaoOrdenar.addEventListener("click", ordenarCervejas);
botaoEmbaralhar.addEventListener("click", embaralharCervejas);
