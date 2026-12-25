import fs from "node:fs";
import path from "node:path";
import { html, Html } from "../src/html.js";
import { cabecalho, faixaDeTeste, overlay, rodape } from "../src/paginas/moldura.js";
import { paginas } from "../src/paginas/index.js";
import { paginaDePerguntas } from "../src/paginas/perguntas.js";

// Junta todas as páginas num arquivo só (previa.html), para abrir no celular sem servidor.
const raiz = path.join(import.meta.dirname, "..");
const ler = (...arquivo: string[]) => fs.readFileSync(path.join(raiz, ...arquivo));
const tipos: Record<string, string> = { ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const emDados = (...arquivo: string[]) => `data:${tipos[path.extname(arquivo.at(-1) ?? "")]};base64,${ler(...arquivo).toString("base64")}`;
const embutir = (texto: string) =>
  texto.replace(/\/publico\/((?:imagens|fontes)\/[\w.-]+)/g, (_tudo, arquivo: string) => emDados("publico", arquivo));

// As páginas do FAQ têm o estilo delas, então abrem num quadro à parte, por cima das outras.
const paginasDoFaq = Object.fromEntries(
  fs.readdirSync(path.join(raiz, "faq")).filter((a) => a.endsWith(".html")).map((a) => [a, ler("faq", a).toString()])
);
paginasDoFaq["perguntas.html"] = paginaDePerguntas.valor;
const faq = {
  paginas: paginasDoFaq,
  imagens: Object.fromEntries(fs.readdirSync(path.join(raiz, "faq", "assets")).map((a) => [a, emDados("faq", "assets", a)])),
  estilo: embutir(ler("faq", "style.css").toString()),
  config: ler("faq", "config.js").toString(),
  codigo: ler("faq", "site.js").toString().replace(/const pagina = .*/, "const pagina = window.PAGINA;"),
};
// "<" vira \u003c para o texto das páginas não fechar o <script> onde ele está guardado.
const dadosDoFaq = JSON.stringify(faq).replaceAll("<", "\\u003c");

const navegacao = `
const telas = [...document.querySelectorAll("[data-tela]")];
const quadroDoFaq = document.querySelector("[data-faq]");
const FAQ = ${dadosDoFaq};
const comImagens = (t) => t.replace(/assets\\/([\\w.-]+)/g, (tudo, a) => FAQ.imagens[a] || tudo);
const fecha = "</" + "script>";
const dentroDoFaq = (arquivo, ancora) =>
  "<script>window.PAGINA=" + JSON.stringify(arquivo.replace(".html", "")) + fecha +
  "<script>" + comImagens(FAQ.config) + fecha + "<script>" + comImagens(FAQ.codigo) + fecha +
  "<script>(" + function (ancora) {
    const mostrar = (id) => { const a = id && document.getElementById(id); if (a) { if (a.tagName === "DETAILS") a.open = true; a.scrollIntoView(); } };
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      const destino = link && link.getAttribute("href");
      if (!destino || /^https?:/.test(destino)) return;
      e.preventDefault();
      if (destino[0] === "#") mostrar(destino.slice(1));
      else parent.postMessage({ irPara: destino[0] === "/" ? destino : "/faq/" + destino }, "*");
    });
    addEventListener("load", () => mostrar(ancora));
  } + ")(" + JSON.stringify(ancora || "") + ")" + fecha;

function abrirFaq(arquivo, ancora) {
  const pagina = FAQ.paginas[arquivo || "index.html"];
  if (!pagina) return;
  quadroDoFaq.srcdoc = comImagens(pagina)
    .replace(/<script src="[^"]*">\\s*<\\/script>/g, "")
    .replace(/<link rel="stylesheet"[^>]*>/, () => "<style>" + comImagens(FAQ.estilo) + "</style>")
    .replace("</body>", () => dentroDoFaq(arquivo || "index.html", ancora) + "</body>");
  quadroDoFaq.hidden = false;
  document.documentElement.classList.add("no-faq");
}

function irPara(endereco) {
  const [semAncora, ancora] = endereco.split("#");
  const [escrito, busca] = semAncora.split("?");
  const atual = telas.find((t) => !t.hidden);
  const caminho = escrito || atual.dataset.tela;
  if (caminho.startsWith("/faq/")) return abrirFaq(caminho.slice(5), ancora);
  const tela = telas.find((t) => t.dataset.tela === caminho);
  if (!tela) return;
  quadroDoFaq.hidden = true;
  document.documentElement.classList.remove("no-faq");
  telas.forEach((t) => { t.hidden = t !== tela; });
  document.querySelectorAll(".menu a").forEach((a) => {
    if (a.getAttribute("href") === caminho) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (caminho === "/cardapio") document.dispatchEvent(new CustomEvent("filtrar-cardapio", { detail: busca || "" }));
  const alvo = ancora && tela.querySelector("#" + CSS.escape(ancora));
  if (alvo) alvo.scrollIntoView();
  else window.scrollTo(0, 0);
}
document.addEventListener("click", (e) => {
  const link = e.target.closest("a[href]");
  const destino = link && link.getAttribute("href");
  if (!destino || !/^[/#]/.test(destino)) return;
  e.preventDefault();
  irPara(destino);
});
document.addEventListener("submit", (e) => {
  if (e.defaultPrevented) return;
  e.preventDefault();
  irPara(e.target.getAttribute("action") + "?" + new URLSearchParams(new FormData(e.target)));
});
addEventListener("message", (e) => { if (e.source === quadroDoFaq.contentWindow && e.data && e.data.irPara) irPara(e.data.irPara); });`;

const codigos = ["site.js", ...new Set(paginas.flatMap((p) => p.codigos ?? []))];
const documento = html`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>casa rabisco (prévia)</title>
<style>${new Html(embutir(ler("publico", "estilo.css").toString()))}
[data-faq] { position: fixed; z-index: 50; inset: 0; width: 100%; height: 100%; border: 0; background: #5b382b; }
[data-faq][hidden] { display: none; }
.no-faq { overflow: hidden; }</style>
</head>
<body>
${new Html(embutir(html`${faixaDeTeste}
${cabecalho("/")}
${paginas.map((p) => html`<main data-tela="${p.caminho}"${p.caminho !== "/" && " hidden"}>${p.corpo}</main>`)}
${rodape}`.valor))}
${overlay}
<iframe data-faq title="faq da comunidade" hidden></iframe>
${codigos.map((c) => html`<script>${new Html(ler("publico", c).toString())}</script>`)}
<script>${new Html(navegacao)}</script>
</body>
</html>`;

const saida = path.join(raiz, "previa.html");
fs.writeFileSync(saida, documento.valor);
console.log(`prévia pronta: ${saida} (${Math.round(fs.statSync(saida).size / 1024)} KB)`);
