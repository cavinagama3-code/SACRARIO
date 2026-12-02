import * as SQLite from 'expo-sqlite';
import { migrar, type BancoMigravel } from './migracoes';
import type { Armazenamento } from './tipos';

/**
 * Armazenamento no aparelho (Android/iOS) com SQLite.
 * No navegador, o Metro usa armazenamento.web.ts no lugar deste arquivo.
 */
const NOME_DO_BANCO = 'sacrario.db';

let aberto: Promise<Armazenamento> | null = null;

/** Abre o banco uma vez por execução do app e aplica as migrações pendentes. */
export function abrirArmazenamento(): Promise<Armazenamento> {
  if (!aberto) {
    aberto = abrir().catch((erro: unknown) => {
      aberto = null; // permite tentar de novo na próxima chamada
      throw erro;
    });
  }
  return aberto;
}

async function abrir(): Promise<Armazenamento> {
  const db = await SQLite.openDatabaseAsync(NOME_DO_BANCO);

  const migravel: BancoMigravel = {
    async versaoAtual() {
      const linha = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
      return linha?.user_version ?? 0;
    },
    async aplicar(m) {
      await db.withExclusiveTransactionAsync(async (txn) => {
        await txn.execAsync(m.sql);
        // PRAGMA não aceita parâmetro; a versão é um número interno, não vem do usuário.
        await txn.execAsync(`PRAGMA user_version = ${Number(m.versao)}`);
      });
    },
  };
  await migrar(migravel);

  return {
    async ler(chave) {
      const linha = await db.getFirstAsync<{ valor: string }>('SELECT valor FROM preferencias WHERE chave = ?', chave);
      return linha?.valor ?? null;
    },
    async gravar(chave, valor) {
      await db.runAsync(
        'INSERT INTO preferencias (chave, valor) VALUES (?, ?) ON CONFLICT(chave) DO UPDATE SET valor = excluded.valor',
        chave,
        valor,
      );
    },
  };
}
