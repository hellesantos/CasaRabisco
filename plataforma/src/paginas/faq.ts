import { temasDoFaq } from "../conteudo/faq.js";
import { html } from "../html.js";
import { linkDiscord, type Pagina } from "./moldura.js";

export const faq: Pagina = {
  caminho: "/faq",
  titulo: "perguntas frequentes",
  descricao: "tudo sobre a casa rabisco: comissões, verificação, loja, eventos, níveis e equipe.",
  corpo: html`<section class="faixa faixa-baunilha faq-topo">
  <div class="largura">
    <h1 class="titulo">perguntas frequentes</h1>
    <p class="centro">as respostas contam como a casa funciona hoje, no discord. escolha um tema:</p>
    <nav class="categorias" aria-label="temas das perguntas">
      ${temasDoFaq.map((t) => html`<a href="#${t.id}">${t.nome}</a>`)}
    </nav>
  </div>
</section>
<div class="faixa faixa-marfim">
  <div class="largura estreita">
    ${temasDoFaq.map(
      (t) => html`<section class="tema" id="${t.id}" aria-labelledby="t-${t.id}">
        <div class="tema-topo">
          <h2 id="t-${t.id}">${t.nome}</h2>
          <button class="abrir-todas" type="button" data-abrir-todas="${t.id}" hidden>abrir todas</button>
        </div>
        ${t.perguntas.map(
          (p) => html`<details id="${p.id}">
          <summary>${p.pergunta}</summary>
          <div class="resposta">${p.resposta}</div>
        </details>`
        )}
      </section>`
    )}
    <p class="centro faq-fim">não achou a sua dúvida? pergunte no servidor.<br><a class="botao" href="${linkDiscord}" target="_blank" rel="noopener">entrar no discord</a></p>
  </div>
</div>`,
};
