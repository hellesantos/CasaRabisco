import { html } from "../html.js";
import type { Pagina } from "./moldura.js";

export const conta: Pagina = {
  caminho: "/conta",
  titulo: "minha conta",
  descricao: "seus pedidos, favoritos e verificação.",
  corpo: html`<section class="faixa faixa-marfim">
  <div class="largura estreita">
    <h1 class="titulo">minha conta</h1>
    <p>o login com o discord ainda não existe: ele chega na etapa 2. esta página vai guardar:</p>
    <ul class="lista">
      <li>os seus pedidos</li>
      <li>os artistas favoritos</li>
      <li>a sua verificação</li>
      <li>os seus serviços e vagas, se você for artista</li>
    </ul>
    <p>por enquanto, as suas encomendas ficam em <b>minhas encomendas</b>, dentro do <code>/comissao</code> no discord.</p>
  </div>
</section>`,
};
