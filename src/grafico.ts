import { CATALOGO } from "./catalogo.ts";

// Painel de ramais em SVG, gerado pelo próprio código, determinístico.
export function graficoSVG(): string {
  const cols = 7;
  const cw = 108, ch = 62, x0 = 34, y0 = 84;
  const linhas = Math.ceil(CATALOGO.length / cols);
  const H = y0 + linhas * ch + 46;
  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="820" height="${H}" viewBox="0 0 820 ${H}">`,
    `<rect width="820" height="${H}" fill="#2b2118"/>`,
    `<rect x="14" y="14" width="792" height="${H - 28}" rx="16" fill="#3d2f22" stroke="#c9a227" stroke-width="3"/>`,
    `<text x="410" y="52" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#f3e2b3">Central de Domínios — ramais 510–549</text>`,
  ];
  CATALOGO.forEach((r, i) => {
    const x = x0 + (i % cols) * cw;
    const y = y0 + Math.floor(i / cols) * ch;
    const cor = r.origem === "anterior" ? "#8ecae6" : "#f3e2b3";
    partes.push(`<circle cx="${x + 16}" cy="${y + 16}" r="7" fill="#574433" stroke="${cor}" stroke-width="2"/>`);
    partes.push(`<text x="${x + 30}" y="${y + 22}" font-family="monospace" font-size="16" fill="${cor}">${r.numero}</text>`);
    const nome = r.nome.length > 17 ? r.nome.slice(0, 16) + "…" : r.nome;
    partes.push(`<text x="${x + 4}" y="${y + 44}" font-family="Georgia,serif" font-size="11.5" fill="#e8dcc0">${nome}</text>`);
  });
  partes.push(`<text x="410" y="${H - 24}" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#cbb98a">${CATALOGO.length} ramais · azul = anteriores (510, 516–520) · creme = lote 521–549 · sonda só 127.0.0.1</text>`);
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
