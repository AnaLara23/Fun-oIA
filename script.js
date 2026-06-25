const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");
const cabecalho = document.getElementById("cabecalho");

const perguntas = [
    {
        enunciado: "Você acorda em uma praia deserta após um naufrágio. O que faz primeiro?",
        alternativas: [
            {
                texto: "Explorar a ilha em busca de água.",
                afirmacao: "Você encontrou fontes de água e garantiu sua sobrevivência inicial."
            },
            {
                texto: "Montar um sinal de socorro na praia.",
                afirmacao: "Você aumentou as chances de ser encontrado rapidamente."
            }
        ]
    },
    {
        enunciado: "Uma tempestade se aproxima. Qual sua decisão?",
        alternativas: [
            {
                texto: "Construir um abrigo com folhas e galhos.",
                afirmacao: "Seu abrigo resistiu à tempestade e manteve você seguro."
            },
            {
                texto: "Procurar uma caverna.",
                afirmacao: "Você encontrou proteção natural e economizou energia."
            }
        ]
    },
    {
        enunciado: "A fome aparece. Como conseguir comida?",
        alternativas: [
            {
                texto: "Caçar caranguejos.",
                afirmacao: "Você garantiu uma boa fonte de proteína."
            },
            {
                texto: "Experimentar frutas após observação.",
                afirmacao: "Você conseguiu se alimentar sem correr grandes riscos."
            }
        ]
    },
    {
        enunciado: "Você encontra um acampamento abandonado. O que pega?",
        alternativas: [
            {
                texto: "Lona e cordas.",
                afirmacao: "Seu abrigo ficou muito mais resistente."
            },
            {
                texto: "Fósforos e panela.",
                afirmacao: "Você passou a cozinhar e purificar água facilmente."
            }
        ]
    },
    {
        enunciado: "Um navio aparece no horizonte. O que faz?",
        alternativas: [
            {
                texto: "Acender uma grande fogueira.",
                afirmacao: "A fumaça chamou atenção e o resgate chegou."
            },
            {
                texto: "Subir no ponto mais alto e acenar.",
                afirmacao: "Sua persistência foi recompensada com o resgate."
            }
        ]
    }
];

let atual = 0;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }

    const perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.innerHTML = "";

    perguntaAtual.alternativas.forEach(alternativa => {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;

        botao.addEventListener("click", () => {
            historiaFinal += alternativa.afirmacao + " ";
            atual++;
            mostraPergunta();
        });

        caixaAlternativas.appendChild(botao);
    });
}

function mostraResultado() {
    cabecalho.classList.add("escondido");

    caixaPerguntas.textContent = "🏆 Sua História de Sobrevivência";
    textoResultado.textContent = historiaFinal;

    caixaAlternativas.innerHTML = "";
    caixaResultado.classList.remove("escondido");
}

mostraPergunta();