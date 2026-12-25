import { html, type Html } from "../html.js";

// Peças de visual usadas em várias páginas.

// Lugar reservado para uma arte sua. Quando a arte existir, troque por <img>.
// "proporcao" é uma das classes do estilo: "quadrado", "retrato" ou "paisagem".
export const espacoParaArte = (
  oQue: string,
  tamanho: string,
  proporcao: "quadrado" | "retrato" | "paisagem" = "quadrado"
): Html => html`<div class="espaco-arte ${proporcao}">
  <span><b>${oQue}</b><br>espaço para arte<br>${tamanho}</span>
</div>`;

export const etiquetaExemplo = html`<span class="etiqueta-exemplo">exemplo</span>`;

// Selo de preço com a borda recortadinha, desenhado por conta: 16 pontas em volta de um círculo.
const contorno = (() => {
  const pontas = 16;
  const ponto = (i: number, raio: number) => {
    const angulo = (i / pontas) * Math.PI * 2;
    return `${(50 + Math.cos(angulo) * raio).toFixed(1)} ${(50 + Math.sin(angulo) * raio).toFixed(1)}`;
  };
  let caminho = `M${ponto(0, 44)}`;
  for (let i = 0; i < pontas; i++) caminho += `Q${ponto(i + 0.5, 54)} ${ponto(i + 1, 44)}`;
  return `${caminho}Z`;
})();

const dinheiro = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

export const seloDePreco = (precoCentavos: number): Html => html`<div class="selo-preco">
  <svg viewBox="0 0 100 100" aria-hidden="true"><path d="${contorno}"/><circle cx="50" cy="50" r="39.5"/></svg>
  <p><small>a partir de</small> <span>R$ ${dinheiro.format(precoCentavos / 100)}</span></p>
</div>`;
