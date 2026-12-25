// Monta HTML com segurança. Tudo o que entra com ${...} é "escapado": se alguém escrever
// <script> num campo, aparece como texto na tela em vez de virar código.
export class Html {
  constructor(readonly valor: string) {}
  toString(): string {
    return this.valor;
  }
}

type Pedaco = Html | string | number | null | undefined | false | readonly Pedaco[];

const trocas: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapar(texto: string): string {
  return texto.replace(/[&<>"']/g, (letra) => trocas[letra] ?? letra);
}

function transformar(pedaco: Pedaco): string {
  if (pedaco === null || pedaco === undefined || pedaco === false) return "";
  if (pedaco instanceof Html) return pedaco.valor;
  if (Array.isArray(pedaco)) return pedaco.map(transformar).join("");
  return escapar(String(pedaco));
}

// Uso: html`<p>${nome}</p>`
export function html(textos: TemplateStringsArray, ...pedacos: Pedaco[]): Html {
  let saida = textos[0] ?? "";
  pedacos.forEach((pedaco, i) => {
    saida += transformar(pedaco) + (textos[i + 1] ?? "");
  });
  return new Html(saida);
}
