// Liga o logo, os botões de convite e a contagem de pessoas (direto do Discord).
(function () {
  const config = window.CASA_RABISCO || {};

  // brilhinhos do overlay: as mesmas posições em todas as páginas
  const brilhos = document.querySelector(".brilhos");
  if (brilhos && !brilhos.children.length) {
    [
      [6, 12, 3.2, 0], [18, 64, 4.1, 1.2], [31, 28, 3.6, 2.1], [44, 82, 4.4, 0.6],
      [57, 9, 3.9, 1.7], [68, 47, 3.3, 2.6], [79, 73, 4.6, 0.3], [91, 22, 3.5, 1.9],
      [12, 90, 4.2, 2.9], [86, 95, 3.7, 1.1], [50, 40, 4.8, 3.3], [25, 5, 3.4, 2.4],
    ].forEach(([x, y, t, d]) => {
      const s = document.createElement("span");
      s.style.cssText = `--x:${x}%;--y:${y}%;--t:${t}s;--d:${d}s`;
      brilhos.appendChild(s);
    });
  }

  document.querySelectorAll("[data-logo]").forEach((img) => {
    img.src = config.logo;
  });

  const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // rastro de brilhos atrás do mouse (só no computador)
  if (!calmo && window.matchMedia("(pointer: fine)").matches) {
    let ultimo = 0, ux = 0, uy = 0, conta = 0;
    window.addEventListener("pointermove", (e) => {
      const agora = performance.now();
      if (agora - ultimo < 35 || Math.hypot(e.clientX - ux, e.clientY - uy) < 16) return;
      ultimo = agora; ux = e.clientX; uy = e.clientY;
      const b = document.createElement("span");
      b.className = conta++ % 2 ? "rastro rastro-rosa" : "rastro";
      b.style.left = `${e.clientX + (Math.random() * 10 - 5)}px`;
      b.style.top = `${e.clientY + (Math.random() * 10 - 5)}px`;
      b.addEventListener("animationend", () => b.remove());
      document.body.appendChild(b);
    }, { passive: true });
  }

  // o dedé no cantinho: fala sozinho só na primeira visita. depois, o primeiro clique em cada
  // página mostra a fala daquela página, e os próximos mostram outras
  const pagina = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  const boasVindas = {
    index: "oi… eu sou o dedé, o mascote da casa ♡\nclica em mim se quiser conversar",
    comissoes: "aqui só vende quem foi verificado…\nentão dá pra pedir com calma ♡",
    loja: "a loja é da dona da casa ♡\no pedido passa por mim, viu?",
    eventos: "desafio de OC aqui é sem pressa…\nparticipa quem quiser ♡",
    niveis: "os níveis sobem conversando…\nfico feliz quando vejo você por aqui",
    perguntas: "pode perguntar…\neu conto o que sei ♡",
    equipe: "arrumei mais uma cadeira aqui ♡\nquer ajudar a cuidar da casa?",
  };
  const falas = [
    "eu guardo todos os rabiscos que encontro…\ntenho uma pastinha cheia",
    "hoje tentei desenhar uma folha\ne saiu… um cogumelo",
    "fico sem jeito com muita gente\nmas aqui é aconchegante",
    "adoro passear pela galeria…\ncada artista tem um jeitinho, né?",
    "adoro ver arte nova saindo daqui",
    "tem cada coisa linda por aqui…",
    "trocar arte é um jeito bonito de fazer amizade",
    "criar em equipe é tão gostoso…",
    "comissão concluída é a minha parte favorita ♡",
  ];
  const dede = document.createElement("div");
  dede.className = "dede";
  dede.innerHTML = `
    <p class="dede-balao escondido" aria-live="polite"><span class="dede-nome">dedé</span><span class="dede-texto"></span><button class="dede-fechar" type="button" aria-label="fechar o balão">×</button></p>
    <button class="dede-botao" type="button" aria-label="falar com o dedé"><img src="assets/cervinho.webp" alt=""></button>`;
  document.body.appendChild(dede);
  const balao = dede.querySelector(".dede-balao");
  const texto = dede.querySelector(".dede-texto");
  let timer, atual = -1, jaFalou = false;
  const mostrar = (frase) => {
    texto.textContent = frase;
    balao.classList.remove("escondido");
    clearTimeout(timer);
    timer = setTimeout(() => balao.classList.add("escondido"), 7000);
  };
  dede.querySelector(".dede-botao").addEventListener("click", () => {
    if (!jaFalou && boasVindas[pagina]) {
      jaFalou = true;
      mostrar(boasVindas[pagina]);
      return;
    }
    let i;
    do { i = Math.floor(Math.random() * falas.length); } while (i === atual && falas.length > 1);
    atual = i;
    mostrar(falas[i]);
  });
  dede.querySelector(".dede-fechar").addEventListener("click", () => {
    clearTimeout(timer);
    balao.classList.add("escondido");
  });
  let jaVisitou = false;
  try {
    jaVisitou = localStorage.getItem("dede-oi") === "1";
    localStorage.setItem("dede-oi", "1");
  } catch (_) {}
  if (!jaVisitou) {
    setTimeout(() => {
      if (jaFalou) return;
      jaFalou = true;
      mostrar(boasVindas[pagina] || falas[0]);
    }, 1200);
  }

  const convite = (config.convite || "").trim();
  document.querySelectorAll("[data-convite]").forEach((a) => {
    if (convite) {
      a.href = `https://discord.gg/${convite}`;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.title = "o convite ainda não foi configurado (config.js)";
    }
  });

  if (!convite) return;
  fetch(`https://discord.com/api/v10/invites/${encodeURIComponent(convite)}?with_counts=true`)
    .then((r) => (r.ok ? r.json() : null))
    .then((dados) => {
      if (!dados || !dados.approximate_member_count) return;
      const el = document.querySelector("[data-contagem]");
      if (!el) return;
      const total = dados.approximate_member_count.toLocaleString("pt-BR");
      const online = (dados.approximate_presence_count || 0).toLocaleString("pt-BR");
      el.textContent = `${total} pessoas na casa · ${online} online agora`;
      el.hidden = false;
    })
    .catch(() => {});
})();
