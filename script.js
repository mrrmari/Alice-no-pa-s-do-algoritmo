
const botoes = document.querySelectorAll("button");
const main = document.querySelector("main");
const secoes = document.querySelectorAll("section");


let primeiraEscolha = false;

// frases manipulativas
const frases = [
    "Você tem certeza?",
    "Essa escolha foi sua?",
    "Processando decisão...",
    "Escolha registrada.",
    "Ou foi o algoritmo?"
];

// retorna frase aleatória
function fraseAleatoria() {
    return frases[Math.floor(Math.random() * frases.length)];
}

// faz o botão fugir
function fugir(botao) {
    botao.classList.add("fugir");

    const maxX = window.innerWidth - botao.offsetWidth;
    const maxY = window.innerHeight - botao.offsetHeight;

    botao.style.left = Math.random() * maxX + "px";
    botao.style.top = Math.random() * maxY + "px";
}

// ativa efeito túnel
function ativarTunel() {
    main.classList.add("caindo");
    document.body.classList.add("escuro");

    setTimeout(() => {
        main.classList.remove("caindo");
        document.body.classList.remove("escuro");
    }, 1000);
}

// mostra próxima sessão
function mostrarProxima(id) {
    const proxima = document.getElementById(id);

    if (proxima) {
        setTimeout(() => {
            proxima.classList.add("ativa");

            // rola suavemente até ela
            proxima.scrollIntoView({ behavior: "smooth", block: "center" });

        }, 300);
    }
}

secoes.forEach(sec => sec.classList.remove("ativa"));

// ativa só a primeira
if (secoes.length > 0) {
    secoes[0].classList.add("ativa");
}


botoes.forEach(botao => {
    botao.addEventListener("click", () => {

        // troca texto (efeito psicológico)
        botao.innerText = fraseAleatoria();

        // chance de fugir
        if (Math.random() > 0.7) {
            fugir(botao);
        }

        // túnel apenas na primeira interação
        if (!primeiraEscolha) {
            primeiraEscolha = true;
            ativarTunel();
        }

        // próxima sessão (fluxo)
        const proximaID = botao.getAttribute("data-proximo");

        if (proximaID) {
            mostrarProxima(proximaID);
        }
    });
});
