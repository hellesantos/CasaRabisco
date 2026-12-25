import { conviteDiscord } from "../config.js";
import { html, type Html } from "../html.js";

export interface Pagina {
  caminho: string;
  titulo: string;
  descricao: string;
  corpo: Html;
  /** Arquivos de /publico usados só por esta página. */
  codigos?: readonly string[];
}

export const linkDiscord = `https://discord.gg/${conviteDiscord}`;

const menu = [
  { caminho: "/", nome: "início" },
  { caminho: "/cardapio", nome: "cardápio" },
  { caminho: "/atelie", nome: "ateliê" },
  { caminho: "/conta", nome: "conta" },
  { caminho: "/faq/", nome: "faq" },
] as const;

export const cabecalho = (atual: string): Html => html`<header class="topo">
  <a class="marca" href="/"><img src="/publico/imagens/logo.png" alt="casa rabisco" width="254" height="254"></a>
  <nav class="menu" aria-label="páginas do site">
    ${menu.map(
      (item) =>
        html`<a href="${item.caminho}"${item.caminho === atual && html` aria-current="page"`}>${item.nome}</a>`
    )}
  </nav>
  <div class="renda" aria-hidden="true"></div>
</header>`;

// O overlay do site: brilhinhos por cima da página toda. Não atrapalha o toque.
export const overlay = html`<div class="brilhos" aria-hidden="true">${Array.from({ length: 12 }, () => html`<span></span>`)}</div>`;

export const faixaDeTeste = html`<p class="aviso-teste">
  site em teste: artistas, preços e pedidos são <strong>exemplos</strong>.
</p>`;

export const rodape = html`<footer class="rodape">
  <div class="renda" aria-hidden="true"></div>
  <div class="largura rodape-dentro">
    <img src="/publico/imagens/logo.png" alt="" width="254" height="254" loading="lazy">
    <nav aria-label="links do rodapé">
      <a href="/">início</a>
      <a href="/cardapio">cardápio</a>
      <a href="/atelie">ateliê</a>
      <a href="/conta">conta</a>
      <a href="/faq/">faq da comunidade</a>
      <a href="${linkDiscord}" target="_blank" rel="noopener">discord</a>
    </nav>
    <p>nas comissões, o pagamento é direto entre cliente e artista. a casa rabisco não recebe, não guarda e não devolve dinheiro.</p>
    <p>logo por c3ntopeia</p>
  </div>
</footer>`;

export function montarPagina(pagina: Pagina, opcoes: { modoTeste: boolean }): Html {
  const titulo = pagina.caminho === "/" ? "casa rabisco" : `${pagina.titulo} · casa rabisco`;
  return html`<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${titulo}</title>
  <meta name="description" content="${pagina.descricao}">
  ${opcoes.modoTeste && html`<meta name="robots" content="noindex, nofollow">`}
  <meta name="theme-color" content="#49352D">
  <link rel="icon" href="/publico/imagens/logo.png">
  <link rel="preload" href="/publico/fontes/quicksand.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/publico/estilo.css">
  ${["site.js", ...(pagina.codigos ?? [])].map((c) => html`<script src="/publico/${c}" defer></script>`)}
</head>
<body>
  <a class="pular" href="#conteudo">pular para o conteúdo</a>
  ${opcoes.modoTeste && faixaDeTeste}
  ${cabecalho(pagina.caminho)}
  <main id="conteudo" tabindex="-1">${pagina.corpo}</main>
  ${rodape}
  ${overlay}
</body>
</html>`;
}
