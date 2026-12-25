// Abre a pergunta certa quando o endereço aponta para ela (exemplo: /faq/perguntas.html#reembolso).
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
