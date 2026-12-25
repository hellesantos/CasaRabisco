import type { ServicoDeExemplo } from "../conteudo/exemplos.js";
import { html, type Html } from "../html.js";
import { espacoParaArte, etiquetaExemplo, seloDePreco } from "./pecas.js";

const textoDasVagas = (vagas: number) =>
  vagas === 0 ? "sem vagas" : vagas === 1 ? "1 vaga" : `${vagas} vagas`;

const tecidos = ["morango", "baunilha", "cafe"] as const;

// Um prato do cardápio: arte, preço em selo, nome, artista, vagas e prazo.
export const itemDoCardapio = (servico: ServicoDeExemplo, posicao: number): Html => html`<li class="prato${servico.vagas === 0 && " prato-cheio"}">
  ${espacoParaArte("arte", "600 × 600", tecidos[posicao % tecidos.length])}
  <h3>${servico.nome}</h3>
  ${seloDePreco(servico.precoCentavos)}
  <p>${servico.artista}</p>
  <p>${textoDasVagas(servico.vagas)}, ${servico.prazoDias} dias</p>
  <p>${etiquetaExemplo}</p>
</li>`;
