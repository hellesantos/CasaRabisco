// EXEMPLOS. Nada aqui é de verdade: servem só para ver o site funcionando enquanto não há banco de dados.
// Quando os artistas puderem se cadastrar, as páginas passam a ler do banco e este arquivo sai.

import type { Desenho } from "../paginas/desenhos.js";

// As mesmas especialidades que o dedé já usa na galeria.
export const categorias = [
  { id: "ilustracao", nome: "ilustração" },
  { id: "pintura-digital", nome: "pintura digital" },
  { id: "pixel-art", nome: "pixel art" },
  { id: "animacao", nome: "animação" },
  { id: "design-grafico", nome: "design gráfico" },
  { id: "concept-art", nome: "concept art" },
  { id: "modelagem-3d", nome: "modelagem 3D" },
  { id: "escrita", nome: "escrita" },
  { id: "outras", nome: "outras" },
] as const;

export const estilos = ["anime", "cartoon", "semirrealista", "pixel"] as const;

export type Situacao = "abertas" | "pausadas" | "fechadas";

export interface Artista {
  id: string;
  nome: string;
  faz: string;
  bio: string;
  situacao: Situacao;
  vagas: number;
  ocupadas: number;
  concluidos: number;
  cor: "marfim" | "rosa";
  obras: readonly Desenho[];
  regras: { faco: readonly string[]; naoFaco: readonly string[]; combinados: readonly string[] };
}

const regras = {
  faco: ["personagens originais", "presentes e avatares"],
  naoFaco: ["cópia do estilo de outra pessoa", "arte feita por IA"],
  combinados: ["o trabalho começa depois do pagamento confirmado", "2 revisões incluídas", "reembolso: combinar antes de pagar"],
} as const;

export const artistas: readonly Artista[] = [
  { id: "exemplo-a", nome: "artista exemplo A", faz: "ilustração e design", bio: "aqui entra a apresentação que a pessoa escrever sobre ela e o que gosta de desenhar.", situacao: "abertas", vagas: 4, ocupadas: 2, concluidos: 12, cor: "marfim", obras: ["busto", "cenario", "banner", "corpo", "ficha", "busto"], regras },
  { id: "exemplo-b", nome: "artista exemplo B", faz: "personagens", bio: "aqui entra a apresentação que a pessoa escrever sobre ela e o que gosta de desenhar.", situacao: "abertas", vagas: 3, ocupadas: 2, concluidos: 5, cor: "rosa", obras: ["ficha", "corpo", "busto", "corpo"], regras },
  { id: "exemplo-c", nome: "artista exemplo C", faz: "pixel art e animação", bio: "aqui entra a apresentação que a pessoa escrever sobre ela e o que gosta de desenhar.", situacao: "pausadas", vagas: 2, ocupadas: 2, concluidos: 3, cor: "rosa", obras: ["pixel", "animacao", "pixel", "cenario"], regras },
];

export interface Servico {
  id: string;
  artista: string;
  nome: string;
  categoria: (typeof categorias)[number]["id"];
  estilo: (typeof estilos)[number];
  precoCentavos: number;
  prazoDias: number;
  desenho: Desenho;
}

export const servicos: readonly Servico[] = [
  { id: "s1", artista: "exemplo-a", nome: "busto colorido", categoria: "ilustracao", estilo: "anime", precoCentavos: 4500, prazoDias: 10, desenho: "busto" },
  { id: "s2", artista: "exemplo-b", nome: "corpo inteiro", categoria: "ilustracao", estilo: "semirrealista", precoCentavos: 9000, prazoDias: 20, desenho: "corpo" },
  { id: "s3", artista: "exemplo-b", nome: "ficha de personagem", categoria: "concept-art", estilo: "anime", precoCentavos: 12000, prazoDias: 25, desenho: "ficha" },
  { id: "s4", artista: "exemplo-a", nome: "cenário simples", categoria: "pintura-digital", estilo: "semirrealista", precoCentavos: 15000, prazoDias: 30, desenho: "cenario" },
  { id: "s5", artista: "exemplo-a", nome: "banner para perfil", categoria: "design-grafico", estilo: "cartoon", precoCentavos: 6000, prazoDias: 12, desenho: "banner" },
  { id: "s6", artista: "exemplo-c", nome: "ícone em pixel", categoria: "pixel-art", estilo: "pixel", precoCentavos: 2500, prazoDias: 7, desenho: "pixel" },
  { id: "s7", artista: "exemplo-c", nome: "gif curtinho", categoria: "animacao", estilo: "pixel", precoCentavos: 8000, prazoDias: 21, desenho: "animacao" },
  { id: "s8", artista: "exemplo-b", nome: "ícone de rosto", categoria: "ilustracao", estilo: "cartoon", precoCentavos: 3000, prazoDias: 8, desenho: "busto" },
];

export const artistaDe = (servico: Servico): Artista => {
  const artista = artistas.find((a) => a.id === servico.artista);
  if (!artista) throw new Error(`serviço ${servico.id} sem artista`);
  return artista;
};

export const vagasLivres = (a: Artista): number => (a.situacao === "abertas" ? Math.max(0, a.vagas - a.ocupadas) : 0);

// As etapas de um pedido, na ordem. "proximo" é o texto do botão que leva à etapa seguinte.
export const etapas = [
  { id: "responder", nome: "para responder", proximo: "aceitar pedido" },
  { id: "pagamento", nome: "esperando pix", proximo: "confirmar pix" },
  { id: "producao", nome: "em produção", proximo: "enviar rascunho" },
  { id: "revisao", nome: "em revisão", proximo: "entregar" },
  { id: "entregue", nome: "entregue", proximo: null },
] as const;

export const pedidosDeExemplo = [
  { codigo: "EX-05", servico: "ícone de rosto", cliente: "cliente exemplo 5", etapa: "responder", precoCentavos: 3000, emDias: 16 },
  { codigo: "EX-04", servico: "busto colorido", cliente: "cliente exemplo 4", etapa: "pagamento", precoCentavos: 4500, emDias: 12 },
  { codigo: "EX-03", servico: "cenário simples", cliente: "cliente exemplo 3", etapa: "producao", precoCentavos: 15000, emDias: 9 },
  { codigo: "EX-02", servico: "banner para perfil", cliente: "cliente exemplo 2", etapa: "revisao", precoCentavos: 6000, emDias: 3 },
  { codigo: "EX-01", servico: "busto colorido", cliente: "cliente exemplo 1", etapa: "entregue", precoCentavos: 4500, emDias: -2 },
] as const;
