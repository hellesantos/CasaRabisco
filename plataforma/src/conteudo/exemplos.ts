// EXEMPLOS. Nada aqui é de verdade: servem só para ver o visual enquanto não há banco de dados.
// Na etapa 3, o cardápio passa a ler os artistas e serviços cadastrados e este arquivo sai.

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

export const servicosDeExemplo = [
  { categoria: "ilustracao", nome: "busto colorido", artista: "artista de exemplo A", precoCentavos: 4500, vagas: 2, prazoDias: 10 },
  { categoria: "ilustracao", nome: "corpo inteiro", artista: "artista de exemplo B", precoCentavos: 9000, vagas: 1, prazoDias: 20 },
  { categoria: "pixel-art", nome: "ícone em pixel art", artista: "artista de exemplo C", precoCentavos: 2500, vagas: 0, prazoDias: 7 },
  { categoria: "design-grafico", nome: "banner para perfil", artista: "artista de exemplo A", precoCentavos: 6000, vagas: 3, prazoDias: 12 },
  { categoria: "concept-art", nome: "ficha de personagem", artista: "artista de exemplo B", precoCentavos: 12000, vagas: 1, prazoDias: 25 },
] as const;

export type ServicoDeExemplo = (typeof servicosDeExemplo)[number];

export const artistasDeExemplo = [
  { nome: "artista de exemplo A", faz: "ilustração e design gráfico", aberto: true },
  { nome: "artista de exemplo B", faz: "ilustração", aberto: true },
  { nome: "artista de exemplo C", faz: "pixel art", aberto: false },
] as const;
