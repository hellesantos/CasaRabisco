// O site funciona sem este arquivo. Ele só acrescenta três confortos.

// 1. Abre a pergunta certa quando o endereço aponta para ela (exemplo: /faq#reembolso).
function abrirPerguntaDoEndereco() {
  const id = decodeURIComponent(location.hash.slice(1));
  const alvo = id && document.getElementById(id);
  if (alvo instanceof HTMLDetailsElement) {
    alvo.open = true;
    alvo.scrollIntoView();
  }
}
abrirPerguntaDoEndereco();
window.addEventListener("hashchange", abrirPerguntaDoEndereco);

// 2. Botão "abrir todas" de cada tema do FAQ.
document.querySelectorAll("[data-abrir-todas]").forEach((botao) => {
  const perguntas = [...document.getElementById(botao.dataset.abrirTodas).querySelectorAll("details")];
  const acertarTexto = () => {
    botao.textContent = perguntas.every((p) => p.open) ? "fechar todas" : "abrir todas";
  };
  botao.hidden = false;
  botao.addEventListener("click", () => {
    const abrir = !perguntas.every((p) => p.open);
    perguntas.forEach((p) => { p.open = abrir; });
  });
  perguntas.forEach((p) => p.addEventListener("toggle", acertarTexto));
});

// 3. Quantas pessoas estão na casa, direto do Discord. Se não der, a linha continua escondida.
const contagem = document.querySelector("[data-contagem]");
const convite = document.querySelector('a[href^="https://discord.gg/"]');
if (contagem && convite) {
  const codigo = new URL(convite.href).pathname.slice(1);
  fetch(`https://discord.com/api/v10/invites/${encodeURIComponent(codigo)}?with_counts=true`)
    .then((resposta) => (resposta.ok ? resposta.json() : null))
    .then((dados) => {
      if (!dados?.approximate_member_count) return;
      const total = dados.approximate_member_count.toLocaleString("pt-BR");
      const online = (dados.approximate_presence_count ?? 0).toLocaleString("pt-BR");
      contagem.textContent = `${total} pessoas na casa, ${online} online agora`;
      contagem.hidden = false;
    })
    .catch(() => {});
}
