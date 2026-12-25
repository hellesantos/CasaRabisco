import fs from "node:fs";
import path from "node:path";
import { html, Html } from "../src/html.js";
import { cabecalho, faixaDeTeste, rodape } from "../src/paginas/moldura.js";
import { paginas } from "../src/paginas/index.js";

// Junta todas as páginas num arquivo só (previa.html), para abrir no celular sem servidor.
const raiz = path.join(import.meta.dirname, "..");
const ler = (arquivo: string) => fs.readFileSync(path.join(raiz, "publico", arquivo));
const tipos: Record<string, string> = { ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const embutir = (texto: string) =>
  texto.replace(/\/publico\/((?:imagens|fontes)\/[\w.-]+)/g, (_tudo, arquivo: string) =>
    `data:${tipos[path.extname(arquivo)]};base64,${ler(arquivo).toString("base64")}`
  );

const trocaDePagina = `
const telas = [...document.querySelectorAll("[data-tela]")];
function irPara(caminho, ancora) {
  const tela = telas.find((t) => t.dataset.tela === caminho);
  if (!tela) return;
  telas.forEach((t) => { t.hidden = t !== tela; });
  document.body.className = caminho === "/" ? "na-entrada" : "por-dentro";
  document.querySelectorAll(".menu a").forEach((a) => {
    if (a.getAttribute("href") === caminho) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  const alvo = ancora && document.getElementById(ancora);
  if (alvo) { if (alvo.tagName === "DETAILS") alvo.open = true; alvo.scrollIntoView(); }
  else window.scrollTo(0, 0);
}
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[href]");
  const destino = link && link.getAttribute("href");
  if (!destino || !/^[/#]/.test(destino)) return;
  e.preventDefault();
  const [caminho, ancora] = destino.split("#");
  irPara(caminho || telas.find((t) => !t.hidden).dataset.tela, ancora);
});`;

const documento = html`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>casa rabisco (prévia)</title>
<style>${new Html(ler("estilo.css").toString())}</style>
</head>
<body class="na-entrada">
${faixaDeTeste}
${cabecalho("/")}
${paginas.map((p) => html`<main data-tela="${p.caminho}"${p.caminho !== "/" && " hidden"}>${p.corpo}</main>`)}
${rodape}
<script>${new Html(ler("site.js").toString() + trocaDePagina)}</script>
</body>
</html>`;

const saida = path.join(raiz, "previa.html");
fs.writeFileSync(saida, embutir(documento.valor));
console.log(`prévia pronta: ${saida}`);
