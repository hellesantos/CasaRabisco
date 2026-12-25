import { categorias, servicosDeExemplo } from "../conteudo/exemplos.js";
import { html } from "../html.js";
import type { Pagina } from "./moldura.js";
import { fita } from "./pecas.js";
import { itemDoCardapio } from "./servico.js";

const servicosDe = (id: string) => servicosDeExemplo.filter((s) => s.categoria === id);
const comServicos = categorias.filter((c) => servicosDe(c.id).length > 0);
const semServicos = categorias.filter((c) => servicosDe(c.id).length === 0);

export const cardapio: Pagina = {
  caminho: "/cardapio",
  titulo: "cardápio",
  descricao: "os serviços dos artistas da casa rabisco, com preço em reais, prazo e vagas.",
  corpo: html`<section class="faixa listras">
  <div class="largura">
    <div class="cardapio">
      ${fita("cardápio", "t-cardapio", "h1")}
      <p class="centro">preços a partir do valor no selo. por enquanto são serviços de exemplo: os de verdade e os filtros chegam na etapa 3.</p>
      <p class="centro">para encomendar hoje, use o <code>/comissao</code> no discord. <a href="/faq#como-pedir">veja como pedir</a></p>
      ${comServicos.map(
        (c, i) => html`<section id="${c.id}" aria-labelledby="t-${c.id}">
          <h2 class="friso-titulo" id="t-${c.id}"><span>${c.nome}</span></h2>
          <ul class="pratos">${servicosDe(c.id).map((s, j) => itemDoCardapio(s, i + j))}</ul>
        </section>`
      )}
      <section aria-labelledby="t-vazias">
        <h2 class="friso-titulo" id="t-vazias"><span>ainda sem serviços</span></h2>
        <ul class="vazias">${semServicos.map((c) => html`<li id="${c.id}">${c.nome}</li>`)}</ul>
      </section>
    </div>
  </div>
</section>`,
};
