import fs from "node:fs";
import path from "node:path";

// Lê o arquivo .env, se existir. No Railway ele não existe: as variáveis vêm do painel.
const arquivoEnv = path.resolve(".env");
if (fs.existsSync(arquivoEnv)) process.loadEnvFile(arquivoEnv);

const porta = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(porta) || porta < 0 || porta > 65535) {
  throw new Error("PORT precisa ser um número de porta, como 3000.");
}

export const config = {
  porta,
  // Na dúvida, o site fica em modo de teste. Só "nao" desliga.
  modoTeste: (process.env.MODO_TESTE ?? "sim").toLowerCase() !== "nao",
};

// Código do convite permanente do servidor (o que vem depois de discord.gg/).
export const conviteDiscord = "aF9nDMBhCj";
