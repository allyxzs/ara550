import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOGO, buscar, porNumero } from "../src/catalogo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("catálogo tem 35 ramais: 6 anteriores + 29 do lote", () => {
  assert.equal(CATALOGO.length, 35);
  assert.equal(CATALOGO.filter((r) => r.origem === "anterior").length, 6);
  assert.equal(CATALOGO.filter((r) => r.origem === "lote-521-549").length, 29);
});

test("anteriores e pontas do lote conferem", () => {
  assert.equal(porNumero(510)?.nome, "Voice Operations");
  assert.equal(porNumero(516)?.nome, "Pesquisa Web");
  assert.equal(porNumero(517)?.nome, "Analista de Dados");
  assert.equal(porNumero(518)?.nome, "World Builder");
  assert.equal(porNumero(519)?.nome, "Casa Inteligente");
  assert.equal(porNumero(520)?.nome, "Inbox Zero");
  assert.equal(porNumero(521)?.nome, "Saúde Pessoal");
  assert.equal(porNumero(549)?.nome, "Pequenos Negócios");
  assert.equal(porNumero(549)?.porta, 5490);
});

test("511–515 e 550 não são ramais inventados", () => {
  for (const n of [511, 512, 513, 514, 515, 550]) assert.equal(porNumero(n), undefined);
});

test("portas são NNN0 e únicas, números ordenados", () => {
  const portas = new Set(CATALOGO.map((r) => r.porta));
  assert.equal(portas.size, CATALOGO.length);
  for (const r of CATALOGO) assert.equal(r.porta, r.numero * 10);
  const numeros = CATALOGO.map((r) => r.numero);
  assert.deepEqual(numeros, [...numeros].sort((a, b) => a - b));
});

test("busca por nome, domínio e número", () => {
  assert.deepEqual(buscar("saúde").map((r) => r.numero), [521]);
  assert.deepEqual(buscar("caixa").map((r) => r.numero), [520, 549]);
  assert.deepEqual(buscar("549").map((r) => r.numero), [549]);
  assert.equal(buscar("").length, 35);
  assert.equal(buscar("xyz-inexistente").length, 0);
});

test("gráfico determinístico com todos os ramais", () => {
  const a = graficoSVG();
  assert.equal(a, graficoSVG());
  assert.ok(a.includes("35 ramais"));
  assert.ok(a.includes(">549<") && a.includes(">510<"));
});
