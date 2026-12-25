import { categorias, servicosDeExemplo } from "../conteudo/exemplos.js";
import { html } from "../html.js";
import type { Pagina } from "./moldura.js";
import { itemDoCardapio } from "./servico.js";

export const cardapio: Pagina = {
  caminho: "/cardapio",
  titulo: "cardápio",
  descricao: "os serviços dos artistas da casa rabisco, com preço em reais, prazo e vagas.",
  corpo: html`<section class="faixa faixa-listras">
  <div class="largura">
    <div class="carta">
      <h1 class="titulo">cardápio</h1>
      <p class="centro">este é o modelo do visual, com serviços de exemplo. os filtros e os serviços de verdade chegam na etapa 3.</p>
      <p class="centro">para encomendar hoje, use o <code>/comissao</code> no discord. <a href="/faq#encomendar">veja como pedir</a></p>
      ${categorias.map((c) => {
        const itens = servicosDeExemplo.filter((s) => s.categoria === c.id);
        return html`<section class="carta-parte" id="${c.id}" aria-labelledby="t-${c.id}">
          <h2 id="t-${c.id}">${c.nome}</h2>
          ${
            itens.length > 0
              ? html`<ul class="itens">${itens.map(itemDoCardapio)}</ul>`
              : html`<p class="carta-vazia">nenhum serviço nesta categoria ainda.</p>`
          }
        </section>`;
      })}
    </div>
  </div>
</section>`,
};
