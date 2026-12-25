import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { artistaDe, artistas, categorias, servicos, vagasLivres } from "../src/conteudo/exemplos.js";
import { temasDoFaq } from "../src/conteudo/faq.js";
import { html } from "../src/html.js";
import { paginas } from "../src/paginas/index.js";
import { criarServidor } from "../src/servidor.js";

test("texto de fora não vira código na página", () => {
  const nome = `<script>alert("oi")</script>`;
  assert.equal(html`<p title="${nome}">${nome}</p>`.valor.includes("<script>"), false);
  assert.equal(html`${[html`<b>a</b>`, "<"]}${false}${null}${0}`.valor, "<b>a</b>&lt;0");
});

const paginasDoFaq = ["", "comissoes.html", "loja.html", "eventos.html", "niveis.html", "equipe.html", "perguntas.html"].map((a) => `/faq/${a}`);

test("todas as páginas abrem e o menu marca onde a pessoa está", async () => {
  const app = await criarServidor({ modoTeste: true });
  for (const pagina of paginas) {
    const r = await app.inject(pagina.caminho);
    assert.equal(r.statusCode, 200, pagina.caminho);
    if (!pagina.caminho.startsWith("/artista/")) assert.match(r.body, new RegExp(`href="${pagina.caminho}" aria-current="page"`));
    assert.equal(r.body.match(/<h1/g)?.length, 1, `um só h1 em ${pagina.caminho}`);
  }
  await app.close();
});

test("links e imagens internos apontam para algo que existe", async () => {
  const app = await criarServidor({ modoTeste: true });
  const corpos = new Map<string, string>();
  for (const c of [...paginas.map((p) => p.caminho), ...paginasDoFaq]) corpos.set(c, (await app.inject(c)).body);
  corpos.set("/faq/index.html", corpos.get("/faq/") ?? "");

  for (const [caminho, corpo] of corpos) {
    const ids = [...corpo.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `id repetido em ${caminho}`);

    for (const [, endereco = ""] of corpo.matchAll(/(?:href|src)="([^"]*)"/g)) {
      const url = new URL(endereco, `http://casa${caminho}`);
      if (url.host !== "casa" || endereco === "#") continue;
      const alvo = corpos.get(url.pathname);
      if (!alvo) {
        assert.equal((await app.inject(url.pathname)).statusCode, 200, `${caminho} aponta para ${endereco}`);
      } else if (url.hash) {
        assert.ok(alvo.includes(` id="${url.hash.slice(1)}"`), `${caminho} aponta para ${endereco}`);
      }
    }
  }
  await app.close();
});

test("o faq da comunidade abre, respeita as regras de segurança e leva de volta às comissões", async () => {
  const app = await criarServidor({ modoTeste: true });
  assert.equal((await app.inject("/faq")).headers.location, "/faq/");
  for (const caminho of paginasDoFaq) {
    const r = await app.inject(caminho);
    assert.equal(r.statusCode, 200, caminho);
    assert.match(r.body, /<a href="\/">/, caminho);
    assert.doesNotMatch(r.body, / style="|<script>|googleapis/, `${caminho} tem algo que o navegador bloquearia`);
  }
  const perguntas = (await app.inject("/faq/perguntas.html")).body;
  assert.equal(perguntas.match(/<details /g)?.length, temasDoFaq.reduce((soma, tema) => soma + tema.perguntas.length, 0));
  await app.close();
});

test("os exemplos combinam entre si", () => {
  for (const s of servicos) {
    assert.ok(artistaDe(s));
    assert.ok(categorias.some((c) => c.id === s.categoria), s.id);
  }
  for (const a of artistas) assert.ok(vagasLivres(a) >= 0 && vagasLivres(a) <= a.vagas, a.id);
});

test("endereço desconhecido mostra a página 404, sem escapar da pasta pública", async () => {
  const app = await criarServidor({ modoTeste: true });
  for (const url of ["/nao-existe", "/publico/../package.json", "/publico/%2e%2e/package.json", "/.env"]) {
    const r = await app.inject(url);
    assert.ok(r.statusCode >= 400 && r.statusCode < 500, `${url}: ${r.statusCode}`);
    assert.equal(r.body.includes("fastify"), false, url);
  }
  await app.close();
});

test("modo de teste avisa as pessoas e os buscadores; desligado, não", async () => {
  const teste = await criarServidor({ modoTeste: true });
  const r = await teste.inject("/");
  assert.match(String(r.headers["x-robots-tag"]), /noindex/);
  assert.match(r.body, /site em teste/);
  assert.match(String(r.headers["content-security-policy"]), /default-src 'self'/);
  await teste.close();

  const lancado = await criarServidor({ modoTeste: false });
  const s = await lancado.inject("/");
  assert.equal(s.headers["x-robots-tag"], undefined);
  assert.equal(s.body.includes("site em teste"), false);
  await lancado.close();
});

test("as cores de texto têm contraste suficiente", () => {
  const css = fs.readFileSync(path.join(import.meta.dirname, "../publico/estilo.css"), "utf8");
  const cor = (nome: string) => {
    const hex = css.match(new RegExp(`--${nome}: #([0-9A-F]{6})`))?.[1];
    assert.ok(hex, nome);
    const [r = 0, g = 0, b = 0] = [0, 2, 4].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const pares = [
    ["cafe", "marfim"], ["cafe", "baunilha"], ["cafe", "morango"],
    ["chocolate", "marfim"], ["chocolate", "baunilha"],
  ] as const;
  for (const [texto, fundo] of pares) {
    const [claro = 0, escuro = 0] = [cor(texto), cor(fundo)].sort((a, b) => b - a);
    assert.ok((claro + 0.05) / (escuro + 0.05) >= 4.5, `${texto} sobre ${fundo}`);
  }
});
