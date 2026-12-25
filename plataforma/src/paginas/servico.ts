import type { ServicoDeExemplo } from "../conteudo/exemplos.js";
import { html, type Html } from "../html.js";
import { etiquetaExemplo, seloDePreco } from "./pecas.js";

const textoDasVagas = (vagas: number) =>
  vagas === 0 ? "sem vagas agora" : vagas === 1 ? "1 vaga" : `${vagas} vagas`;

// Uma linha do cardápio: nome, artista, prazo, vagas e o preço em selo.
export const itemDoCardapio = (servico: ServicoDeExemplo): Html => html`<li class="item${servico.vagas === 0 && " item-cheio"}">
  <div class="item-texto">
    <h3>${servico.nome}</h3>
    <p>${servico.artista} ${etiquetaExemplo}</p>
    <p class="item-detalhes">${textoDasVagas(servico.vagas)}, prazo de ${servico.prazoDias} dias</p>
  </div>
  ${seloDePreco(servico.precoCentavos)}
</li>`;
