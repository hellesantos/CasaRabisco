import { artistaDe, vagasLivres, type Servico } from "../conteudo/exemplos.js";
import { html, type Html } from "../html.js";
import { arteDeExemplo, etiquetaExemplo, seloDePreco, textoDasVagas } from "./pecas.js";

const papeis = ["baunilha", "morango"] as const;

// Um serviço na vitrine. Os data-* são lidos por publico/cardapio.js para filtrar e ordenar.
export const cartaoDoServico = (servico: Servico, posicao: number): Html => {
  const artista = artistaDe(servico);
  const livres = vagasLivres(artista);
  return html`<li class="prato${livres === 0 && " prato-cheio"}" data-servico data-categoria="${servico.categoria}" data-estilo="${servico.estilo}"
    data-preco="${servico.precoCentavos}" data-prazo="${servico.prazoDias}" data-vagas="${livres}" data-ordem="${posicao}"
    data-texto="${`${servico.nome} ${artista.nome} ${servico.estilo}`}">
    ${arteDeExemplo(servico.desenho, papeis[posicao % papeis.length])}
    ${seloDePreco(servico.precoCentavos)}
    <h3><a href="/artista/${artista.id}#servicos">${servico.nome}</a></h3>
    <p class="prato-artista">${artista.nome}</p>
    <p class="prato-vagas"><span>${textoDasVagas(artista)}</span> <span>${servico.prazoDias} dias</span></p>
    <p>${etiquetaExemplo}</p>
  </li>`;
};
