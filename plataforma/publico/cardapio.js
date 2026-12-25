// Filtros do cardápio. Sem este arquivo, a página mostra todos os serviços.
(() => {
  const form = document.querySelector("[data-filtros]");
  if (!form) return;
  const lista = document.querySelector("[data-pratos]");
  const pratos = [...lista.querySelectorAll("[data-servico]")];
  const achados = document.querySelector("[data-achados]");
  const nada = document.querySelector("[data-nada]");
  // "ícone" e "icone" contam como a mesma palavra
  const simples = (texto) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

  function filtrar() {
    const f = Object.fromEntries(new FormData(form));
    const palavras = simples(f.busca || "").split(/\s+/).filter(Boolean);
    let quantos = 0;
    for (const prato of pratos) {
      const d = prato.dataset;
      const texto = simples(d.texto);
      const serve =
        palavras.every((p) => texto.includes(p)) &&
        (!f.categoria || d.categoria === f.categoria) &&
        (!f.estilo || d.estilo === f.estilo) &&
        (!f.ate || Number(d.preco) <= Number(f.ate) * 100) &&
        (!f.vagas || Number(d.vagas) > 0);
      prato.hidden = !serve;
      if (serve) quantos++;
    }
    const campo = f.ordem || "ordem";
    lista.append(...[...pratos].sort((a, b) => a.dataset[campo] - b.dataset[campo]));
    achados.textContent = quantos === 1 ? "1 serviço" : `${quantos} serviços`;
    nada.hidden = quantos > 0;
  }

  // Lê os filtros do endereço, como /cardapio?categoria=pixel-art
  function lerEndereco(busca) {
    const params = new URLSearchParams(busca);
    form.reset();
    for (const [nome, valor] of params) {
      const campo = form.elements.namedItem(nome);
      if (!campo) continue;
      if (campo.type === "checkbox") campo.checked = valor === campo.value;
      else campo.value = valor;
    }
    filtrar();
  }

  function guardarEndereco() {
    const params = new URLSearchParams([...new FormData(form)].filter(([, valor]) => valor));
    try { history.replaceState(null, "", params.size ? `?${params}` : location.pathname); } catch { /* prévia em arquivo */ }
  }

  form.addEventListener("input", () => { filtrar(); guardarEndereco(); });
  form.addEventListener("submit", (e) => { e.preventDefault(); filtrar(); guardarEndereco(); });
  document.querySelector("[data-limpar]").addEventListener("click", () => { form.reset(); filtrar(); guardarEndereco(); form.elements.busca.focus(); });
  document.addEventListener("filtrar-cardapio", (e) => lerEndereco(e.detail));
  lerEndereco(location.search);
})();
