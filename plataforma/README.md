# plataforma de comissões da casa rabisco (em testes)

O site novo, feito em etapas. Fica separado: o site que está no ar são os arquivos da pasta de cima, e nada aqui mexe neles.

O **início** é a plataforma de comissões: vitrine, cardápio, página do artista e ateliê (planejamento). O site antigo virou o **FAQ da comunidade**, em `/faq/`, com as páginas e o visual dele.

**Etapa 1, em aprovação:** visual e navegação. Artistas, serviços, preços e pedidos são exemplos. Ainda não há login, banco de dados nem pedido de verdade.

## Como abrir

Precisa do Node 22 ou mais novo. Dentro desta pasta:

| Comando | O que faz |
| --- | --- |
| `npm install` | baixa o que o site usa (só na primeira vez) |
| `npm run dev` | abre o site em http://localhost:3000 e recarrega o servidor quando você salva |
| `npm test` | confere páginas, links, segurança e contraste das cores |
| `npm run previa` | junta tudo em `previa.html`, que abre no celular sem servidor |
| `npm run build` e `npm start` | versão final, a que vai para a hospedagem |

O `.env` é opcional nesta etapa. As opções estão explicadas no `.env.example`.

## Onde fica cada coisa

| Quero mudar | Arquivo |
| --- | --- |
| páginas do FAQ da comunidade (o site antigo) | `faq/` (o visual delas fica em `faq/style.css`) |
| página "perguntas" do FAQ | `src/conteudo/faq.ts` |
| artistas, serviços e pedidos de exemplo, categorias | `src/conteudo/exemplos.ts` |
| esboços das artes de exemplo | `src/paginas/desenhos.ts` |
| filtros do cardápio | `publico/cardapio.js` |
| botões do ateliê | `publico/atelie.js` |
| textos de uma página | `src/paginas/` (um arquivo por página) |
| menu, rodapé e faixa de teste | `src/paginas/moldura.ts` |
| cores, letras e espaços | `publico/estilo.css` (as cores ficam no começo) |
| molduras, friso e papel de parede | `ferramentas/ornamentos.py` (desenha e salva em `publico/imagens/`) |
| renda | `publico/imagens/renda.svg` |
| fita dos títulos e selo de preço | `src/paginas/pecas.ts` |
| convite do Discord | `src/config.ts` |
| segurança e endereços | `src/servidor.ts` |

## Como colocar uma arte sua

1. Salve a imagem em `publico/imagens/`, por exemplo `mascote.webp`.
2. Na página, troque `${espacoParaArte("mascote", "600 × 600", "morango")}` por
   `${html`<img class="tela" src="/publico/imagens/mascote.webp" alt="descreva a arte aqui">`}`.

Letras: Quicksand e, no FAQ, Dancing Script. As duas têm licença OFL (`publico/fontes/`).
