export type ModoExibicao = 'cena' | 'lista';

/** A partir desta escala de fonte do sistema, a lista é sugerida por padrão. */
export const ESCALA_FONTE_PARA_LISTA = 1.5;

/**
 * Modo inicial do oratório quando a pessoa ainda não escolheu nenhum
 * (Especificação v0.3, S12: lista ligada por padrão com leitor de tela ou fonte grande).
 */
export function modoSugerido(opcoes: { leitorDeTelaAtivo: boolean; escalaDaFonte: number }): ModoExibicao {
  if (opcoes.leitorDeTelaAtivo || opcoes.escalaDaFonte >= ESCALA_FONTE_PARA_LISTA) {
    return 'lista';
  }
  return 'cena';
}
