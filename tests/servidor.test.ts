import { test } from "node:test";
import assert from "node:assert/strict";
import net from "node:net";
import { criarServidor } from "../src/servidor.ts";
import { sondarPorta } from "../src/sonda.ts";

test("servidor: health, catálogo, busca e UI", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const porta = (srv.address() as net.AddressInfo).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${porta}/api/health`)).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.ramais, 35);
    const cat = await (await fetch(`http://127.0.0.1:${porta}/api/catalogo`)).json() as any;
    assert.equal(cat.ramais.length, 35);
    const busca = await (await fetch(`http://127.0.0.1:${porta}/api/busca?q=viagens`)).json() as any;
    assert.deepEqual(busca.ramais.map((r: any) => r.numero), [527]);
    const ui = await (await fetch(`http://127.0.0.1:${porta}/`)).text();
    assert.ok(ui.includes("Central de Domínios"));
  } finally {
    srv.close();
  }
});

test("sonda detecta porta aberta e fechada só em localhost", async () => {
  const srv = net.createServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const porta = (srv.address() as net.AddressInfo).port;
  assert.equal(await sondarPorta(porta), true);
  await new Promise<void>((r) => srv.close(() => r()));
  assert.equal(await sondarPorta(porta, 100), false);
});
