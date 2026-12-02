import type { Armazenamento } from './tipos';

/**
 * Versão do armazenamento para o navegador (só para testar o layout aqui).
 * Usa o localStorage do navegador. O app de verdade, no Android, usa SQLite
 * (armazenamento.ts). Se o navegador bloquear o armazenamento, o app segue
 * funcionando, só não lembra a escolha.
 */
const PREFIXO = 'sacrario:';

export async function abrirArmazenamento(): Promise<Armazenamento> {
  return {
    async ler(chave) {
      try {
        return window.localStorage.getItem(PREFIXO + chave);
      } catch {
        return null;
      }
    },
    async gravar(chave, valor) {
      try {
        window.localStorage.setItem(PREFIXO + chave, valor);
      } catch {
        // Sem armazenamento disponível (janela anônima, por exemplo).
      }
    },
  };
}
