import { santoOuPadrao, type SantoId } from '@/oratorio/santos';
import type { Armazenamento } from '@/persistencia/tipos';

/** Nomes das chaves gravadas. Não renomeie: os dados já salvos usam estes nomes. */
export const CHAVES = { santo: 'santo' } as const;

export async function lerSanto(armazenamento: Armazenamento): Promise<SantoId> {
  return santoOuPadrao(await armazenamento.ler(CHAVES.santo));
}

export function salvarSanto(armazenamento: Armazenamento, santo: SantoId): Promise<void> {
  return armazenamento.gravar(CHAVES.santo, santo);
}
