import { CATALOGO, buscar } from "./catalogo.ts";
import { sondarTodos } from "./sonda.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0] ?? "--help";

switch (cmd) {
  case "--version":
  case "-v":
    console.log("ara550 1.0.0");
    break;
  case "demo":
    rodarDemo();
    break;
  case "grafico":
    process.stdout.write(graficoSVG());
    break;
  case "catalogo":
    for (const r of CATALOGO) console.log(`${r.numero}\t${r.nome}\t${r.dominio}\t127.0.0.1:${r.porta}`);
    break;
  case "buscar": {
    const achados = buscar(args.slice(1).join(" "));
    if (!achados.length) console.log("nenhum ramal encontrado");
    for (const r of achados) console.log(`${r.numero} ${r.nome} — ${r.dominio} (127.0.0.1:${r.porta})`);
    break;
  }
  case "sondar": {
    const ramais = await sondarTodos();
    for (const r of ramais) console.log(`${r.numero} ${r.nome}: ${r.noAr ? "no ar" : "fora do ar"}`);
    console.log(`${ramais.filter((r) => r.noAr).length} de ${ramais.length} ramais no ar (sonda só em 127.0.0.1).`);
    break;
  }
  case "serve":
    servir();
    break;
  default:
    console.log(`ARA 550 — Central de Domínios (catálogo/hub local da família 5xx)

Uso:
  ara550 demo            catálogo determinístico (offline, sem sonda)
  ara550 catalogo        lista os ${CATALOGO.length} ramais 510–549
  ara550 buscar <termo>  procura por número, nome ou domínio
  ara550 sondar          sonda as portas locais 127.0.0.1 de cada ramal
  ara550 grafico         SVG do painel de ramais (stdout)
  ara550 serve           interface web em http://127.0.0.1:5500
  ara550 --version`);
    if (cmd !== "--help" && cmd !== "-h" && cmd !== "help") process.exitCode = 2;
}
