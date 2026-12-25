import type { Artista } from "../conteudo/exemplos.js";
import { vagasLivres } from "../conteudo/exemplos.js";
import { html, type Html } from "../html.js";
import { esboco, type Desenho } from "./desenhos.js";

// Peças de visual usadas em várias páginas. As molduras são imagens feitas por ferramentas/ornamentos.py.

type Cor = "morango" | "baunilha" | "cafe";

// Lugar reservado para uma arte sua. Quando a arte existir, troque por
// <img class="tela" src="/publico/imagens/nome.webp" alt="descreva a arte">.
export const espacoParaArte = (oQue: string, tamanho: string, cor: Cor = "baunilha"): Html =>
  html`<div class="tela espaco-arte tecido-${cor}"><p><b>${oQue}</b> ${tamanho}</p></div>`;

// Papel com um esboço, no lugar de uma arte pronta.
export const arteDeExemplo = (desenho: Desenho, cor: Cor = "baunilha"): Html =>
  html`<div class="tela arte tecido-${cor}">${esboco(desenho)}</div>`;

export const quadro = (miolo: Html, cor: "marfim" | "chocolate" = "marfim"): Html =>
  html`<div class="quadro quadro-${cor}">${miolo}</div>`;

export const quadroOval = (miolo: Html, cor: "marfim" | "rosa" = "marfim"): Html =>
  html`<div class="oval oval-${cor}">${miolo}</div>`;

export const etiquetaExemplo = html`<span class="etiqueta-exemplo">exemplo</span>`;

// Título escrito numa fita de cetim curva. O "id" precisa ser único na página.
export const fita = (texto: string, id: string, nivel: "h1" | "h2" = "h2"): Html => {
  const desenho = html`<svg viewBox="0 0 360 104" role="img" aria-label="${texto}">
    <defs>
      <linearGradient id="${id}-cetim"><stop offset="0" stop-color="#D98D9C"/><stop offset=".2" stop-color="#E8A1AD"/><stop offset=".5" stop-color="#F6CDD1"/><stop offset=".8" stop-color="#E8A1AD"/><stop offset="1" stop-color="#D98D9C"/></linearGradient>
      <path id="${id}-curva" d="M34 62Q180 22 326 62"/>
    </defs>
    <path class="fita-ponta" d="M62 50L4 64L20 80L8 100L72 84ZM298 50L356 64L340 80L352 100L288 84Z"/>
    <path class="fita-dobra" d="M34 78L72 84V68ZM326 78L288 84V68Z"/>
    <path fill="url(#${id}-cetim)" class="fita-faixa" d="M34 36Q180 -4 326 36V78Q180 38 34 78Z"/>
    <path class="fita-costura" d="M38 41Q180 2 322 41M38 72Q180 33 322 72"/>
    <text text-anchor="middle"><textPath href="#${id}-curva" startOffset="50%">${texto}</textPath></text>
  </svg>`;
  return nivel === "h1" ? html`<h1 class="fita" id="${id}">${desenho}</h1>` : html`<h2 class="fita" id="${id}">${desenho}</h2>`;
};

// Selo de preço com a borda recortadinha, desenhado por conta: 16 pontas em volta de um círculo.
const contorno = (() => {
  const pontas = 16;
  const ponto = (i: number, raio: number) => {
    const angulo = (i / pontas) * Math.PI * 2;
    return `${(50 + Math.cos(angulo) * raio).toFixed(1)} ${(50 + Math.sin(angulo) * raio).toFixed(1)}`;
  };
  let caminho = `M${ponto(0, 44)}`;
  for (let i = 0; i < pontas; i++) caminho += `Q${ponto(i + 0.5, 53)} ${ponto(i + 1, 44)}`;
  return `${caminho}Z`;
})();

const dinheiro = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

export const reais = (centavos: number): string => `R$ ${dinheiro.format(centavos / 100)}`;

export const textoDasVagas = (a: Artista): string => {
  if (a.situacao !== "abertas") return `comissões ${a.situacao}`;
  const livres = vagasLivres(a);
  return livres === 0 ? "fila cheia" : livres === 1 ? "1 vaga" : `${livres} vagas`;
};

export const seloDePreco = (precoCentavos: number): Html => html`<p class="selo-preco">
  <svg viewBox="0 0 100 100" aria-hidden="true"><path d="${contorno}"/><circle cx="50" cy="50" r="39"/></svg>
  <span class="so-leitor">a partir de </span><span>${reais(precoCentavos)}</span>
</p>`;
