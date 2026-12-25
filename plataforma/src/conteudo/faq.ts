import { html, type Html } from "../html.js";

// Todo o conteúdo do FAQ. Para mudar um texto, edite aqui.
// O "id" vira o endereço da pergunta (/faq#id): depois de publicado, evite trocar.

export interface Pergunta {
  id: string;
  pergunta: string;
  resposta: Html;
}

export interface Tema {
  id: string;
  nome: string;
  perguntas: readonly Pergunta[];
}

export const temasDoFaq: readonly Tema[] = [
  {
    id: "a-casa",
    nome: "a casa",
    perguntas: [
      {
        id: "o-que-e",
        pergunta: "o que é a casa rabisco?",
        resposta: html`<p>uma comunidade de arte no discord, feita por artistas, para artistas. é um cantinho para desenhar, aprender e vender arte.</p>
          <p>aqui você mostra o que cria, encontra gente para trocar ideia, participa de desafios e encomenda comissões de quem passou pela verificação.</p>`,
      },
      {
        id: "e-de-graca",
        pergunta: "é de graça?",
        resposta: html`<p>entrar na casa é de graça. você só paga se encomendar uma arte, e o valor é combinado antes.</p>`,
      },
      {
        id: "preciso-verificar",
        pergunta: "preciso de verificação para entrar?",
        resposta: html`<p>não! a verificação é só para quem quer abrir comissões. para participar, conversar e encomendar não precisa.</p>`,
      },
      {
        id: "quem-e-dede",
        pergunta: "quem é o dedé?",
        resposta: html`<p>é o mascote da casa e o bot do servidor. ele ajuda em cada passo das encomendas, faz os sorteios e cuida das cartas do correio.</p>`,
      },
    ],
  },
  {
    id: "encomendar",
    nome: "encomendar",
    perguntas: [
      {
        id: "quando-encomendar",
        pergunta: "quando posso encomendar?",
        resposta: html`<p>depois de 24 h no servidor. aí é só abrir o <code>/comissao</code>.</p>`,
      },
      {
        id: "como-pedir",
        pergunta: "como peço uma comissão?",
        resposta: html`<ol>
            <li><b>abra o painel.</b> no servidor, use <code>/comissao</code>. tudo acontece nos botões dele.</li>
            <li><b>escolha quem vai desenhar.</b> procure na galeria de artistas, no <code>/perfil</code>. dá para filtrar por especialidade ou ver só quem está com comissões abertas.</li>
            <li><b>leia os termos.</b> se a pessoa tiver termos de serviço, eles aparecem antes da ficha. o pedido só continua se você concordar, e a cópia aceita fica guardada na encomenda.</li>
            <li><b>preencha a ficha.</b> conte o que você quer. se for um personagem seu, dá para escolher uma das suas fichas de OC. quando o pedido for aprovado, o dedé cria um tópico privado só para vocês.</li>
            <li><b>acompanhe tudo.</b> em <b>minhas encomendas</b> você vê a ficha, pede revisão, confirma o recebimento e deixa o seu feedback.</li>
          </ol>`,
      },
      {
        id: "atraso",
        pergunta: "e se o artista atrasar ou sumir?",
        resposta: html`<p>o dedé lembra o artista antes do prazo e avisa as duas pessoas quando ele vence. se algo parecer errado, denuncie pela própria encomenda e a moderação recebe o caso.</p>`,
      },
      {
        id: "cancelar",
        pergunta: "dá para cancelar?",
        resposta: html`<p>dá, enquanto o pedido está na fila ou em andamento. leia antes os termos do artista, porque é lá que ele explica o reembolso, se tiver.</p>`,
      },
    ],
  },
  {
    id: "pagamento",
    nome: "pagamento e segurança",
    perguntas: [
      {
        id: "como-pago",
        pergunta: "como pago uma comissão?",
        resposta: html`<p>o pagamento é combinado direto com o artista, na conversa privada da encomenda. o valor combinado fica só como registro: o dedé não cobra nem recebe pagamento.</p>`,
      },
      {
        id: "reembolso",
        pergunta: "a casa rabisco garante reembolso?",
        resposta: html`<p><b>não.</b> nas comissões, o dinheiro vai direto do cliente para o artista. a casa rabisco não recebe, não guarda e não consegue devolver nenhum valor.</p>
          <p>antes de pagar, leia os termos do artista e deixe tudo combinado dentro da encomenda.</p>`,
      },
      {
        id: "denunciar",
        pergunta: "vi algo estranho. como denuncio?",
        resposta: html`<p>denuncie pela própria encomenda e a moderação recebe o caso. quem foi denunciado não fica sabendo quem denunciou.</p>`,
      },
      {
        id: "ia-e-plagio",
        pergunta: "pode arte feita por IA?",
        resposta: html`<p>não. arte feita por IA, plágio e cópias são proibidos. quem pede a verificação declara que as artes são suas e feitas sem IA.</p>`,
      },
    ],
  },
  {
    id: "verificacao",
    nome: "verificação",
    perguntas: [
      {
        id: "o-que-prova",
        pergunta: "o que a verificação prova?",
        resposta: html`<p>que a equipe conferiu a autoria: a pessoa mostrou provas de que as artes são dela. só quem passa por isso pode abrir comissões.</p>
          <p>ela não prova a identidade da pessoa e não garante que nunca haverá problema.</p>`,
      },
      {
        id: "como-verifica",
        pergunta: "como funciona a verificação?",
        resposta: html`<ol>
            <li>você pede a verificação com provas de que as artes são suas.</li>
            <li>as peritas analisam autoria, histórico e as obras.</li>
            <li>você ganha o selo e pode abrir comissões.</li>
          </ol>`,
      },
      {
        id: "requisitos",
        pergunta: "o que preciso para pedir?",
        resposta: html`<p>12 h no servidor e 3 obras na <b>galeria</b>. você manda 3 imagens de prova de autoria (camadas ou etapas da arte) e as peritas analisam.</p>`,
      },
      {
        id: "nao-passei",
        pergunta: "não passei. posso tentar de novo?",
        resposta: html`<p>pode! dá para pedir de novo depois de 3 dias.</p>`,
      },
    ],
  },
  {
    id: "para-artistas",
    nome: "para artistas",
    perguntas: [
      {
        id: "atelie",
        pergunta: "onde fica o meu ateliê?",
        resposta: html`<p>no botão <b>área do artista</b>, dentro do <code>/comissao</code>. o primeiro passo é a <a href="#verificacao">verificação</a>.</p>`,
      },
      {
        id: "servicos",
        pergunta: "como monto os meus serviços?",
        resposta: html`<p>na área do artista você monta o seu catálogo, com adicionais (os extras).</p>`,
      },
      {
        id: "termos",
        pergunta: "preciso ter termos de serviço?",
        resposta: html`<p>não é obrigatório, mas ajuda. cada edição vira uma versão nova, e as encomendas antigas continuam com a versão que foi aceita.</p>`,
      },
      {
        id: "fila",
        pergunta: "como cuido da fila e das vagas?",
        resposta: html`<p>abra, pause ou feche as comissões e defina as vagas. aprove ou recuse pedidos, inicie o trabalho (é aí que o prazo começa) e entregue.</p>
          <p>os feedbacks das comissões entregues rendem XP.</p>`,
      },
      {
        id: "portfolio",
        pergunta: "como mostro o meu portfólio?",
        resposta: html`<p>coloque as suas obras no <code>/perfil</code> e apareça na galeria de artistas da casa.</p>`,
      },
    ],
  },
  {
    id: "loja",
    nome: "loja oficial",
    perguntas: [
      {
        id: "o-que-e-loja",
        pergunta: "o que é a loja oficial?",
        resposta: html`<p>é a loja da própria casa rabisco, e quem atende é a dona do servidor. é diferente das comissões: para pedir arte a outra pessoa da comunidade, veja <a href="#encomendar">encomendar</a>.</p>`,
      },
      {
        id: "pedir-loja",
        pergunta: "como peço na loja?",
        resposta: html`<ol>
            <li><b>veja a tabela.</b> o <code>/loja</code> mostra os tipos de trabalho, cada um com imagem, prazo e adicionais.</li>
            <li><b>faça o pedido.</b> em <b>pedir este trabalho</b>, concorde com os termos, conte a sua ideia e mande referências. o dedé abre uma conversa privada com a dona da loja.</li>
            <li><b>receba o orçamento.</b> a estimativa da tabela não é o preço final: o valor certo vem no orçamento, com os itens, o prazo e a validade.</li>
            <li><b>aceite e pronto!</b> o aceite cria o seu pedido com aquele valor. em <b>meus pedidos</b> você acompanha cada um e pode cancelar antes de aceitar.</li>
          </ol>`,
      },
      {
        id: "vagas-loja",
        pergunta: "a loja tem limite de vagas?",
        resposta: html`<p>tem. a loja trabalha com vagas por mês, para dar conta de cada pedido com carinho.</p>`,
      },
      {
        id: "desconto-loja",
        pergunta: "tem desconto?",
        resposta: html`<p>quem dá boost no servidor (rabiscantes) ganha 20% de desconto, que já entra sozinho no orçamento.</p>`,
      },
    ],
  },
  {
    id: "eventos",
    nome: "eventos",
    perguntas: [
      {
        id: "desafios",
        pergunta: "o que são os desafios de OC?",
        resposta: html`<p>propostas para criar personagens, sem competição: não tem prêmio nem ranking. participa quem quiser, no seu tempo.</p>
          <ul>
            <li><b>sorteie um tema:</b> no <code>/dede</code>, abra <b>desafios de OC</b> e toque em <b>sortear desafio</b>. o dedé inventa um tema e uma condição só para você. dá para trocar e pôr ou tirar uma restrição.</li>
            <li><b>mostre o que fez:</b> <b>enviar minha criação</b> aceita desenho, história ou os dois. tudo fica na galeria dos desafios.</li>
            <li><b>desafios da casa:</b> às vezes a equipe lança um desafio para todo mundo. é só clicar em <b>participar</b> no cartão.</li>
          </ul>`,
      },
      {
        id: "amigo-secreto",
        pergunta: "como funciona o amigo secreto de arte?",
        resposta: html`<p>quando a equipe abre uma rodada:</p>
          <ol>
            <li><b>participe.</b> clique em <b>participar</b> no anúncio, no canal de desafios. a rodada precisa de pelo menos 3 pessoas.</li>
            <li><b>descubra quem você tirou.</b> o dedé sorteia e conta no privado, junto com as fichas de OC da pessoa.</li>
            <li><b>desenhe e entregue.</b> mande a arte com um recadinho pelo botão <b>entregar arte</b>. dá para trocar até a revelação.</li>
            <li><b>revelação!</b> no fim do prazo, o dedé mostra todas as artes.</li>
          </ol>`,
      },
      {
        id: "sorteios",
        pergunta: "como funcionam os sorteios?",
        resposta: html`<p>são feitos pelo dedé, no próprio servidor. algumas pessoas têm mais entradas:</p>
          <ul>
            <li>nível 70: 2 entradas</li>
            <li>nível 90: 3 entradas</li>
            <li>quem dá boost: +1 entrada</li>
          </ul>
          <p>alguns sorteios são exclusivos de quem dá boost. se você ganhar, confirme no botão <b>sou eu!</b> que aparece no resultado.</p>`,
      },
    ],
  },
  {
    id: "comunidade",
    nome: "comunidade",
    perguntas: [
      {
        id: "fichas-de-oc",
        pergunta: "posso guardar meus personagens?",
        resposta: html`<p>pode! guarde até 10 personagens em fichas de OC no <code>/perfil</code>, com detalhes e imagem de referência. elas também servem na hora de encomendar uma arte.</p>`,
      },
      {
        id: "trocas",
        pergunta: "como funcionam as trocas de arte?",
        resposta: html`<p>você faz uma arte para alguém e recebe outra em troca. fica no <code>/parcerias</code>, para quem tem 24 h no servidor.</p>`,
      },
      {
        id: "projetos",
        pergunta: "dá para criar em equipe?",
        resposta: html`<p>dá! monte uma equipe para um jogo, HQ, animação e mais, ou entre num projeto que precisa de você. também no <code>/parcerias</code>.</p>`,
      },
      {
        id: "mural",
        pergunta: "o que é o mural?",
        resposta: html`<p>um espaço para se apresentar e conhecer as pessoas da casa, com o <code>/mural</code>.</p>`,
      },
      {
        id: "correio",
        pergunta: "o que é o correio?",
        resposta: html`<p>cartas carinhosas entre membros, pelo <code>/correio</code>. dá para desligar o recebimento ou bloquear quem quiser.</p>`,
      },
    ],
  },
  {
    id: "niveis",
    nome: "níveis e benefícios",
    perguntas: [
      {
        id: "subir-de-nivel",
        pergunta: "como subo de nível?",
        resposta: html`<p>conversando no servidor! os níveis vêm do loritta. use <code>/beneficios</code> para ver o seu nível e o que ele já libera.</p>`,
      },
      {
        id: "o-que-libera",
        pergunta: "o que cada nível libera?",
        resposta: html`<p>cada benefício vale do nível dele para cima.</p>
          <dl class="niveis-lista">
            <div><dt>nível 5</dt><dd><b>reações:</b> reaja às mensagens no servidor inteiro.</dd></div>
            <div><dt>nível 20</dt><dd><b>mídias:</b> mande imagens e vídeos nos chats de conversa.</dd></div>
            <div><dt>nível 40</dt><dd><b>cores:</b> libera o canal das cores.</dd></div>
            <div><dt>nível 50</dt><dd><b>área vip:</b> entra na área vip.</dd></div>
            <div><dt>nível 70</dt><dd><b>sorteios:</b> participa com 2 entradas.</dd></div>
            <div><dt>nível 90</dt><dd><b>mais sorte:</b> participa dos sorteios com 3 entradas.</dd></div>
            <div><dt>nível 100</dt><dd><b>seu cargo:</b> crie o seu cargo com nome e cor, ou duas cores em degradê. o dedé mostra uma prévia antes de criar, e você pode convidar até 5 pessoas para dividir o cargo.</dd></div>
          </dl>`,
      },
      {
        id: "rabiscantes",
        pergunta: "o que rabiscantes ganham?",
        resposta: html`<p>rabiscantes são as pessoas que dão boost no servidor. elas ganham:</p>
          <ul>
            <li>área vip</li>
            <li>enviar mídia</li>
            <li>sorteios exclusivos</li>
            <li>+1 entrada nos sorteios</li>
            <li>xp triplo</li>
            <li>cores gradientes</li>
            <li>divulgar no canal divulgue</li>
            <li>20% de desconto na loja oficial e no patrocínio</li>
          </ul>`,
      },
    ],
  },
  {
    id: "equipe",
    nome: "equipe",
    perguntas: [
      {
        id: "quem-cuida",
        pergunta: "quem cuida da casa?",
        resposta: html`<p>a casa é cuidada por equipes. cada área tem uma curadoria, e cada equipe tem um artesão, que lidera, e os seus membros.</p>
          <ul>
            <li><b>moderadores:</b> cuidam das regras e das denúncias.</li>
            <li><b>aprendizes:</b> a moderação em treinamento.</li>
            <li><b>peritas:</b> analisam os pedidos de verificação de artistas.</li>
            <li><b>ilustradores e esteticistas:</b> cuidam do visual da casa, como as molduras do cartão e os temas de cada estação.</li>
            <li><b>festins:</b> eventos e desafios de OC.</li>
            <li><b>anfitriões:</b> recebem quem acabou de chegar.</li>
            <li><b>cronistas:</b> anúncios e artistas em destaque.</li>
            <li><b>embaixadores:</b> divulgação e parcerias.</li>
          </ul>
          <p>as áreas são quatro: moderação (moderadores, aprendizes e peritas), acervo (ilustradores e esteticistas), engajamento (festins e anfitriões) e vitrine (cronistas e embaixadores).</p>`,
      },
      {
        id: "entrar-na-equipe",
        pergunta: "como entro para a equipe?",
        resposta: html`<ol>
            <li><b>espere as inscrições abrirem.</b> cada equipe abre as suas por um tempo. o <code>/candidatar</code> mostra quais estão abertas agora.</li>
            <li><b>responda as perguntas.</b> são duas partes curtinhas: as gerais e as da equipe que você escolheu.</li>
            <li><b>espere a resposta.</b> a curadoria lê a sua candidatura, e o dedé avisa você no privado.</li>
          </ol>`,
      },
    ],
  },
];
