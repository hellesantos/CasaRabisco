import path from "node:path";
import helmet from "@fastify/helmet";
import arquivos from "@fastify/static";
import Fastify, { type FastifyInstance } from "fastify";
import { paginas, paginaNaoEncontrada, paginaErro } from "./paginas/index.js";
import { paginaDePerguntas } from "./paginas/perguntas.js";
import { montarPagina, type Pagina } from "./paginas/moldura.js";

const pastaPublica = path.join(import.meta.dirname, "..", "publico");
// O site antigo da comunidade, que agora é o FAQ. Continua com as páginas e o visual dele.
const pastaDoFaq = path.join(import.meta.dirname, "..", "faq");

export interface OpcoesDoServidor {
  modoTeste: boolean;
  registrar?: boolean;
}

export async function criarServidor(opcoes: OpcoesDoServidor): Promise<FastifyInstance> {
  const { modoTeste } = opcoes;
  const app = Fastify({ logger: opcoes.registrar ?? false });

  // Cabeçalhos de segurança: o navegador só aceita código, estilo e imagem do próprio site.
  // A única conexão de fora é a do Discord, para a contagem de pessoas.
  await app.register(helmet, {
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", "data:"],
        fontSrc: ["'self'"],
        connectSrc: ["'self'", "https://discord.com"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
  });

  await app.register(arquivos, { root: pastaPublica, prefix: "/publico/", maxAge: "1h" });
  await app.register(arquivos, { root: pastaDoFaq, prefix: "/faq/", decorateReply: false });
  app.get("/faq", async (_pedido, resposta) => resposta.redirect("/faq/"));
  app.get("/faq/perguntas.html", async (_pedido, resposta) =>
    resposta.type("text/html; charset=utf-8").send(paginaDePerguntas.valor)
  );

  if (modoTeste) {
    app.addHook("onSend", async (_pedido, resposta) => {
      resposta.header("X-Robots-Tag", "noindex, nofollow");
    });
  }

  const mostrar = (pagina: Pagina) => montarPagina(pagina, { modoTeste }).valor;

  for (const pagina of paginas) {
    app.get(pagina.caminho, async (_pedido, resposta) =>
      resposta.type("text/html; charset=utf-8").send(mostrar(pagina))
    );
  }

  // O Railway usa este endereço para saber se o site está de pé.
  app.get("/saude", async () => ({ ok: true }));

  app.setNotFoundHandler(async (_pedido, resposta) =>
    resposta.code(404).type("text/html; charset=utf-8").send(mostrar(paginaNaoEncontrada))
  );

  // Se algo quebrar, o detalhe fica só no registro do servidor; a pessoa vê uma página simples.
  app.setErrorHandler(async (erro, pedido, resposta) => {
    const codigo = (erro as { statusCode?: number }).statusCode ?? 500;
    if (codigo < 500) {
      return resposta.code(codigo).type("text/html; charset=utf-8").send(mostrar(paginaNaoEncontrada));
    }
    pedido.log.error(erro);
    return resposta.code(500).type("text/html; charset=utf-8").send(mostrar(paginaErro));
  });

  return app;
}
