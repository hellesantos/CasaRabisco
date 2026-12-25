// Ateliê de exemplo: passa pedidos de etapa, conta vagas e marca os prazos. Nada é salvo.
(() => {
  const raiz = document.querySelector("[data-atelie]");
  if (!raiz) return;
  const etapas = [...raiz.querySelectorAll("[data-etapa]")];
  const aviso = raiz.querySelector("[data-aviso]");
  const saidaVagas = raiz.querySelector("[data-vagas]");
  const emAndamento = ["pagamento", "producao", "revisao"];
  let vagas = Number(saidaVagas.textContent);

  const pedidosDe = (etapa) => [...etapa.querySelectorAll("[data-pedido]")];

  function atualizar() {
    const ativos = etapas.filter((e) => emAndamento.includes(e.dataset.etapa)).flatMap(pedidosDe);
    const situacao = raiz.querySelector('[name="situacao"]:checked').value;
    const livres = Math.max(0, vagas - ativos.length);

    for (const etapa of etapas) etapa.querySelector("[data-conta]").textContent = pedidosDe(etapa).length;
    saidaVagas.textContent = vagas;
    raiz.querySelector('[data-vaga="-1"]').disabled = vagas <= ativos.length || vagas <= 1;
    raiz.querySelector("[data-ocupadas]").textContent =
      `${ativos.length} ${ativos.length === 1 ? "ocupada" : "ocupadas"}, ` +
      (situacao === "abertas" ? `${livres} ${livres === 1 ? "livre" : "livres"}` : `pedidos ${situacao === "pausadas" ? "pausados" : "fechados"}`);

    const total = ativos.reduce((soma, p) => soma + Number(p.dataset.preco), 0) / 100;
    raiz.querySelector("[data-combinado]").textContent = `R$ ${total.toLocaleString("pt-BR")}`;

    // calendário: um marcador por pedido que ainda não foi entregue
    raiz.querySelectorAll("[data-dia]").forEach((dia) => {
      const doDia = etapas.filter((e) => e.dataset.etapa !== "entregue").flatMap(pedidosDe).filter((p) => p.dataset.prazo === dia.dataset.dia);
      dia.classList.toggle("com-prazo", doDia.length > 0);
      dia.querySelector(".dia-prazos").textContent = doDia.map((p) => p.dataset.pedido).join(" ");
    });

    for (const [i, etapa] of etapas.entries()) {
      for (const pedido of pedidosDe(etapa)) {
        pedido.querySelector("button")?.remove();
        if (!etapa.dataset.proximo) continue;
        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = etapa.dataset.proximo;
        botao.setAttribute("aria-label", `${etapa.dataset.proximo} do ${pedido.dataset.pedido}`);
        botao.disabled = etapa.dataset.etapa === "responder" && livres === 0;
        botao.addEventListener("click", () => {
          const destino = etapas[i + 1];
          destino.querySelector("ul").prepend(pedido);
          atualizar();
          aviso.textContent = `${pedido.dataset.pedido} foi para ${destino.querySelector("h3").firstChild.textContent.trim()}.`;
          pedido.querySelector("button")?.focus({ preventScroll: true });
        });
        pedido.append(botao);
      }
    }
  }

  raiz.querySelectorAll("[data-vaga]").forEach((b) =>
    b.addEventListener("click", () => { vagas = Math.min(20, vagas + Number(b.dataset.vaga)); atualizar(); })
  );
  raiz.querySelectorAll('[name="situacao"]').forEach((r) => r.addEventListener("change", atualizar));
  atualizar();
})();
