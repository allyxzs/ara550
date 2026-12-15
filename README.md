# ARA 550 — Central de Domínios

![Demonstração da central telefônica com as luzinhas dos ramais acendendo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 550: painel de ramais de central telefônica antiga">

> **A telefonista da família 5xx.** Catálogo e hub local dos Agentes de Domínio ARA: 35 ramais (510–549), busca por nome/domínio e sonda de quais agentes estão no ar — só nas portas desta máquina.

Família ARA 5xx (Agentes de Domínio). A central não finge nada: ela conhece o catálogo, procura nele e bate na porta local de cada ramal (`127.0.0.1`). Nenhum endereço externo é tocado, não há nuvem nem IA.

## O painel de ramais

- **Já existiam** (azul no painel): 510 Voice Operations, 516 Pesquisa Web, 517 Analista de Dados, 518 World Builder, 519 Casa Inteligente, 520 Inbox Zero.
- **Lote 521–549**: Saúde Pessoal, Finanças Pessoais, Estudos, Carreira, Jurídico Pessoal, Imobiliário, Viagens, Culinária, Fitness Coach, Sono, Pets, Jardinagem, Professor de Música, Idiomas, Leitura, Escrita Criativa, Cinema, Games Companion, Analista Esportivo, Curador de Notícias, Compras Inteligentes, Mudanças, Eventos, Família, Mobilidade, Casa Sustentável, Acessibilidade, Segundo Cérebro e Pequenos Negócios.
- **511–515 não têm ramal** — a central não inventa agente que não existe. O 550 é a própria central.
- Cada ramal atende em `127.0.0.1:NNN0` (ex.: 549 → `127.0.0.1:5490`).

## Demo (valores conferidos)

`./bin/ara550 demo` é determinística e offline (não sonda portas):

```
Ramais no painel: 35 (6 anteriores + 29 do lote 521–549)
Busca "saúde" encontra: 521
Busca "caixa" encontra: 520 Inbox Zero, 549 Pequenos Negócios
```

![Interface: central telefônica de madeira e latão com o painel de ramais](assets/print.png)

![Gráfico do painel de ramais gerado pelo próprio código](assets/grafico.svg)

## Como rodar

Requer Node 22+ (TypeScript com type stripping nativo, zero dependências, sem build).

```sh
./bin/ara550 demo            # catálogo determinístico, offline
./bin/ara550 catalogo        # lista os 35 ramais (veja exemplo/ramais.txt)
./bin/ara550 buscar viagens  # procura por número, nome ou domínio
./bin/ara550 sondar          # quais ramais estão no ar nesta máquina
./bin/ara550 grafico         # SVG do painel (stdout)
./bin/ara550 serve           # interface web
```

A sonda tenta conectar em `127.0.0.1` na porta de cada ramal, com timeout curto, tudo em paralelo. Luz verde = algum processo escutando naquela porta local; apagada = fora do ar.

## Interface web

`./bin/ara550 serve` abre em **http://127.0.0.1:5500** (só localhost): uma central telefônica antiga de madeira e latão, com o painel de ramais e suas luzinhas. Procure um ramal, clique para ver a ficha (domínio, endereço local, origem) e aperte **Sondar ramais** para a telefonista acender as luzes de quem está no ar.

## API JSON (local)

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara550","ramais":35,...}` |
| `GET /api/catalogo` | os 35 ramais com nome, domínio, porta e origem |
| `GET /api/busca?q=viagens` | ramais que casam com o termo |
| `GET /api/sonda` | catálogo + `noAr` por ramal (sonda só `127.0.0.1`) |

## Testes

```sh
make test    # node --test (8 testes: catálogo, busca, gráfico, servidor, sonda)
make check   # testes + gráfico byte a byte + demo
```

## Privacidade

Local e privado por construção: servidor só em `127.0.0.1`, sonda só em `127.0.0.1`, zero dependências e nenhuma chamada externa.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
