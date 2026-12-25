import { artistas, categorias, servicos, vagasLivres, artistaDe } from "../conteudo/exemplos.js";
import { html } from "../html.js";
import type { Pagina } from "./moldura.js";
import { espacoParaArte, etiquetaExemplo, fita, quadroOval, textoDasVagas } from "./pecas.js";
import { comanda } from "./quadro-de-pedidos.js";
import { pedidosDeExemplo } from "../conteudo/exemplos.js";
import { cartaoDoServico } from "./servico.js";

const abertos = servicos.filter((s) => vagasLivres(artistaDe(s)) > 0);
const naPrancheta = pedidosDeExemplo.filter((p) => p.etapa === "producao" || p.etapa === "revisao");

export const inicio: Pagina = {
  caminho: "/",
  titulo: "início",
  descricao: "encontre artistas com autoria conferida, compare preços e vagas e organize as suas comissões.",
  get corpo() {
    return html`
<section class="parede vitrine">
  <div class="largura">
    <div class="quadro quadro-marfim quadro-grande">
      <div class="tela convite">
        <h1>quem vai desenhar a sua ideia?</h1>
        <form class="busca" action="/cardapio" role="search">
          <input type="search" name="busca" aria-label="buscar serviço ou artista" placeholder="busto, ícone, banner...">
          <button class="botao">buscar</button>
        </form>
        <p>é artista? <a href="/atelie">organize a sua fila no ateliê</a></p>
      </div>
    </div>
  </div>
  <div class="friso" aria-hidden="true"></div>
</section>

<section class="faixa listras faixa-vitrine" aria-labelledby="t-abertas">
  <div class="largura">
    <div class="cardapio">
      ${fita("comissões abertas", "t-abertas")}
      <ul class="pratos">${abertos.map(cartaoDoServico)}</ul>
      <p class="centro"><a class="botao" href="/cardapio">ver o cardápio todo</a></p>
    </div>
  </div>
</section>

<section class="faixa toalha" aria-labelledby="t-categorias">
  <div class="largura">
    <h2 class="placa-titulo" id="t-categorias">escolha por categoria</h2>
    <ul class="etiquetas">
      ${categorias.map((c) => html`<li><a href="/cardapio?categoria=${c.id}">${c.nome}</a></li>`)}
    </ul>
  </div>
</section>

<section class="faixa parede parede-escura" aria-labelledby="t-destaque">
  <div class="largura">
    ${fita("artistas em destaque", "t-destaque")}
    <ul class="destaques">
      ${artistas.map(
        (a, i) => html`<li>
          ${quadroOval(espacoParaArte("obra", "600 × 750", i === 0 ? "morango" : "baunilha"), a.cor)}
          <div class="plaquinha">
            <h3><a href="/artista/${a.id}">${a.nome}</a></h3>
            <p>${a.faz}</p>
            <p><b>${textoDasVagas(a)}</b></p>
            <p>${etiquetaExemplo}</p>
          </div>
        </li>`
      )}
    </ul>
  </div>
</section>

<section class="faixa parede parede-creme" aria-labelledby="t-planejar">
  <div class="largura planejar">
    <div>
      <h2 class="titulo" id="t-planejar">planeje sem se perder</h2>
      <p><b>quem encomenda</b> vê a fila, o prazo, o preço e as regras antes de pedir.</p>
      <p><b>quem desenha</b> tem um ateliê com os pedidos por etapa, as vagas e um calendário de prazos.</p>
      <p><a class="botao" href="/atelie">abrir o ateliê de exemplo</a></p>
    </div>
    <div class="prancheta" aria-label="exemplo de pedidos no ateliê" role="group">
      <h3>em andamento ${etiquetaExemplo}</h3>
      <ul>${naPrancheta.map((p) => comanda(p, new Date()))}</ul>
    </div>
  </div>
</section>

<section class="comunidade" aria-labelledby="t-comunidade">
  <div class="largura">
    <h2 id="t-comunidade">faq da comunidade</h2>
    <p>a casa rabisco também é um servidor no discord. o cantinho da comunidade explica tudo:</p>
    <ul>
      <li><a href="/faq/">a casa</a></li>
      <li><a href="/faq/comissoes.html">comissões</a></li>
      <li><a href="/faq/loja.html">loja</a></li>
      <li><a href="/faq/eventos.html">eventos</a></li>
      <li><a href="/faq/niveis.html">níveis</a></li>
      <li><a href="/faq/equipe.html">equipe</a></li>
      <li class="larga"><a href="/faq/perguntas.html">todas as perguntas</a></li>
    </ul>
  </div>
</section>`;
  },
};
