import { html } from "../html.js";
import type { Pagina } from "./moldura.js";
import { fita } from "./pecas.js";

export const conta: Pagina = {
  caminho: "/conta",
  titulo: "minha conta",
  descricao: "seus pedidos, favoritos e verificação.",
  corpo: html`<section class="faixa parede">
  <div class="largura estreita">
    ${fita("minha conta", "t-conta", "h1")}
    <div class="papel">
      <p>o login com o discord ainda não existe: ele chega na etapa 2. esta página vai guardar:</p>
      <ul>
        <li>os seus pedidos</li>
        <li>os artistas favoritos</li>
        <li>a sua verificação</li>
        <li>os seus serviços e vagas, se você for artista</li>
      </ul>
      <p>por enquanto, as suas encomendas ficam em <b>minhas encomendas</b>, dentro do <code>/comissao</code> no discord.</p>
    </div>
  </div>
</section>`,
};
