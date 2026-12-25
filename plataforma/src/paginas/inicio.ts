import { artistasDeExemplo, categorias, servicosDeExemplo } from "../conteudo/exemplos.js";
import { html } from "../html.js";
import { linkDiscord, type Pagina } from "./moldura.js";
import { espacoParaArte, etiquetaExemplo } from "./pecas.js";
import { itemDoCardapio } from "./servico.js";

export const inicio: Pagina = {
  caminho: "/",
  titulo: "início",
  descricao: "uma comunidade de arte no discord para desenhar, aprender e encomendar comissões de artistas com autoria conferida.",
  corpo: html`
<section class="vitrine">
  <div class="largura vitrine-dentro">
    <div class="moldura moldura-logo">
      <img src="/publico/imagens/logo.png" alt="casa rabisco" width="254" height="254">
    </div>
    <div class="vitrine-texto">
      <h1>arte feita por gente,<br>pedida com calma</h1>
      <p>a casa rabisco é uma comunidade de arte no discord. aqui você encontra artistas com autoria conferida e encomenda a sua comissão.</p>
      <p class="vitrine-botoes">
        <a class="botao" href="/cardapio">ver o cardápio</a>
        <a class="botao botao-vazado" href="${linkDiscord}" target="_blank" rel="noopener">entrar no discord</a>
      </p>
      <p class="contagem" data-contagem hidden></p>
    </div>
  </div>
</section>

<section class="faixa faixa-baunilha" aria-labelledby="t-categorias">
  <div class="largura">
    <h2 class="titulo" id="t-categorias">o que você procura?</h2>
    <ul class="categorias">
      ${categorias.map((c) => html`<li><a href="/cardapio#${c.id}">${c.nome}</a></li>`)}
    </ul>
  </div>
</section>

<section class="faixa faixa-marfim" aria-labelledby="t-destaque">
  <div class="largura">
    <h2 class="titulo" id="t-destaque">artistas em destaque</h2>
    <ul class="destaques">
      ${artistasDeExemplo.map(
        (a) => html`<li>
          <div class="moldura">${espacoParaArte("obra", "600 × 750", "retrato")}</div>
          <h3>${a.nome}</h3>
          <p>${a.faz}</p>
          <p>${a.aberto ? "comissões abertas" : "comissões fechadas"} ${etiquetaExemplo}</p>
        </li>`
      )}
    </ul>
  </div>
</section>

<section class="faixa faixa-listras" aria-labelledby="t-abertas">
  <div class="largura">
    <div class="carta">
      <h2 class="titulo" id="t-abertas">comissões abertas</h2>
      <ul class="itens">${servicosDeExemplo.filter((s) => s.vagas > 0).map(itemDoCardapio)}</ul>
      <p class="centro"><a class="botao" href="/cardapio">ver o cardápio todo</a></p>
    </div>
  </div>
</section>

<section class="faixa faixa-marfim" aria-labelledby="t-casa">
  <div class="largura casa">
    <div class="casa-texto">
      <h2 class="titulo" id="t-casa">um lugar? casa rabisco.<br>um hobby? rabiscar!</h2>
      <p>feita por artistas, para artistas. aqui você mostra o que cria, troca ideia, participa de desafios e encomenda arte de quem passou pela verificação.</p>
      <p>a verificação confere se as artes são mesmo da pessoa. ela ajuda a escolher com mais segurança, mas não é garantia de reembolso.</p>
      <p><a href="/faq#verificacao">como funciona a verificação</a></p>
      <p><a href="/faq">todas as perguntas sobre a casa</a></p>
    </div>
    <div class="moldura casa-mascote">${espacoParaArte("mascote", "600 × 600")}</div>
  </div>
</section>`,
};
