// Configuração: endereços da planilha e do formulário.
const URL_REGISTRO = "https://script.google.com/macros/s/AKfycbzimYpUSDWV3dh7o-NYK-ttxoJWOhdqNe0IRtZO4vGYI7YK7uBBKq2VCnTDHCFd_Z07Vg/exec";  // endereço que grava nome, data e hora
const URL_FEEDBACK = "https://docs.google.com/forms/d/e/1FAIpQLSfETls4jPoEw918obtzy-fU3iqhm2xfVLYBhTwiSV35lgElUw/viewform";  // link do Google Forms

const el = (id) => document.getElementById(id);

let atual = 0;          // posição da pergunta na tela
let erros = [];         // perguntas que a pessoa errou
let nome = "";
let telaAnterior = "tela-inicio";

// Leitura em voz alta, feita pelo próprio navegador
const temVoz = "speechSynthesis" in window;

function pararVoz() {
  if (temVoz) speechSynthesis.cancel();
  el("ouvir").textContent = "Ouvir";
}

function lerEmVozAlta() {
  if (el("ouvir").textContent === "Parar") return pararVoz();
  const p = PERGUNTAS[atual];
  const texto = el("explicacao").hidden
    ? [p.contexto, p.mensagem, p.depois || "", "É golpe, pode ser golpe ou não é golpe?"]
    : [el("resultado-resposta").textContent, ...p.sinais, "Você sabia?", p.sabia, "O que fazer:", p.dica];
  const fala = new SpeechSynthesisUtterance(texto.join(" "));
  fala.lang = "pt-BR";
  fala.rate = 0.9;
  fala.onend = fala.onerror = () => { el("ouvir").textContent = "Ouvir"; };
  speechSynthesis.cancel();
  speechSynthesis.speak(fala);
  el("ouvir").textContent = "Parar";
}

// Tamanho da letra
const TAMANHOS = [100, 120, 140];
let tamanho = 0;

function mudarLetra(passo) {
  tamanho = Math.min(TAMANHOS.length - 1, Math.max(0, tamanho + passo));
  document.documentElement.style.fontSize = TAMANHOS[tamanho] + "%";
  el("diminuir").disabled = tamanho === 0;
  el("aumentar").disabled = tamanho === TAMANHOS.length - 1;
}

// Mostra uma tela e esconde as outras
function mostrarTela(id) {
  pararVoz();
  document.querySelectorAll(".tela").forEach((tela) => {
    tela.hidden = tela.id !== id;
  });
  el("abrir-ajuda").hidden = id === "tela-ajuda";
  window.scrollTo(0, 0);
  el(id).querySelector("h1").focus({ preventScroll: true });
}

// Envia o acesso para a planilha. Se falhar, o quiz continua normalmente.
function registrarAcesso() {
  if (!URL_REGISTRO) return;
  fetch(URL_REGISTRO, {
    method: "POST",
    mode: "no-cors",
    body: new URLSearchParams({ nome })
  }).catch(() => {});
}

function iniciarQuiz() {
  atual = 0;
  erros = [];
  mostrarPergunta();
  mostrarTela("tela-quiz");
}

function mostrarPergunta() {
  pararVoz();
  const p = PERGUNTAS[atual];
  el("barra").max = PERGUNTAS.length;
  el("barra").value = atual + 1;
  el("canal").textContent = p.canal;
  el("progresso").textContent = `Situação ${atual + 1} de ${PERGUNTAS.length}`;
  el("contexto").textContent = p.contexto;
  el("remetente").textContent = p.remetente;
  el("texto-mensagem").textContent = p.mensagem;
  el("depois").textContent = p.depois || "";
  el("depois").hidden = !p.depois;
  el("respostas").hidden = false;
  el("explicacao").hidden = true;
}

// Texto mostrado conforme a resposta certa e a que a pessoa escolheu
const ACERTO = {
  golpe: "Você acertou! É golpe.",
  suspeito: "Você acertou! Pode ser golpe: só confirmando para saber.",
  seguro: "Você acertou! Não é golpe."
};
const ERRO = {
  golpe: {
    suspeito: "Quase! Desconfiar já protege você, mas aqui os sinais bastam: é golpe.",
    seguro: "Cuidado! É golpe."
  },
  suspeito: {
    golpe: "Quase! Pode ser golpe, mas também pode ser verdade. Só confirmando.",
    seguro: "Cuidado! Ainda não dá para confiar. Pode ser golpe."
  },
  seguro: {
    golpe: "Não foi dessa vez. Não é golpe.",
    suspeito: "Desconfiar é bom, mas aqui os sinais são bons. Não é golpe."
  }
};

function responder(resposta) {
  const p = PERGUNTAS[atual];
  pararVoz();
  const acertou = resposta === p.resposta;
  if (!acertou) erros.push(p);

  el("resultado-resposta").textContent = acertou ? ACERTO[p.resposta] : ERRO[p.resposta][resposta];
  el("sinais").replaceChildren(...p.sinais.map((sinal) => {
    const li = document.createElement("li");
    li.textContent = sinal;
    return li;
  }));
  el("sabia").textContent = p.sabia;
  el("dica").textContent = p.dica;
  el("proxima").textContent = atual + 1 < PERGUNTAS.length ? "Próxima situação" : "Ver meu resultado";

  el("respostas").hidden = true;
  el("explicacao").hidden = false;
  el("explicacao").focus();
}

function mostrarResultado() {
  const total = PERGUNTAS.length;
  const acertos = total - erros.length;
  el("titulo-resultado").textContent = `${nome.split(" ")[0]}, você acertou ${acertos} de ${total}`;
  el("mensagem-resultado").textContent =
    acertos === total ? "Excelente! Ajude outras pessoas: mostre este quiz para alguém da família." :
    acertos >= total * 0.7 ? "Muito bem! Veja abaixo o que vale revisar." :
    "Que bom que você treinou aqui, e não em um golpe de verdade. Veja as dicas abaixo.";

  el("revisao").replaceChildren();
  if (erros.length) {
    const titulo = document.createElement("h2");
    titulo.textContent = "O que revisar";
    const lista = document.createElement("ul");
    erros.forEach((p) => {
      const li = document.createElement("li");
      const tema = document.createElement("strong");
      tema.textContent = `${p.tema}: `;
      li.append(tema, p.dica);
      lista.append(li);
    });
    el("revisao").append(titulo, lista);
  }
  mostrarTela("tela-resultado");
}

// Eventos
el("form-inicio").addEventListener("submit", (evento) => {
  evento.preventDefault();
  nome = el("nome").value.trim().replace(/\s+/g, " ");
  if (!nome.includes(" ")) {
    el("nome").setCustomValidity("Escreva também o seu sobrenome.");
    el("nome").reportValidity();
    return;
  }
  registrarAcesso();
  iniciarQuiz();
});

// Limpa o aviso de sobrenome assim que a pessoa volta a digitar
el("nome").addEventListener("input", () => el("nome").setCustomValidity(""));

el("respostas").addEventListener("click", (evento) => {
  const resposta = evento.target.dataset.resposta;
  if (resposta) responder(resposta);
});

el("proxima").addEventListener("click", () => {
  atual++;
  if (atual < PERGUNTAS.length) {
    mostrarPergunta();
    window.scrollTo(0, 0);
    el("titulo-pergunta").focus({ preventScroll: true });
  } else {
    mostrarResultado();
  }
});

// Desfaz a resposta quando a pessoa tocou no botão errado
el("desfazer").addEventListener("click", () => {
  erros = erros.filter((p) => p !== PERGUNTAS[atual]);
  mostrarPergunta();
  el("titulo-pergunta").focus();
});

el("ouvir").addEventListener("click", lerEmVozAlta);
el("aumentar").addEventListener("click", () => mudarLetra(1));
el("diminuir").addEventListener("click", () => mudarLetra(-1));
el("contraste").addEventListener("click", () => {
  const ligado = document.documentElement.classList.toggle("alto-contraste");
  el("contraste").setAttribute("aria-pressed", ligado);
});

el("recomecar").addEventListener("click", iniciarQuiz);

el("abrir-ajuda").addEventListener("click", () => {
  telaAnterior = document.querySelector(".tela:not([hidden])").id;
  mostrarTela("tela-ajuda");
});
el("fechar-ajuda").addEventListener("click", () => mostrarTela(telaAnterior));

// Preparação da página
el("total").textContent = PERGUNTAS.length;
el("ouvir").hidden = !temVoz;
mudarLetra(0);
el("aviso-dados").textContent = URL_REGISTRO
  ? "Ao começar, seu nome, a data e o horário serão registrados e usados como comprovação em um trabalho da faculdade."
  : "Versão de teste: seu nome não é enviado nem guardado.";

if (URL_FEEDBACK) {
  el("link-feedback").href = URL_FEEDBACK;
  el("link-feedback").hidden = false;
}
