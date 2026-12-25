import { html } from "../html.js";
import { paginasDosArtistas } from "./artista.js";
import { atelie } from "./atelie.js";
import { cardapio } from "./cardapio.js";
import { conta } from "./conta.js";
import { inicio } from "./inicio.js";
import type { Pagina } from "./moldura.js";

// Página nova? Crie o arquivo nesta pasta e acrescente aqui.
export const paginas: readonly Pagina[] = [inicio, cardapio, ...paginasDosArtistas, atelie, conta];

export const paginaNaoEncontrada: Pagina = {
  caminho: "/404",
  titulo: "página não encontrada",
  descricao: "esta página não existe.",
  corpo: html`<section class="faixa parede">
    <div class="largura estreita papel centro">
      <h1 class="titulo">esta página não existe</h1>
      <p>o endereço pode ter mudado ou ter sido digitado errado.</p>
      <p><a class="botao" href="/">voltar ao início</a></p>
    </div>
  </section>`,
};

export const paginaErro: Pagina = {
  caminho: "/erro",
  titulo: "algo deu errado",
  descricao: "o site teve um problema.",
  corpo: html`<section class="faixa parede">
    <div class="largura estreita papel centro">
      <h1 class="titulo">algo deu errado por aqui</h1>
      <p>o problema é do site, não seu. espere um pouquinho e tente de novo.</p>
      <p><a class="botao" href="/">voltar ao início</a></p>
    </div>
  </section>`,
};
