import { CATALOGO, buscar } from "./catalogo.ts";

// Demo determinística e offline: imprime o catálogo, sem sondar portas
// (sonda é o comando `sondar`, cujo resultado depende da máquina).
export function rodarDemo(): void {
  const anteriores = CATALOGO.filter((r) => r.origem === "anterior");
  const lote = CATALOGO.filter((r) => r.origem === "lote-521-549");
  console.log("ARA 550 Central de Domínios — demo (catálogo da família 5xx)");
  console.log(`Ramais no painel: ${CATALOGO.length} (${anteriores.length} anteriores + ${lote.length} do lote 521–549)`);
  console.log("Anteriores: " + anteriores.map((r) => `${r.numero} ${r.nome}`).join(" · "));
  console.log("Lote 521–549:");
  for (const r of lote) console.log(`  ramal ${r.numero} · ${r.nome} — ${r.dominio} (127.0.0.1:${r.porta})`);
  console.log(`Busca "saúde" encontra: ${buscar("saúde").map((r) => r.numero).join(", ")}`);
  console.log(`Busca "caixa" encontra: ${buscar("caixa").map((r) => `${r.numero} ${r.nome}`).join(", ")}`);
  console.log("511–515 não têm ramal: a central não inventa agente que não existe.");
}
