// Formulário de registro de casos. Troque este endereço se criar um formulário só para registros.
const FORM_URL = "https://docs.google.com/forms/d/1sifks88AhSkE7JHeY07emxFHlvAsyhv7zf6eQxKqbUo/viewform";

// Perguntas educativas. type "choice": uma resposta; type "grid": "Faz" / "Não faz" por tarefa.
const QUESTIONS = [
  {
    type: "choice",
    title: "Para você, qual é o principal critério para haver desvio de função?",
    options: [
      "A tarefa ser administrativa (atividade-meio)",
      "A tarefa ser privativa de outro cargo",
      "A tarefa ser estranha ao cargo que ocupo, salvo emergência e transitoriedade",
      "A tarefa não constar do edital do concurso",
      "Não sei",
    ],
    correct: 2,
    explanation: [
      "O critério é <strong>a tarefa ser estranha ao cargo que ocupo, salvo emergência e transitoriedade</strong>. O desvio de função, previsto no art. 117, XVII, da Lei nº 8.112/1990, é cometer a um servidor atribuições estranhas ao cargo que ele ocupa, salvo em emergência e em situações transitórias.",
      "Ser atividade-meio não basta, e a tarefa não precisa ser privativa de outro cargo para ser estranha ao seu.",
    ],
  },
  {
    type: "grid",
    intro: [
      "O art. 185 da Lei nº 15.141/2025 atribui ao ATJD, respeitadas as atribuições privativas de outras carreiras, <strong>assistência técnica, análise de dados, subsídio ao controle, ao monitoramento e à avaliação, e promoção e subsídio de políticas, programas e projetos</strong> de justiça, defesa nacional e segurança.",
      "Entre as temáticas estão defesa e indústria de defesa; segurança pública, drogas, migração, consumidor e direitos digitais; segurança da informação, cibersegurança, fronteiras e infraestruturas críticas.",
      "Duas ideias andam juntas: o artigo fala em <strong>apoiar, subsidiar e promover</strong>, sem decidir nem dirigir; e o objeto é <strong>política, programa ou projeto dessas temáticas</strong>.",
    ],
    title: "Quais destas tarefas fazem parte das atribuições do ATJD?",
    rows: [
      { text: "Nota técnica com análise de dados de apreensões para subsidiar o aperfeiçoamento de uma política de segurança pública", faz: true },
      { text: "Acompanhar os indicadores de um programa de defesa nacional e subsidiar a definição de como ele será monitorado e avaliado", faz: true },
      { text: "Analisar a execução orçamentária e os contratos de gestão do próprio órgão para a prestação de contas da unidade", faz: false },
      { text: "Cuidar da escala de férias e do controle de frequência da equipe", faz: false },
    ],
    explanation: [
      "As duas primeiras fazem parte: são análise e subsídio a política e a programa das temáticas. As duas últimas não fazem parte.",
      "A terceira parece análise de dados, mas o objeto é a gestão interna do órgão, não uma política ou programa; a quarta é gestão interna de pessoal. Palavras parecidas não bastam: <strong>o que conta é a que a tarefa serve</strong>. Gestão interna é o campo de cargos como o Analista Técnico Executivo (ATE).",
    ],
  },
  {
    type: "grid",
    intro: [
      "Muitas tarefas são compartilhadas, e isso não é ilegal por si só. Para saber se continuam sendo do ATJD, pergunte: ela <strong>apoia ou decide</strong>? Serve a uma <strong>política, programa ou projeto dessas temáticas</strong>? É <strong>privativa de outra carreira</strong>? Combina com a natureza do trabalho do cargo? Na prática:",
      "<ul>" +
        "<li><strong>ATE:</strong> só compartilha com o ATJD a parte de apoio a programas, projetos e políticas dessas temáticas, em órgão da área. Compras, contabilidade e pessoal ficam de fora.</li>" +
        "<li><strong>EPPGG:</strong> compartilha o subsídio técnico à formulação, a implementação, a avaliação e o assessoramento de políticas de justiça, defesa e segurança. Ficam de fora a decisão, a direção e as políticas de outras temáticas (tarefas que podem ser exercidas por ATJDs sob FCE/CCE).</li>" +
        "<li><strong>Carreiras policiais:</strong> a investigação e a direção (Delegado) e o apoio à rotina da atividade policial (cargos de apoio da PF e da PRF) não são do ATJD, mesmo sendo temas próximos.</li>" +
      "</ul>",
    ],
    title: "E quais destas tarefas fazem parte das atribuições do ATJD?",
    rows: [
      { text: "Em órgão de segurança pública, apoiar tecnicamente a coordenação de um programa estratégico", faz: true },
      { text: "Produzir estudos e alternativas para subsidiar a formulação de uma política de migração", faz: true },
      { text: "Decidir qual alternativa a política de migração adotará", faz: false },
      { text: "Apoiar a avaliação de um programa de saúde pública", faz: false },
    ],
    explanation: [
      "As duas primeiras fazem parte: são apoio a programa e a política das temáticas, ainda que ATE ou EPPGG também as façam.",
      "As duas últimas não fazem parte: <strong>decidir não é apoiar</strong>; e a saúde pública não é tema de justiça, defesa nem segurança, embora o tipo de apoio seja o mesmo.",
    ],
  },
  {
    type: "choice",
    intro: [
      "<strong>Fora do cargo é sempre desvio?</strong> Não. A tarefa estranha tende a caracterizar desvio quando é <strong>habitual</strong> e <strong>não decorre de emergência ou de situação transitória</strong>. Uma única vez, por urgência, em regra, não basta.",
      "Não há percentual de jornada que defina desvio, e também não há critério claro do que é “emergência”, então o caso concreto pesa. Quem pediu a tarefa não muda esse enquadramento.",
      "A propósito: reconhecido o desvio, a Súmula nº 378 do STJ garante as diferenças remuneratórias do período.",
    ],
    title: "Há três meses, uma ATJD faz toda semana o controle de frequência e as escalas de férias da equipe, tendo em vista que o setor não tem ATE. A chefia pediu e não há data para terminar. Como você classificaria esse caso?",
    options: [
      "Tarefa do cargo",
      "Estranha, mas eventual: sem desvio",
      "Estranha, habitual e sem emergência: tende a caracterizar desvio",
      "Estranha, mas regular porque a chefia pediu",
    ],
    correct: 2,
    explanation: [
      "Aqui, o enquadramento é <strong>estranha, habitual e sem emergência: tende a caracterizar desvio</strong>. Gestão interna é estranha ao ATJD; a tarefa é semanal, dura meses, não tem prazo e não é emergência.",
      "Diz “tende a” porque a caracterização depende do caso concreto, e o pedido da chefia não afasta a estranheza.",
    ],
  },
];

const quizEl = document.getElementById("quiz");
const finalEl = document.getElementById("final");
const progressEl = document.getElementById("progress-text");
document.getElementById("form-link").href = FORM_URL;
// Carrega o formulário embutido só ao chegar ao resultado.
const formEmbed = document.getElementById("form-embed");

const state = QUESTIONS.map(() => ({ done: false }));

function paragraphs(list) {
  return list.map((p) => (p.startsWith("<ul") ? p : `<p>${p}</p>`)).join("");
}

function render() {
  quizEl.innerHTML = "";
  QUESTIONS.forEach((q, i) => quizEl.appendChild(buildQuestion(q, i)));
  updateProgress();
}

function buildQuestion(q, i) {
  const card = document.createElement("section");
  card.className = "card";
  card.id = `q${i + 1}`;
  if (i > 0) card.hidden = true;

  const name = `q${i}`;
  let body = "";
  if (q.intro) body += `<div class="context">${paragraphs(q.intro)}</div>`;

  if (q.type === "choice") {
    body += `<fieldset><legend><span class="num">${i + 1}</span>${q.title}</legend><div class="options">`;
    q.options.forEach((opt, j) => {
      body += `<label class="option" data-j="${j}"><input type="radio" name="${name}" value="${j}"><span>${opt}</span></label>`;
    });
    body += `</div></fieldset>`;
  } else {
    body += `<fieldset><legend><span class="num">${i + 1}</span>${q.title}</legend><div class="grid">`;
    q.rows.forEach((row, r) => {
      body += `<div class="row" data-r="${r}" role="radiogroup" aria-label="${row.text}">
        <p class="row-text">${row.text}</p>
        <div class="row-choices">
          <label class="pill"><input type="radio" name="${name}-${r}" value="1"><span>Faz</span></label>
          <label class="pill"><input type="radio" name="${name}-${r}" value="0"><span>Não faz</span></label>
        </div>
        <p class="row-mark" aria-live="polite"></p>
      </div>`;
    });
    body += `</div></fieldset>`;
  }

  body += `<p class="hint" hidden></p>
    <button type="button" class="button check">Ver resposta</button>
    <div class="feedback" hidden aria-live="polite"></div>
    <button type="button" class="button next" hidden>${i === QUESTIONS.length - 1 ? "Continuar" : "Próxima pergunta"}</button>`;
  card.innerHTML = body;

  card.querySelector(".check").addEventListener("click", () => check(q, i, card));
  card.querySelector(".next").addEventListener("click", () => {
    const next = document.getElementById(`q${i + 2}`) || finalEl;
    if (next === finalEl) showFinal();
    next.hidden = false;
    next.scrollIntoView({ behavior: "smooth", block: "start" });
    next.querySelector("input, button")?.focus({ preventScroll: true });
  });
  return card;
}

function check(q, i, card) {
  const hint = card.querySelector(".hint");

  if (q.type === "choice") {
    const picked = card.querySelector(`input[name="q${i}"]:checked`);
    if (!picked) { hint.textContent = "Escolha uma opção para ver a resposta."; hint.hidden = false; return; }
    const j = Number(picked.value);
    card.querySelectorAll(".option").forEach((el) => {
      const k = Number(el.dataset.j);
      if (k === q.correct) el.classList.add("is-correct");
      else if (k === j) el.classList.add("is-wrong");
    });
  } else {
    const answers = q.rows.map((_, r) => card.querySelector(`input[name="q${i}-${r}"]:checked`));
    if (answers.some((a) => !a)) { hint.textContent = "Marque todas as tarefas para ver a resposta."; hint.hidden = false; return; }
    q.rows.forEach((row, r) => {
      const ok = (answers[r].value === "1") === row.faz;
      const rowEl = card.querySelector(`.row[data-r="${r}"]`);
      rowEl.classList.add(ok ? "is-correct" : "is-wrong");
      rowEl.querySelector(".row-mark").textContent =
        `${row.faz ? "Faz parte" : "Não faz parte"} das atribuições do ATJD.`;
    });
  }

  card.querySelectorAll("input").forEach((el) => (el.disabled = true));
  hint.hidden = true;
  card.querySelector(".check").hidden = true;

  const fb = card.querySelector(".feedback");
  fb.innerHTML = paragraphs(q.explanation);
  fb.hidden = false;
  card.querySelector(".next").hidden = false;

  state[i] = { done: true };
  updateProgress();
}

function updateProgress() {
  const n = state.filter((s) => s.done).length;
  progressEl.textContent = `${n} de ${QUESTIONS.length} perguntas respondidas`;
}

function showFinal() {
  if (!formEmbed.src) formEmbed.src = FORM_URL + "?embedded=true";
}

document.getElementById("restart").addEventListener("click", () => {
  state.forEach((_, i) => (state[i] = { done: false }));
  finalEl.hidden = true;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

render();
