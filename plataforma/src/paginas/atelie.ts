import { html } from "../html.js";
import type { Pagina } from "./moldura.js";
import { etiquetaExemplo, fita } from "./pecas.js";
import { calendario, quadroDePedidos } from "./quadro-de-pedidos.js";

export const atelie: Pagina = {
  caminho: "/atelie",
  titulo: "ateliê",
  descricao: "o cantinho do artista para planejar pedidos, vagas e prazos.",
  codigos: ["atelie.js"],
  // "get" faz a página ser montada na hora do acesso, para as datas acompanharem o dia de hoje.
  get corpo() {
    const hoje = new Date();
    return html`<section class="faixa parede">
  <div class="largura" data-atelie>
    ${fita("meu ateliê", "t-atelie", "h1")}
    <p class="bilhete centro">é aqui que cada artista organiza a fila. os pedidos são de ${etiquetaExemplo}: mexa à vontade, nada fica salvo.</p>

    <div class="balcao">
      <fieldset class="papel">
        <legend>minhas comissões</legend>
        <div class="chaves">
          ${["abertas", "pausadas", "fechadas"].map(
            (s, i) => html`<label><input type="radio" name="situacao" value="${s}"${i === 0 && " checked"}><span>${s}</span></label>`
          )}
        </div>
      </fieldset>
      <div class="papel" role="group" aria-labelledby="t-vagas">
        <h2 id="t-vagas">vagas</h2>
        <div class="contador">
          <button type="button" data-vaga="-1" aria-label="tirar uma vaga">−</button>
          <output data-vagas>4</output>
          <button type="button" data-vaga="1" aria-label="abrir mais uma vaga">+</button>
        </div>
        <p data-ocupadas>3 ocupadas, 1 livre</p>
      </div>
      <div class="papel">
        <h2>combinado</h2>
        <p class="numero" data-combinado>R$ 255</p>
        <p>nos pedidos em andamento</p>
      </div>
    </div>

    <h2 class="placa-titulo">pedidos</h2>
    ${quadroDePedidos(hoje)}
    <p class="so-leitor" aria-live="polite" data-aviso></p>

    <h2 class="placa-titulo">prazos</h2>
    <div class="papel">${calendario(hoje)}</div>
  </div>
</section>`;
  },
};
