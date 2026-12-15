// UI-objeto: central telefônica antiga de madeira e latão, painel de
// ramais com luzinhas e plugues, ficha do ramal selecionado.
export const paginaHTML = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">
<title>ARA 550 — Central de Domínios</title><style>
*{box-sizing:border-box}body{margin:0;background:#1d150e;font-family:Georgia,serif;color:#f3e2b3;padding:22px}
.central{max-width:1040px;margin:auto;background:linear-gradient(#4a3826,#38291a);border:4px solid #c9a227;border-radius:18px;box-shadow:0 22px 50px rgba(0,0,0,.7),inset 0 0 60px rgba(0,0,0,.45);padding:24px 28px}
h1{margin:0;text-align:center;letter-spacing:3px;font-variant:small-caps;font-size:30px}
.placa{text-align:center;color:#cbb98a;font-style:italic;margin:4px 0 16px}
.barra{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:16px}
input{font:inherit;padding:8px 12px;border-radius:20px;border:2px solid #c9a227;background:#241a10;color:#f3e2b3;min-width:260px}
button{font:inherit;background:#8e2323;color:#ffe9c9;border:2px solid #c9a227;padding:8px 18px;border-radius:20px;cursor:pointer}
button:active{transform:translateY(2px)}
.painel{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:10px}
.ramal{background:#2b2118;border:1px solid #6b5636;border-radius:10px;padding:10px;cursor:pointer;text-align:center}
.ramal:hover{border-color:#c9a227}.ramal.sel{outline:2px solid #c9a227}
.luz{width:16px;height:16px;border-radius:50%;margin:0 auto 6px;background:#574433;border:2px solid #8a6d3b}
.luz.on{background:radial-gradient(circle at 40% 35%,#d8ffd8,#2e9e4f);box-shadow:0 0 14px #2e9e4f}
.luz.off{background:radial-gradient(circle at 40% 35%,#6b5636,#3a2d1d)}
.num{font-family:"Courier New",monospace;font-size:19px;font-weight:bold}
.nome{font-size:12.5px;color:#e8dcc0;min-height:30px}
.ant .num{color:#8ecae6}
.ficha{margin-top:18px;background:#fdf6e3;color:#3d2c17;border-radius:6px;padding:16px 20px;box-shadow:inset 0 0 0 2px #cbb98a}
.ficha b{font-size:19px}.ficha code{background:#efe3c2;padding:2px 7px;border-radius:4px}
#status{text-align:center;color:#cbb98a;min-height:20px}
</style></head><body><div class="central">
<h1>☎ Central de Domínios</h1>
<p class="placa">ARA 550 · família 5xx · ramais 510–549 · a telefonista sonda só as portas desta máquina (127.0.0.1)</p>
<div class="barra"><input id="busca" placeholder="Procurar ramal, nome ou domínio…">
<button id="sondar">Sondar ramais</button></div>
<p id="status">carregando o painel…</p>
<div class="painel" id="painel"></div>
<div class="ficha" id="ficha">Clique num ramal para ver a ficha dele. Luz verde = agente no ar nesta máquina; apagada = fora do ar (ou nunca subiu).</div>
</div><script>
let ramais=[],estado={};
async function carregar(){const r=await(await fetch('/api/catalogo')).json();ramais=r.ramais;desenhar();
 document.getElementById('status').textContent=ramais.length+' ramais no painel — clique em “Sondar ramais” para acender as luzes.'}
function desenhar(){const t=document.getElementById('busca').value.toLowerCase();
 document.getElementById('painel').innerHTML=ramais
  .filter(r=>!t||String(r.numero).includes(t)||r.nome.toLowerCase().includes(t)||r.dominio.toLowerCase().includes(t))
  .map(r=>'<div class="ramal '+(r.origem==='anterior'?'ant':'')+'" data-n="'+r.numero+'">'+
   '<div class="luz '+(r.numero in estado?(estado[r.numero]?'on':'off'):'')+'"></div>'+
   '<div class="num">'+r.numero+'</div><div class="nome">'+r.nome+'</div></div>').join('');
 document.querySelectorAll('.ramal').forEach(el=>el.onclick=()=>ficha(+el.dataset.n));}
function ficha(n){const r=ramais.find(x=>x.numero===n);
 document.querySelectorAll('.ramal').forEach(el=>el.classList.toggle('sel',+el.dataset.n===n));
 document.getElementById('ficha').innerHTML='<b>Ramal '+r.numero+' — '+r.nome+'</b><br>'+r.dominio+
  '<br>Endereço local: <code>http://127.0.0.1:'+r.porta+'</code> · '+(r.origem==='anterior'?'já existia antes do lote':'lote 521–549')+
  (n in estado?'<br>Última sonda: <b>'+(estado[n]?'no ar ✓':'fora do ar')+'</b>':'<br>Ainda não sondado nesta visita.')}
document.getElementById('busca').oninput=desenhar;
document.getElementById('sondar').onclick=async()=>{const st=document.getElementById('status');
 st.textContent='telefonista sondando 127.0.0.1…';
 const r=await(await fetch('/api/sonda')).json();
 estado={};r.ramais.forEach(x=>estado[x.numero]=x.noAr);desenhar();
 st.textContent=r.noAr+' de '+r.ramais.length+' ramais no ar nesta máquina.'};
carregar();
</script></body></html>`;
