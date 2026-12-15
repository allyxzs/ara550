import http from "node:http";
import { CATALOGO, buscar } from "./catalogo.ts";
import { sondarTodos } from "./sonda.ts";
import { paginaHTML } from "./pagina.ts";

export const PORTA = 5500;

function json(res: http.ServerResponse, status: number, corpo: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(corpo));
}

export function criarServidor(): http.Server {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    try {
      if (url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(paginaHTML);
      } else if (url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara550", nome: "Central de Domínios", porta: PORTA, ramais: CATALOGO.length });
      } else if (url.pathname === "/api/catalogo") {
        json(res, 200, { ramais: CATALOGO });
      } else if (url.pathname === "/api/busca") {
        json(res, 200, { ramais: buscar(url.searchParams.get("q") ?? "") });
      } else if (url.pathname === "/api/sonda") {
        const ramais = await sondarTodos();
        json(res, 200, { ramais, noAr: ramais.filter((r) => r.noAr).length });
      } else {
        json(res, 404, { erro: "rota não encontrada" });
      }
    } catch (e) {
      json(res, 500, { erro: String(e) });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 550 Central de Domínios em http://127.0.0.1:${PORTA} (só localhost)`);
  });
}
