/**
 * Santos de devoção disponíveis no alpha (Marco B, tarefa B1).
 * Três opções locais e provisórias; a arte é de demonstração e precisa
 * de revisão antes de distribuir (ver ESCOPO_V1.md, "Conteúdo e direitos").
 */
export type SantoId = 'nossa-senhora' | 'aparecida' | 'sao-jose';

export type Santo = { id: SantoId; nome: string; descricao: string };

export const SANTOS: Readonly<Record<SantoId, Santo>> = {
  'nossa-senhora': {
    id: 'nossa-senhora',
    nome: 'Nossa Senhora',
    descricao: 'Imagem de Maria com manto azul',
  },
  aparecida: {
    id: 'aparecida',
    nome: 'Nossa Senhora Aparecida',
    descricao: 'Padroeira do Brasil, com coroa e manto',
  },
  'sao-jose': {
    id: 'sao-jose',
    nome: 'São José',
    descricao: 'Esposo de Maria, com o lírio',
  },
};

export const ORDEM_SANTOS: readonly SantoId[] = ['nossa-senhora', 'aparecida', 'sao-jose'];

/** Nossa Senhora vem sugerida por padrão (v0.3, confirmação 1). */
export const SANTO_PADRAO: SantoId = 'nossa-senhora';

/**
 * Converte o que veio do armazenamento em um santo válido.
 * Valor vazio, antigo ou desconhecido vira o padrão, sem quebrar o app.
 */
export function santoOuPadrao(valor: string | null | undefined): SantoId {
  return ORDEM_SANTOS.find((id) => id === valor) ?? SANTO_PADRAO;
}
