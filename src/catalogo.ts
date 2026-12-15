// Catálogo da família ARA 5xx — Agentes de Domínio.
// 510 e 516–520 já existiam antes do lote; 521–549 são deste lote.
// 511–515 não constam: a central não inventa ramal que não existe.
export interface Ramal {
  numero: number;
  nome: string;
  dominio: string;
  porta: number;
  origem: "anterior" | "lote-521-549";
}

const anterior: Array<[number, string, string]> = [
  [510, "Voice Operations", "Operações por voz"],
  [516, "Pesquisa Web", "Pesquisa na web"],
  [517, "Analista de Dados", "Análise de dados"],
  [518, "World Builder", "Construção de mundos"],
  [519, "Casa Inteligente", "Automação residencial"],
  [520, "Inbox Zero", "Caixa de entrada zerada"],
];

const lote: Array<[number, string, string]> = [
  [521, "Saúde Pessoal", "Exames, hábitos e consultas"],
  [522, "Finanças Pessoais", "Orçamento, metas e investimentos"],
  [523, "Estudos", "Trilhas, revisão e prática"],
  [524, "Carreira", "Currículo, vagas e entrevistas"],
  [525, "Jurídico Pessoal", "Contratos e direitos"],
  [526, "Imobiliário", "Buscar, comparar e avaliar imóveis"],
  [527, "Viagens", "Do voo ao roteiro"],
  [528, "Culinária", "Receitas, cardápios e compras"],
  [529, "Fitness Coach", "Treinos e evolução"],
  [530, "Sono", "Rotina, qualidade e higiene do sono"],
  [531, "Pets", "Cuidados, vacinas e rotina"],
  [532, "Jardinagem", "Plantas, regas e estações"],
  [533, "Professor de Música", "Prática, teoria e repertório"],
  [534, "Idiomas", "Conversação, vocabulário e imersão"],
  [535, "Leitura", "Biblioteca, metas e resenhas"],
  [536, "Escrita Criativa", "Histórias, personagens e revisão"],
  [537, "Cinema", "Filmes e séries"],
  [538, "Games Companion", "Guias, builds e backlog"],
  [539, "Analista Esportivo", "Estatísticas e tabelas"],
  [540, "Curador de Notícias", "Briefing sem ruído"],
  [541, "Compras Inteligentes", "Comparar preços"],
  [542, "Mudanças", "Organizar a mudança"],
  [543, "Eventos", "Festas, listas e fornecedores"],
  [544, "Família", "Agenda, tarefas e memórias"],
  [545, "Mobilidade", "Carro, transporte e rotas"],
  [546, "Casa Sustentável", "Energia, água e consumo"],
  [547, "Acessibilidade", "Digital acessível"],
  [548, "Segundo Cérebro", "Memória, notas e conexões"],
  [549, "Pequenos Negócios", "Gestão, clientes e caixa"],
];

function montar(lista: Array<[number, string, string]>, origem: Ramal["origem"]): Ramal[] {
  return lista.map(([numero, nome, dominio]) => ({ numero, nome, dominio, porta: numero * 10, origem }));
}

export const CATALOGO: Ramal[] = [...montar(anterior, "anterior"), ...montar(lote, "lote-521-549")]
  .sort((a, b) => a.numero - b.numero);

export function buscar(termo: string): Ramal[] {
  const t = termo.trim().toLowerCase();
  if (!t) return [...CATALOGO];
  return CATALOGO.filter((r) =>
    String(r.numero).includes(t) ||
    r.nome.toLowerCase().includes(t) ||
    r.dominio.toLowerCase().includes(t));
}

export function porNumero(numero: number): Ramal | undefined {
  return CATALOGO.find((r) => r.numero === numero);
}
