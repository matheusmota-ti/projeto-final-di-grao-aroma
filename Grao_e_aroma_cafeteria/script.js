"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} }
};

/* ===== Acessibilidade: tema e tamanho da fonte (as duas páginas) ===== */
const root = document.documentElement;
const themeBtn = $("#theme-toggle");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute("aria-pressed", t === "dark");
  themeBtn.textContent = t === "dark" ? "Modo claro" : "Modo escuro";
  store.set("tema", t);
}
setTheme(store.get("tema") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

let fontPct = parseInt(store.get("fonte"), 10) || 100;
function setFont(p) {
  fontPct = Math.min(150, Math.max(80, p));
  root.style.fontSize = fontPct + "%";
  store.set("fonte", fontPct);
}
setFont(fontPct);
$("#font-inc").addEventListener("click", () => setFont(fontPct + 10));
$("#font-dec").addEventListener("click", () => setFont(fontPct - 10));

/* ===== Validação reutilizável ===== */
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function check(input, rules) {
  const err = $("#" + input.id + "-erro");
  const v = input.value.trim();
  let msg = "";
  for (const [fail, text] of rules) { if (fail(v)) { msg = text; break; } }
  err.textContent = msg;
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  input.classList.toggle("valid", !msg);
  return !msg;
}
function validateForm(form, map, onValid, statusEl) {
  const run = (input) => check(input, map[input.id]);
  Object.keys(map).forEach((id) => $("#" + id).addEventListener("blur", (e) => run(e.target)));
  Object.keys(map).forEach((id) => $("#" + id).addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") run(e.target); }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = Object.keys(map).map((id) => $("#" + id));
    const results = inputs.map(run);
    const firstBad = inputs[results.indexOf(false)];
    if (firstBad) {
      statusEl.className = "msg fail";
      statusEl.textContent = "Corrija os campos destacados e tente novamente.";
      firstBad.focus();
      return;
    }
    statusEl.className = "msg";
    onValid();
  });
}

/* ===== Formulário de contato ===== */
const formContato = $("#form-contato");
if (formContato) {
  const req = (t) => [(v) => !v, t];
  validateForm(formContato, {
    nome: [req("Informe seu nome."), [(v) => v.length < 3, "O nome precisa ter ao menos 3 letras."]],
    email: [req("Informe seu e-mail."), [(v) => !emailOk(v), "E-mail inválido. Exemplo: nome@email.com"]],
    assunto: [req("Informe o assunto.")],
    mensagem: [req("Escreva sua mensagem."), [(v) => v.length < 10, "A mensagem precisa ter ao menos 10 caracteres."]]
  }, () => {
    $("#form-status").textContent = "Mensagem enviada com sucesso! Responderemos em breve.";
    formContato.reset();
    $$("input, textarea", formContato).forEach((i) => { i.classList.remove("valid"); i.removeAttribute("aria-invalid"); });
  }, $("#form-status"));
}

/* ===== Login ===== */
const formLogin = $("#form-login");
if (formLogin) {
  const saved = store.get("emailLembrado");
  if (saved) { $("#login-email").value = saved; $("#lembrar").checked = true; }
  validateForm(formLogin, {
    "login-email": [[(v) => !v, "Informe seu e-mail."], [(v) => !emailOk(v), "E-mail inválido. Exemplo: nome@email.com"]],
    "login-senha": [[(v) => !v, "Informe sua senha."], [(v) => v.length < 6, "A senha precisa ter ao menos 6 caracteres."]]
  }, () => {
    if ($("#lembrar").checked) store.set("emailLembrado", $("#login-email").value.trim()); else store.del("emailLembrado");
    $("#login-status").textContent = "Login realizado com sucesso! (simulação acadêmica)";
  }, $("#login-status"));
}

/* ===== Carrossel ===== */
const slidesEl = $("#slides");
if (slidesEl) {
  const slides = $$(".slide", slidesEl);
  const dotsBox = $("#dots");
  const pauseBtn = $("#pause");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let idx = 0, timer = null, playing = !reduce;
  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.className = "dot"; b.type = "button";
    b.setAttribute("aria-label", "Ir para o slide " + (i + 1));
    b.addEventListener("click", () => go(i));
    dotsBox.insertBefore(b, pauseBtn);
    return b;
  });
  function go(i) {
    idx = (i + slides.length) % slides.length;
    slidesEl.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, n) => d.setAttribute("aria-current", n === idx));
  }
  function start() { stop(); if (playing) timer = setInterval(() => go(idx + 1), 5000); }
  function stop() { clearInterval(timer); }
  $("#prev").addEventListener("click", () => { go(idx - 1); start(); });
  $("#next").addEventListener("click", () => { go(idx + 1); start(); });
  pauseBtn.textContent = playing ? "Pausar" : "Reproduzir";
  pauseBtn.addEventListener("click", () => {
    playing = !playing;
    pauseBtn.textContent = playing ? "Pausar" : "Reproduzir";
    slidesEl.setAttribute("aria-live", playing ? "off" : "polite");
    start();
  });
  const car = slidesEl.parentElement;
  car.addEventListener("mouseenter", stop); car.addEventListener("mouseleave", start);
  car.addEventListener("focusin", stop); car.addEventListener("focusout", start);
  go(0); start();
}

/* ===== Busca + abas ===== */
const grid = $("#grid");
if (grid) {
  const cards = $$(".card", grid);
  const tabs = $$(".tab");
  const busca = $("#busca");
  const info = $("#info");
  const vazio = $("#vazio");
  let cat = "todos";
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function filtrar() {
    const q = norm(busca.value.trim());
    let n = 0;
    cards.forEach((c) => {
      const texto = norm(c.dataset.name + " " + $("h3", c).textContent);
      const show = (cat === "todos" || c.dataset.cat === cat) && texto.includes(q);
      c.hidden = !show;
      if (show) n++;
    });
    vazio.hidden = n > 0;
    info.textContent = n === 1 ? "1 item encontrado." : n + " itens encontrados.";
  }
  tabs.forEach((t) => t.addEventListener("click", () => {
    cat = t.dataset.cat;
    tabs.forEach((x) => x.setAttribute("aria-selected", x === t));
    filtrar();
  }));
  busca.addEventListener("input", filtrar);
  $("#limpar").addEventListener("click", () => { busca.value = ""; tabs[0].click(); busca.focus(); });
  filtrar();
}
