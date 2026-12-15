import net from "node:net";
import { CATALOGO, type Ramal } from "./catalogo.ts";

export interface ResultadoSonda extends Ramal {
  noAr: boolean;
}

// Sonda SOMENTE 127.0.0.1 (localhost) — nenhum endereço externo é tocado.
export function sondarPorta(porta: number, timeoutMs = 200): Promise<boolean> {
  return new Promise((resolve) => {
    const sock = net.connect({ host: "127.0.0.1", port: porta });
    const fim = (ok: boolean) => { sock.destroy(); resolve(ok); };
    sock.setTimeout(timeoutMs);
    sock.once("connect", () => fim(true));
    sock.once("timeout", () => fim(false));
    sock.once("error", () => fim(false));
  });
}

export async function sondarTodos(timeoutMs = 200): Promise<ResultadoSonda[]> {
  return Promise.all(CATALOGO.map(async (r) => ({ ...r, noAr: await sondarPorta(r.porta, timeoutMs) })));
}
