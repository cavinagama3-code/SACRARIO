/**
 * Data civil local do aparelho.
 *
 * Tudo usa getFullYear/getMonth/getDate/getDay, que seguem o fuso do aparelho.
 * Assim, às 23h30 de terça no Brasil continua sendo terça, mesmo que em UTC
 * (ou num servidor) já seja quarta. Nada aqui depende de internet.
 */

/** "2026-12-02": chave da data civil local. */
export function dataCivil(agora: Date): string {
  const a = agora.getFullYear();
  const m = String(agora.getMonth() + 1).padStart(2, '0');
  const d = String(agora.getDate()).padStart(2, '0');
  return `${a}-${m}-${d}`;
}

/** Milissegundos até a próxima meia-noite local (sempre > 0). */
export function msAteProximaMeiaNoite(agora: Date): number {
  const proxima = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 1, 0, 0, 0, 0);
  return Math.max(1, proxima.getTime() - agora.getTime());
}

const DIAS_DA_SEMANA = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
] as const;

export function diaDaSemana(agora: Date): string {
  return DIAS_DA_SEMANA[agora.getDay()] ?? '';
}

/** "02/12/2026" a partir da chave "2026-12-02". */
export function dataCurta(chave: string): string {
  const [a, m, d] = chave.split('-');
  return `${d}/${m}/${a}`;
}
