import fs from "node:fs";
import path from "node:path";
import { temasDoFaq } from "../conteudo/faq.js";
import { Html, html } from "../html.js";

// Página "perguntas" do FAQ da comunidade. Usa o topo e o rodapé do próprio site antigo,
// lidos da página da loja, para ter sempre o mesmo visual e o mesmo menu.
const modelo = fs.readFileSync(path.join(import.meta.dirname, "..", "..", "faq", "loja.html"), "utf8");
const fimDoMenu = modelo.indexOf("</nav>") + "</nav>".length;
const inicioDoRodape = modelo.indexOf('<nav class="rodape-nav"');
if (fimDoMenu < 10 || inicioDoRodape < fimDoMenu) throw new Error("faq/loja.html mudou: não achei o menu ou o rodapé.");

const topo = modelo
  .slice(0, fimDoMenu)
  .replaceAll("loja oficial", "perguntas")
  .replace(' aria-current="page"', "")
  .replace('href="perguntas.html"', 'href="perguntas.html" aria-current="page"')
  .replace(/<meta (?:name="description"|property="og:[^"]*")[^>]*>\s*|<link rel="canonical"[^>]*>\s*/g, "");

export const paginaDePerguntas: Html = html`${new Html(topo)}

    <section class="secao fundo-listras">
      <div class="titulos">
        <p class="papel papel-1">todas as</p>
        <p class="papel papel-2">perguntas</p>
      </div>
      ${temasDoFaq.map(
        (tema) => html`<div class="folha duvidas perguntas-tema" id="${tema.id}">
        <span class="durex" aria-hidden="true"></span>
        <h2 class="folha-titulo">${tema.nome}</h2>
        ${tema.perguntas.map(
          (p) => html`<details id="${p.id}">
          <summary>${p.pergunta}</summary>
          <div class="resposta">${p.resposta}</div>
        </details>`
        )}
      </div>`
      )}
    </section>

    ${new Html(modelo.slice(inicioDoRodape).replace('<script src="site.js"></script>', '<script src="site.js"></script>\n  <script src="/publico/abrir-pergunta.js"></script>'))}`;
