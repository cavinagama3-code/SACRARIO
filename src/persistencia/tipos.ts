/** Armazenamento simples de chave e valor usado pelas preferências. */
export interface Armazenamento {
  ler(chave: string): Promise<string | null>;
  gravar(chave: string, valor: string): Promise<void>;
}
