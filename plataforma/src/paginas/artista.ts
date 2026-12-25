import { artistas, servicos, vagasLivres, type Artista } from "../conteudo/exemplos.js";
import { html, type Html } from "../html.js";
import type { Pagina } from "./moldura.js";
import { arteDeExemplo, espacoParaArte, etiquetaExemplo, quadroOval, textoDasVagas } from "./pecas.js";
import { cartaoDoServico } from "./servico.js";

const selos = (a: Artista): Html => html`<div class="selos">
  <details><summary>discord conectado</summary><p>a conta do discord é mesmo desta pessoa. não prova a identidade dela.</p></details>
  <details><summary>autoria conferida</summary><p>uma perita analisou o processo das artes. não garante que nunca haverá problema.</p></details>
  <details><summary>${a.concluidos} pedidos concluídos</summary><p>contado pelo site, só com pedidos feitos aqui. não mede a qualidade da arte.</p></details>
</div>`;

const fila = (a: Artista): Html => html`<div class="papel fila">
  <h2>fila</h2>
  <ul class="cadeiras" aria-hidden="true">
    ${Array.from({ length: a.vagas }, (_, i) => html`<li${i < a.ocupadas && html` class="ocupada"`}></li>`)}
  </ul>
  <p><b>${textoDasVagas(a)}</b><br>${a.ocupadas} de ${a.vagas} vagas ocupadas</p>
</div>`;

const lista = (titulo: string, itens: readonly string[]) =>
  html`<div><h3>${titulo}</h3><ul>${itens.map((i) => html`<li>${i}</li>`)}</ul></div>`;

const papeis = ["morango", "baunilha", "baunilha"] as const;

export const paginasDosArtistas: readonly Pagina[] = artistas.map((a) => ({
  caminho: `/artista/${a.id}`,
  titulo: a.nome,
  descricao: `portfólio, serviços, regras e fila de ${a.nome}.`,
  corpo: html`<section class="faixa parede parede-escura perfil">
  <div class="largura perfil-dentro">
    ${quadroOval(espacoParaArte("avatar", "600 × 750", "morango"), a.cor)}
    <div class="papel perfil-texto">
      <h1>${a.nome}</h1>
      <p>${a.faz} ${etiquetaExemplo}</p>
      <p>${a.bio}</p>
      ${selos(a)}
      <nav class="atalhos" aria-label="partes desta página">
        <a href="#portfolio">portfólio</a> <a href="#servicos">serviços</a> <a href="#regras">regras</a> <a href="#avaliacoes">avaliações</a>
      </nav>
    </div>
  </div>
</section>

<section class="faixa parede parede-creme" id="portfolio" aria-labelledby="t-portfolio">
  <div class="largura">
    <h2 class="placa-titulo" id="t-portfolio">portfólio</h2>
    <div class="mural">${a.obras.map((o, i) => html`<div class="mural-obra m${(i % 3) + 1}">${arteDeExemplo(o, papeis[i % 3])}</div>`)}</div>
  </div>
</section>

<section class="faixa listras" id="servicos" aria-labelledby="t-servicos">
  <div class="largura">
    <h2 class="placa-titulo" id="t-servicos">serviços</h2>
    <div class="com-fila">
      <ul class="pratos">${servicos.filter((s) => s.artista === a.id).map(cartaoDoServico)}</ul>
      <div>
        ${fila(a)}
        <div class="papel">
          <h2>pedir</h2>
          <p>${vagasLivres(a) > 0 ? "o pedido pelo site ainda está sendo feito (etapa 4)." : "sem vagas agora. o pedido pelo site ainda está sendo feito (etapa 4)."} hoje, as encomendas são pelo <code>/comissao</code> no discord.</p>
          <p><a href="/faq/perguntas.html#como-pedir">veja como pedir</a></p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="faixa toalha" aria-label="regras e avaliações">
  <div class="largura duas">
    <div class="papel" id="regras">
      <h2>regras</h2>
      ${lista("faço", a.regras.faco)}
      ${lista("não faço", a.regras.naoFaco)}
      ${lista("combinados", a.regras.combinados)}
      <p><b>atenção:</b> o pagamento é direto com o artista. o site não garante reembolso.</p>
    </div>
    <div class="papel" id="avaliacoes">
      <h2>avaliações</h2>
      <p>as avaliações vão aparecer aqui, só de quem teve um pedido concluído. ainda não há nenhuma.</p>
    </div>
  </div>
</section>`,
}));
