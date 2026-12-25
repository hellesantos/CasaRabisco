import { artistasDeExemplo, categorias, servicosDeExemplo } from "../conteudo/exemplos.js";
import { html } from "../html.js";
import { linkDiscord, type Pagina } from "./moldura.js";
import { espacoParaArte, etiquetaExemplo, figura, fita, quadro, quadroOval } from "./pecas.js";
import { itemDoCardapio } from "./servico.js";

export const inicio: Pagina = {
  caminho: "/",
  titulo: "início",
  descricao: "uma comunidade de arte no discord para desenhar, aprender e encomendar comissões de artistas com autoria conferida.",
  corpo: html`
<section class="parede vitrine">
  <div class="largura galeria">
    <div class="quadro quadro-marfim quadro-grande">
      <div class="tela convite">
        <h1>arte feita por gente, pedida com calma</h1>
        <p>uma comunidade de arte no discord, onde só abre comissão quem teve a autoria conferida.</p>
        <p class="botoes">
          <a class="botao" href="/cardapio">ver o cardápio</a>
          <a class="botao botao-claro" href="${linkDiscord}" target="_blank" rel="noopener">entrar no discord</a>
        </p>
        <p class="contagem" data-contagem hidden></p>
      </div>
    </div>
    <div class="quadrinho q1">${quadroOval(figura("bola-napolitano.webp", "morango"))}</div>
    <div class="quadrinho q2">${quadro(figura("morangos-brilhantes.webp", "baunilha"), "chocolate")}</div>
    <div class="quadrinho q3">${quadroOval(figura("caneca-borboleta.webp", "cafe"), "rosa")}</div>
    <div class="quadrinho q4">${quadro(figura("casquinhas.webp", "morango"))}</div>
  </div>
  <div class="friso" aria-hidden="true"></div>
</section>

<section class="faixa toalha" aria-labelledby="t-categorias">
  <div class="largura">
    ${fita("o que você procura?", "t-categorias")}
    <ul class="etiquetas">
      ${categorias.map((c) => html`<li><a href="/cardapio#${c.id}">${c.nome}</a></li>`)}
    </ul>
  </div>
</section>

<section class="faixa parede parede-escura" aria-labelledby="t-destaque">
  <div class="largura">
    ${fita("artistas em destaque", "t-destaque")}
    <ul class="destaques">
      ${artistasDeExemplo.map(
        (a, i) => html`<li>
          ${quadroOval(espacoParaArte("obra", "600 × 750", i === 0 ? "morango" : "baunilha"), i === 0 ? "marfim" : "rosa")}
          <div class="plaquinha">
            <h3>${a.nome}</h3>
            <p>${a.faz}</p>
            <p>${a.aberto ? "comissões abertas" : "comissões fechadas"}</p>
            <p>${etiquetaExemplo}</p>
          </div>
        </li>`
      )}
    </ul>
  </div>
</section>

<section class="faixa listras" aria-labelledby="t-abertas">
  <div class="largura">
    <div class="cardapio">
      ${fita("comissões abertas", "t-abertas")}
      <ul class="pratos">${servicosDeExemplo.filter((s) => s.vagas > 0).map(itemDoCardapio)}</ul>
      <p class="centro"><a class="botao" href="/cardapio">ver o cardápio todo</a></p>
    </div>
  </div>
</section>

<section class="faixa parede parede-creme" aria-labelledby="t-casa">
  <div class="largura casa">
    <div class="casa-mascote">${quadro(espacoParaArte("mascote", "600 × 600", "morango"), "chocolate")}</div>
    <div>
      <h2 class="titulo" id="t-casa">um lugar? casa rabisco.<br>um hobby? rabiscar!</h2>
      <p>feita por artistas, para artistas. aqui você mostra o que cria, troca ideia, participa de desafios e encomenda arte de quem passou pela verificação.</p>
      <p><a href="/faq">todas as perguntas sobre a casa</a></p>
    </div>
    <div class="receita">
      <img class="receita-laco" src="/publico/imagens/laco.webp" alt="">
      <h2>receita do selo</h2>
      <ol>
        <li>a pessoa manda provas de que as artes são dela.</li>
        <li>as peritas analisam a autoria, o histórico e as obras.</li>
        <li>com o selo, ela pode abrir comissões.</li>
      </ol>
      <p>o selo ajuda a escolher, mas não é garantia de reembolso. <a href="/faq#verificacao">saiba mais</a></p>
    </div>
  </div>
</section>`,
};
