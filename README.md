[README_geral.md](https://github.com/user-attachments/files/35462850/README_geral.md)
# ☕ Projeto Final — Grão & Aroma

Catálogo online de cafeteria com busca, abas de categorias, carrossel, formulário de contato, login e recursos de acessibilidade WCAG (modo escuro, alto contraste e fonte ajustável). Desenvolvido com **HTML, CSS e JavaScript puros**, sem frameworks ou back-end.

> Projeto acadêmico fictício. Todos os dados de contato, endereço e login são apenas ilustrativos.

**Autor:** [Matheus Mota](https://github.com/matheusmota-ti)

---

## 📂 Estrutura do repositório

Este repositório reúne **duas versões** do projeto, em pastas separadas:

```
projeto-final-di-grao-aroma/
├── Grao_e_aroma_cafeteria/       # ✅ Versão completa (entrega final)
├── grao_e_aroma_cafeteria_pt1/   # 🚧 Parte 1 (versão em andamento)
└── README.md                     # Este arquivo
```

| Pasta | Status | Descrição |
|---|---|---|
| [`Grao_e_aroma_cafeteria`](./Grao_e_aroma_cafeteria) | ✅ **Completo** | Versão final, com todas as funcionalidades implementadas |
| [`grao_e_aroma_cafeteria_pt1`](./grao_e_aroma_cafeteria_pt1) | 🚧 **Em andamento** | Primeira etapa do projeto, ainda incompleta |

> 👉 Para avaliar ou usar o projeto, utilize a pasta **`Grao_e_aroma_cafeteria`**.

---

## ✅ Versão completa — `Grao_e_aroma_cafeteria`

### Funcionalidades

- **Carrossel de destaques** com troca automática, botões anterior/próximo, indicadores e botão de pausa (respeita `prefers-reduced-motion`).
- **Catálogo** com busca em tempo real (ignora acentos e maiúsculas) e filtro por categoria: Todos, Cafés, Doces e Salgados.
- **Cartões explicativos** com o passo a passo e os diferenciais da cafeteria.
- **Formulário de contato** com validação em tempo real.
- **Página de login** com validação e opção "Lembrar de mim" (simulação, sem autenticação real).
- **Modo claro/escuro** e **ajuste do tamanho da fonte** (80% a 150%), salvos entre visitas.
- **Design responsivo** para celular, tablet e desktop.

### Acessibilidade

- Link "Pular para o conteúdo" e HTML semântico.
- Atributos ARIA (`tablist`, `aria-live`, `aria-invalid`, `aria-pressed`, entre outros).
- Foco visível e alvos de clique de no mínimo 44 px.
- Contraste de cores AA/AAA nos dois temas.
- Textos alternativos nas imagens.
- Animações reduzidas conforme a preferência do sistema.

### Estrutura da pasta

```
Grao_e_aroma_cafeteria/
├── index.html   # Página inicial
├── login.html   # Página de login
├── style.css    # Estilos, temas e responsividade
└── script.js    # Interatividade (tema, fonte, carrossel, busca e validação)
```

---

## 🚧 Parte 1 — `grao_e_aroma_cafeteria_pt1`

Primeira etapa do desenvolvimento do projeto. Esta versão **ainda não está finalizada** e foi mantida no repositório como registro da evolução do trabalho.

**Situação atual:**

- [x] Estrutura inicial do projeto
- [ ] Funcionalidades restantes (a serem concluídas ou aproveitadas da versão completa)
- [ ] Revisão final de acessibilidade e responsividade

---

## 🛠 Tecnologias

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica |
| **CSS3** | Grid, Flexbox, variáveis CSS e media queries |
| **JavaScript (ES6+)** | Interatividade e validação de formulários |
| **Google Fonts** | Fonte *Fraunces* nos títulos |
| **Unsplash** | Imagens ilustrativas |

---

## 🚀 Como executar

Não é necessário instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/matheusmota-ti/projeto-final-di-grao-aroma.git
   ```
2. Entre na pasta da versão completa:
   ```bash
   cd projeto-final-di-grao-aroma/Grao_e_aroma_cafeteria
   ```
3. Abra o `index.html` no navegador ou, se preferir, use um servidor local:
   ```bash
   python -m http.server 8000
   ```
   Depois acesse `http://localhost:8000`.

> 💡 É necessário ter conexão com a internet para carregar as imagens (Unsplash) e a fonte (Google Fonts).

---

## ⚠️ Limitações

- Não há back-end: o formulário de contato apenas exibe uma confirmação e o login é uma simulação.
- Os links das redes sociais no rodapé são *placeholders*.
- Os dados de contato são fictícios.

---

## 📄 Licença

Projeto acadêmico fictício. © 2026 Grão & Aroma. Todos os direitos reservados.
