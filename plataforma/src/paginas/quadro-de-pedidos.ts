import { etapas, pedidosDeExemplo } from "../conteudo/exemplos.js";
import { html, type Html } from "../html.js";
import { reais } from "./pecas.js";

const DIA = 86_400_000;
const dataCurta = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", timeZone: "America/Sao_Paulo" });
// "2026-12-25" no fuso do Brasil: o formato sueco já é esse.
const chaveDoDia = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" });

// Cada pedido é uma comanda de cafeteria.
export const comanda = (p: (typeof pedidosDeExemplo)[number], hoje: Date): Html => {
  const prazo = new Date(hoje.getTime() + p.emDias * DIA);
  return html`<li class="comanda" data-pedido="${p.codigo}" data-preco="${p.precoCentavos}" data-prazo="${chaveDoDia.format(prazo)}">
    <p class="comanda-codigo"><span>${p.codigo}</span> <span>${reais(p.precoCentavos)}</span></p>
    <h4>${p.servico}</h4>
    <p>${p.cliente}</p>
    <p>prazo: ${dataCurta.format(prazo)}</p>
  </li>`;
};

export const quadroDePedidos = (hoje: Date): Html => html`<div class="quadro-pedidos" data-quadro>
  ${etapas.map((e) => {
    const pedidos = pedidosDeExemplo.filter((p) => p.etapa === e.id);
    return html`<section class="etapa" data-etapa="${e.id}" data-proximo="${e.proximo ?? ""}" aria-labelledby="etapa-${e.id}">
      <h3 id="etapa-${e.id}">${e.nome} <span class="etapa-conta" data-conta>${pedidos.length}</span></h3>
      <ul>${pedidos.map((p) => comanda(p, hoje))}</ul>
    </section>`;
  })}
</div>`;

// As próximas cinco semanas, começando no domingo desta semana.
export const calendario = (hoje: Date): Html => {
  const chaveHoje = chaveDoDia.format(hoje);
  const meioDia = new Date(`${chaveHoje}T12:00:00-03:00`);
  const inicio = new Date(meioDia.getTime() - meioDia.getUTCDay() * DIA);
  const dias = Array.from({ length: 35 }, (_, i) => new Date(inicio.getTime() + i * DIA));
  return html`<table class="calendario">
    <caption class="so-leitor">prazos das próximas cinco semanas</caption>
    <thead><tr>${["dom", "seg", "ter", "qua", "qui", "sex", "sáb"].map((d) => html`<th scope="col">${d}</th>`)}</tr></thead>
    <tbody>
      ${[0, 1, 2, 3, 4].map(
        (s) => html`<tr>${dias.slice(s * 7, s * 7 + 7).map((d, i) => {
          const chave = chaveDoDia.format(d);
          const numero = Number(chave.slice(8));
          const mostraMes = numero === 1 || (s === 0 && i === 0);
          return html`<td data-dia="${chave}"${chave === chaveHoje && html` class="hoje"`}><span class="dia-numero">${mostraMes ? dataCurta.format(d).replace(" de ", " ").replace(".", "") : numero}</span><span class="dia-prazos"></span></td>`;
        })}</tr>`
      )}
    </tbody>
  </table>`;
};
