/**
 * Tipos do catálogo de oração (aba Rezar).
 *
 * Três níveis com identificadores estáveis (nunca renomeie um id publicado):
 * - Devoção: o que a pessoa procura ("Terço da Divina Misericórdia").
 * - Versão: um roteiro concreto, de uma fonte e edição ("santo-terco.cn-2026").
 * - Etapa: cada oração dentro do roteiro ("gloriosos.d3.ave.6").
 * Uma sessão guarda devoção + versão + etapa, então continua igual mesmo que
 * uma versão nova seja acrescentada depois.
 */

export type Categoria = 'terco' | 'novena' | 'oracao';

export const NOMES_CATEGORIA: Readonly<Record<Categoria, string>> = {
  terco: 'Terços e coroas',
  novena: 'Novenas',
  oracao: 'Orações',
};

/** Nome curto do tipo, usado nos cartões ("Terço", "Novena"...). */
export type Tipo = 'terco' | 'coroa' | 'novena' | 'oracao' | 'ladainha' | 'hino' | 'jaculatoria';

export const NOMES_TIPO: Readonly<Record<Tipo, string>> = {
  terco: 'Terço',
  coroa: 'Coroa',
  novena: 'Novena',
  oracao: 'Oração',
  ladainha: 'Ladainha',
  hino: 'Hino',
  jaculatoria: 'Jaculatória',
};

export type Intencao =
  | 'familia'
  | 'trabalho'
  | 'enfermos'
  | 'falecidos'
  | 'agradecimento'
  | 'mariana'
  | 'adoracao';

export const NOMES_INTENCAO: Readonly<Record<Intencao, string>> = {
  familia: 'Família',
  trabalho: 'Trabalho',
  enfermos: 'Enfermos',
  falecidos: 'Falecidos',
  agradecimento: 'Agradecimento',
  mariana: 'Devoção mariana',
  adoracao: 'Adoração',
};

export const ORDEM_INTENCOES: readonly Intencao[] = [
  'familia',
  'trabalho',
  'enfermos',
  'falecidos',
  'agradecimento',
  'mariana',
  'adoracao',
];

/**
 * - rezavel: o texto completo está no app e funciona offline.
 * - fonte-externa: a instituição publica o texto integral no próprio site; o app abre o link (precisa de internet).
 * - inventario: só registro editorial (loja, notícia, página fora do ar, outro idioma). Não aparece no app.
 */
export type Disponibilidade = 'rezavel' | 'fonte-externa' | 'inventario';

/** Situação do texto para ser reproduzido dentro do app. */
export type Direitos =
  /** Fórmula tradicional de uso comum, sem autor moderno identificável. Redação própria do app, conferida com a fonte. */
  | 'formula-tradicional'
  /** Texto da instituição; não reproduzimos sem permissão escrita. */
  | 'reservados-instituicao'
  /** Não foi possível verificar. */
  | 'nao-verificado';

export type EstadoEditorial =
  /** No app, mas ainda falta revisão de padre/teólogo. */
  | 'revisao-pendente'
  /** Item sem texto no app; aguarda permissão ou fonte em pt-BR. */
  | 'aguardando-texto'
  | 'revisado';

export type Fonte = {
  instituicao: string;
  url: string;
  /** existencia: comprova a devoção/estrutura; roteiro: traz o texto integral. */
  papel: 'existencia' | 'roteiro';
  idioma: 'pt-BR' | 'pt-PT' | 'en' | 'la';
  observacao?: string;
};

export type Versao = {
  id: string;
  /** Edição, ano ou tradição, quando faz diferença (ex.: "Novena da Padroeira 2026"). */
  edicao?: string;
  idioma: 'pt-BR';
  disponibilidade: Disponibilidade;
  direitos: Direitos;
  estadoEditorial: EstadoEditorial;
  fontes: Fonte[];
  /** Link para "Ler na fonte" (só quando a página traz o texto integral). */
  urlLeitura?: string;
  /** Texto completo de uma oração rezável. */
  texto?: string;
  /** Para terços e coroas rezáveis: qual roteiro monta as etapas. */
  roteiro?: RoteiroId;
  /** Para novenas acompanhadas no app. */
  novena?: InfoNovena;
  /** Por que está só no inventário ou o que falta. */
  observacao?: string;
};

export type InfoNovena = {
  totalDias: number;
  /** Títulos dos dias exatamente como a fonte os dá. Vazio quando a fonte não dá títulos curtos. */
  titulosDosDias?: string[];
  /** Como a fonte organiza a repetição (mesma oração, meditação própria por dia, etc.). */
  formato: string;
};

export type Devocao = {
  id: string;
  titulo: string;
  nomesAlternativos: string[];
  categoria: Categoria;
  tipo: Tipo;
  intencoes: Intencao[];
  /** Palavras extras para a busca (ex.: "terço", "são josé"). */
  etiquetas: string[];
  resumo: string;
  versoes: Versao[];
};

export type RoteiroId = 'santo-terco' | 'divina-misericordia' | 'coroa-franciscana';

/** Uma oração dentro de um roteiro. */
export type Etapa = {
  /** Estável: a sessão guarda este id. */
  id: string;
  tipo: 'oracao' | 'anuncio' | 'instrucao';
  titulo: string;
  texto: string;
  /** Fórmula opcional da versão escolhida (ex.: jaculatória de Fátima). */
  opcional?: boolean;
  secao: 'abertura' | 'dezena' | 'encerramento';
  /** Só nas dezenas. */
  dezena?: {
    /** 1, 2, 3... contando a sessão inteira (no rosário completo vai até 20). */
    numero: number;
    total: number;
    /** Nome do grupo ou da alegria/mistério, para mostrar no topo. */
    nomeDoGrupo: string;
    /** Conta pequena (Ave-Maria etc.): 1 a 10. Ausente no Pai-Nosso, Glória e anúncio. */
    conta?: number;
    totalContas: number;
  };
};
