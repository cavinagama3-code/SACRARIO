/**
 * Mistérios do Rosário e distribuição semanal.
 * Fonte: Santa Sé, "Os mistérios do Santo Rosário"
 * https://www.vatican.va/special/rosary/documents/misteri_po.html
 * (distribuição da Carta Apostólica Rosarium Virginis Mariae, n. 38).
 */

export type GrupoId = 'gozosos' | 'luminosos' | 'dolorosos' | 'gloriosos';

export type Grupo = {
  id: GrupoId;
  /** "Mistérios gozosos" */
  nome: string;
  /** "gozoso" — usado em "1º mistério gozoso". */
  singular: string;
  /** Dias da semana em que se reza, por extenso. */
  dias: string;
  misterios: readonly [string, string, string, string, string];
};

export const GRUPOS: Readonly<Record<GrupoId, Grupo>> = {
  gozosos: {
    id: 'gozosos',
    nome: 'Mistérios gozosos',
    singular: 'gozoso',
    dias: 'segunda-feira e sábado',
    misterios: [
      'Anunciação',
      'Visitação de Maria a Isabel',
      'Nascimento de Jesus',
      'Apresentação de Jesus no Templo',
      'Encontro de Jesus no Templo',
    ],
  },
  luminosos: {
    id: 'luminosos',
    nome: 'Mistérios luminosos',
    singular: 'luminoso',
    dias: 'quinta-feira',
    misterios: [
      'Batismo de Jesus no Jordão',
      'Bodas de Caná',
      'Anúncio do Reino de Deus e convite à conversão',
      'Transfiguração',
      'Instituição da Eucaristia',
    ],
  },
  dolorosos: {
    id: 'dolorosos',
    nome: 'Mistérios dolorosos',
    singular: 'doloroso',
    dias: 'terça-feira e sexta-feira',
    misterios: [
      'Agonia de Jesus no Horto',
      'Flagelação',
      'Coroação de espinhos',
      'Jesus carrega a cruz',
      'Crucificação e morte de Jesus',
    ],
  },
  gloriosos: {
    id: 'gloriosos',
    nome: 'Mistérios gloriosos',
    singular: 'glorioso',
    dias: 'quarta-feira e domingo',
    misterios: [
      'Ressurreição de Jesus',
      'Ascensão de Jesus',
      'Descida do Espírito Santo',
      'Assunção de Maria',
      'Coroação de Maria',
    ],
  },
};

/** Ordem do rosário completo (20 dezenas). */
export const ORDEM_ROSARIO: readonly GrupoId[] = ['gozosos', 'luminosos', 'dolorosos', 'gloriosos'];

/** Índice = getDay() (0 domingo ... 6 sábado). */
const GRUPO_POR_DIA: readonly GrupoId[] = [
  'gloriosos', // domingo
  'gozosos', // segunda
  'dolorosos', // terça
  'gloriosos', // quarta
  'luminosos', // quinta
  'dolorosos', // sexta
  'gozosos', // sábado
];

/** Grupo de mistérios do dia, pela data civil local do aparelho. */
export function grupoDoDia(agora: Date): GrupoId {
  return GRUPO_POR_DIA[agora.getDay()] ?? 'gloriosos';
}

export function ehGrupo(valor: unknown): valor is GrupoId {
  return typeof valor === 'string' && valor in GRUPOS;
}

/** "1º", "2º"... */
export function ordinal(n: number): string {
  return `${n}º`;
}
/** "3ª" (feminino: dezena, conta). */
export function ordinalF(n: number): string {
  return `${n}ª`;
}
