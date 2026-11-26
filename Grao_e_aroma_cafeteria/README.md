# ☕ Grão & Aroma — Catálogo da Cafeteria

Site institucional e catálogo de uma cafeteria fictícia, desenvolvido como projeto acadêmico com **HTML, CSS e JavaScript puros** (sem frameworks, bibliotecas ou back-end). O foco do projeto é a **acessibilidade**, o **design responsivo** e a **interatividade** no front-end.

---

## 📑 Sumário

- [Funcionalidades](#-funcionalidades)
- [Acessibilidade](#-acessibilidade)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como executar](#-como-executar)
- [Regras de validação](#-regras-de-validação)
- [Armazenamento local](#-armazenamento-local)
- [Personalização](#-personalização)
- [Limitações](#-limitações)

---

## ✨ Funcionalidades

### Página inicial (`index.html`)

- **Carrossel de destaques** com 3 slides:
  - troca automática a cada 5 segundos;
  - botões *anterior* / *próximo*, indicadores (bolinhas) e botão **Pausar/Reproduzir**;
  - pausa automaticamente ao passar o mouse ou ao focar nos controles;
  - respeita a preferência do sistema `prefers-reduced-motion` (inicia pausado).
- **Catálogo com busca e filtros por categoria** (Todos, Cafés, Doces, Salgados):
  - busca em tempo real, **ignorando acentos e maiúsculas/minúsculas**;
  - contador de resultados anunciado a leitores de tela;
  - mensagem de "nenhum item encontrado" e botão **Limpar filtros**.
- **Cartões explicativos** ("Como funciona" e diferenciais da cafeteria).
- **Formulário de contato** com validação em tempo real.
- **Rodapé** com links rápidos, contato e redes sociais.

### Página de login (`login.html`)

- Formulário de e-mail e senha com validação.
- Opção **"Lembrar de mim"** (guarda apenas o e-mail).
- Login **simulado** — não há autenticação real.

### Recursos em ambas as páginas

- **Modo claro / escuro**, respeitando a preferência do sistema na primeira visita.
- **Ajuste do tamanho da fonte** (de 80% a 150%, em passos de 10%).
- Preferências salvas entre visitas.

---

## ♿ Acessibilidade

O projeto foi pensado para atender às boas práticas da WCAG:

- Link **"Pular para o conteúdo"** para navegação por teclado.
- Estrutura semântica (`header`, `nav`, `main`, `section`, `article`, `footer`) e hierarquia de títulos.
- Atributos **ARIA** onde necessário: `role="tablist"`/`tab`, `aria-selected`, `aria-pressed`, `aria-live`, `aria-invalid`, `aria-describedby`, `aria-roledescription` no carrossel.
- Indicador de foco visível (`:focus-visible`) em todos os elementos interativos.
- **Contraste de cores AA/AAA** nos dois temas (valores documentados no `style.css`).
- Alvos de toque/clique de pelo menos **44 px**.
- Imagens com texto alternativo descritivo.
- Mensagens de erro associadas aos campos e anunciadas a leitores de tela; foco movido para o primeiro campo inválido ao enviar.
- Animações desativadas com `prefers-reduced-motion`.
- Idioma da página declarado (`lang="pt-BR"`).

---

## 🛠 Tecnologias

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica das páginas |
| **CSS3** | Layout com Grid e Flexbox, variáveis CSS (temas), media queries |
| **JavaScript (ES6+)** | Interatividade: tema, fonte, carrossel, filtros e validação |
| **Google Fonts** | Fonte *Fraunces* nos títulos |
| **Unsplash** | Imagens ilustrativas (carregadas via URL) |

---

## 📁 Estrutura do projeto

```
.
├── index.html   # Página inicial (carrossel, catálogo, diferenciais, contato)
├── login.html   # Página de login
├── style.css    # Estilos, temas claro/escuro e responsividade
└── script.js    # Toda a lógica de interação (compartilhada pelas duas páginas)
```

O `script.js` é carregado nas duas páginas e ativa cada módulo apenas se os elementos correspondentes existirem na página atual.

---

## 🚀 Como executar

Não é necessário instalar nada.

**Opção 1 — Direto no navegador**

Abra o arquivo `index.html` com um duplo clique.

**Opção 2 — Servidor local (recomendado)**

```bash
# Com Python
python -m http.server 8000

# Ou com Node.js
npx serve
```

Depois acesse `http://localhost:8000`.

> 💡 É preciso ter **conexão com a internet** para carregar as imagens (Unsplash) e a fonte (Google Fonts).

---

## ✅ Regras de validação

A validação ocorre ao sair do campo (*blur*), durante a digitação (após um erro) e ao enviar o formulário.

**Formulário de contato**

| Campo | Regra |
|---|---|
| Nome | Obrigatório, mínimo de 3 caracteres |
| E-mail | Obrigatório, formato válido (`nome@email.com`) |
| Assunto | Obrigatório |
| Mensagem | Obrigatória, mínimo de 10 caracteres |

**Login**

| Campo | Regra |
|---|---|
| E-mail | Obrigatório, formato válido |
| Senha | Obrigatória, mínimo de 6 caracteres |

---

## 💾 Armazenamento local

Usa `localStorage` (com tratamento de erros caso esteja indisponível):

| Chave | Conteúdo |
|---|---|
| `tema` | `light` ou `dark` |
| `fonte` | Porcentagem do tamanho da fonte (80–150) |
| `emailLembrado` | E-mail salvo quando "Lembrar de mim" está marcado |

> A senha **nunca** é armazenada.

---

## 🎨 Personalização

**Cores e fontes** — edite as variáveis no início do `style.css`. Há um bloco para o tema claro (`:root`) e outro para o escuro (`:root[data-theme="dark"]`).

**Adicionar um item ao catálogo** — inclua um novo `<article>` dentro de `#grid` no `index.html`:

```html
<article class="card" data-cat="cafes" data-name="palavras-chave para busca">
  <img src="..." alt="Descrição da imagem" loading="lazy">
  <div class="card-body">
    <h3>Nome do item</h3>
    <p>Descrição curta.</p>
    <span class="price">R$ 0,00</span>
    <a class="btn" href="#contato">Pedir</a>
  </div>
</article>
```

- `data-cat` deve ser `cafes`, `doces` ou `salgados`.
- `data-name` reúne as palavras-chave usadas pela busca (além do título).

**Adicionar slides** — duplique um `<div class="slide">` em `#slides`; os indicadores são gerados automaticamente pelo JavaScript. Lembre-se de atualizar o `aria-label` ("X de Y").

---

## ⚠️ Limitações

- Projeto **acadêmico e fictício**: não há back-end.
- O formulário de contato **não envia** a mensagem a lugar nenhum; apenas exibe uma confirmação.
- O login é uma **simulação** e não autentica ninguém.
- Os links das redes sociais no rodapé são *placeholders* (`#`).
- Dados de contato, endereço e e-mail são fictícios.

---

## 📄 Licença

Projeto acadêmico fictício. © 2026 Grão & Aroma. Todos os direitos reservados.
