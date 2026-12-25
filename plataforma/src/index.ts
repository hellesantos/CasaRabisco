import { config } from "./config.js";
import { criarServidor } from "./servidor.js";

const servidor = await criarServidor({ modoTeste: config.modoTeste, registrar: true });
// "0.0.0.0" deixa o site acessível de fora da máquina, o que o Railway exige.
await servidor.listen({ port: config.porta, host: "0.0.0.0" });
