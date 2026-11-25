"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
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

/* ===== Validação ===== */
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
// TODO: criar função reutilizável check()/validateForm() para todos os formulários

/* ===== Login (versão inicial: só valida o e-mail) ===== */
const formLogin = $("#form-login");
if (formLogin) {
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#login-email");
    const erro = $("#login-email-erro");
    const ok = emailOk(email.value.trim());
    erro.textContent = ok ? "" : "E-mail inválido. Exemplo: nome@email.com";
    email.setAttribute("aria-invalid", ok ? "false" : "true");
    // TODO: validar senha, lembrar de mim e mensagem de sucesso
  });
}

/* ===== Carrossel ===== */
const slidesEl = $("#slides");
if (slidesEl) {
  const slides = $$(".slide", slidesEl);
  const dotsBox = $("#dots");
  const pauseBtn = $("#pause");
  let idx = 0, timer = null, playing = true;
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
  pauseBtn.addEventListener("click", () => {
    playing = !playing;
    pauseBtn.textContent = playing ? "Pausar" : "Reproduzir";
    start();
  });
  // TODO: pausar ao passar o mouse/focar e respeitar prefers-reduced-motion
  go(0); start();
}

/* ===== Busca + abas ===== */
// TODO: função filtrar() — texto digitado + categoria da aba ativa
// TODO: normalizar acentos na busca
// TODO: contador de resultados e mensagem "nenhum item encontrado"

/* ===== Formulário de contato ===== */
// TODO: validar nome, e-mail, assunto e mensagem + feedback de sucesso
