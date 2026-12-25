import { categorias, estilos, servicos } from "../conteudo/exemplos.js";
import { html } from "../html.js";
import type { Pagina } from "./moldura.js";
import { fita } from "./pecas.js";
import { cartaoDoServico } from "./servico.js";

export const cardapio: Pagina = {
  caminho: "/cardapio",
  titulo: "cardápio",
  descricao: "os serviços dos artistas da casa rabisco, com preço em reais, prazo e vagas.",
  codigos: ["cardapio.js"],
  corpo: html`<section class="faixa listras">
  <div class="largura">
    <div class="cardapio">
      ${fita("cardápio", "t-cardapio", "h1")}
      <form class="filtros" action="/cardapio" data-filtros>
        <label class="filtro-largo">buscar
          <input type="search" name="busca" placeholder="busto, ícone, banner...">
        </label>
        <label>categoria
          <select name="categoria"><option value="">todas</option>${categorias.map((c) => html`<option value="${c.id}">${c.nome}</option>`)}</select>
        </label>
        <label>estilo
          <select name="estilo"><option value="">todos</option>${estilos.map((e) => html`<option>${e}</option>`)}</select>
        </label>
        <label>preço
          <select name="ate"><option value="">qualquer</option>${[30, 50, 100, 150].map((v) => html`<option value="${v}">até R$ ${v}</option>`)}</select>
        </label>
        <label>ordem
          <select name="ordem"><option value="">vitrine</option><option value="preco">menor preço</option><option value="prazo">menor prazo</option></select>
        </label>
        <label class="filtro-largo filtro-vagas"><input type="checkbox" name="vagas" value="sim"> só com vagas</label>
      </form>
      <p class="achados" role="status" data-achados>${servicos.length} serviços</p>
      <ul class="pratos" data-pratos>${servicos.map(cartaoDoServico)}</ul>
      <p class="papel centro" data-nada hidden>nada com esses filtros. <button type="button" data-limpar>limpar filtros</button></p>
    </div>
  </div>
</section>`,
};
