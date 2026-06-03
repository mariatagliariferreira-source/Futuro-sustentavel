const dicas = [
"Utilize irrigação por gotejamento.",
"Faça rotação de culturas.",
"Preserve as nascentes de água.",
"Utilize energia solar na propriedade.",
"Evite desperdício de recursos naturais.",
"Recicle resíduos agrícolas.",
"Proteja as matas ciliares."
];

const textoDica = document.getElementById("dica");
const btnDica = document.getElementById("btnDica");

btnDica.addEventListener("click", () => {
    const indice = Math.floor(Math.random() * dicas.length);
    textoDica.textContent = dicas[indice];
});

function animarContador(id, maximo){
    let valor = 0;

    const contador = setInterval(() => {

        valor += Math.ceil(maximo / 100);

        document.getElementById(id).textContent =
        valor.toLocaleString("pt-BR");

        if(valor >= maximo){
            document.getElementById(id).textContent =
            maximo.toLocaleString("pt-BR");
            clearInterval(contador);
        }

    }, 30);
}

animarContador("contadorArvores", 15000);
animarContador("contadorAgua", 500000);
animarContador("contadorEnergia", 120000);