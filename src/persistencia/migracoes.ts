/**
 * Migrações do banco local (SQLite).
 *
 * Regras para não perder dados nas atualizações do app:
 * - Nunca edite nem apague uma migração que já foi publicada. Para mudar algo, crie a próxima versão.
 * - Cada versão roda uma única vez, dentro de uma transação, e grava `PRAGMA user_version`.
 * - Prefira acrescentar (CREATE TABLE IF NOT EXISTS, ADD COLUMN) a reescrever tabelas.
 */
export type Migracao = { versao: number; descricao: string; sql: string };

export const MIGRACOES: readonly Migracao[] = [
  {
    versao: 1,
    descricao: 'Preferências do oratório em chave e valor (santo de devoção, e depois cor e modo de exibição)',
    sql: 'CREATE TABLE IF NOT EXISTS preferencias (chave TEXT PRIMARY KEY NOT NULL, valor TEXT NOT NULL);',
  },
  {
    versao: 2,
    descricao:
      'Estado pessoal da aba Rezar (sessões de terço, progresso de novenas, favoritos), em JSON por chave. ' +
      'Fica só no aparelho; a tabela preferencias não muda.',
    sql:
      'CREATE TABLE IF NOT EXISTS estado_oracao (' +
      'chave TEXT PRIMARY KEY NOT NULL, valor TEXT NOT NULL, atualizado_em TEXT NOT NULL);',
  },
];

/** O mínimo que o executor de migrações precisa do banco. Facilita testar sem SQLite. */
export interface BancoMigravel {
  versaoAtual(): Promise<number>;
  /** Executa o SQL e grava a nova versão, tudo na mesma transação. */
  aplicar(migracao: Migracao): Promise<void>;
}

/**
 * Aplica, em ordem, as migrações mais novas que a versão do banco.
 * Devolve as versões aplicadas. Se o banco estiver numa versão mais nova que o app
 * (app antigo instalado por cima), não mexe em nada: os dados ficam preservados.
 */
export async function migrar(banco: BancoMigravel, migracoes: readonly Migracao[] = MIGRACOES): Promise<number[]> {
  validarSequencia(migracoes);
  const atual = await banco.versaoAtual();
  const aplicadas: number[] = [];
  for (const m of migracoes) {
    if (m.versao > atual) {
      await banco.aplicar(m);
      aplicadas.push(m.versao);
    }
  }
  return aplicadas;
}

/** As versões precisam ser 1, 2, 3... sem buracos nem repetições. */
export function validarSequencia(migracoes: readonly Migracao[]): void {
  migracoes.forEach((m, i) => {
    if (m.versao !== i + 1) {
      throw new Error(`Migração fora de ordem: esperava versão ${i + 1}, encontrei ${m.versao}`);
    }
  });
}
