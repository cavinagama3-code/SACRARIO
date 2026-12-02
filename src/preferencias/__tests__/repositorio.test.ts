import { ORDEM_SANTOS, SANTO_PADRAO, SANTOS, santoOuPadrao } from '@/oratorio/santos';
import type { Armazenamento } from '@/persistencia/tipos';
import { CHAVES, lerSanto, salvarSanto } from '../repositorio';

function armazenamentoEmMemoria(inicial: Record<string, string> = {}): Armazenamento & { dados: Map<string, string> } {
  const dados = new Map(Object.entries(inicial));
  return {
    dados,
    async ler(chave) {
      return dados.get(chave) ?? null;
    },
    async gravar(chave, valor) {
      dados.set(chave, valor);
    },
  };
}

describe('santo de devoção', () => {
  it('oferece três santos, com Nossa Senhora como padrão', () => {
    expect(ORDEM_SANTOS).toHaveLength(3);
    expect(SANTO_PADRAO).toBe('nossa-senhora');
    expect(SANTOS[SANTO_PADRAO].nome).toBe('Nossa Senhora');
  });

  it('primeira abertura (nada salvo): usa o padrão', async () => {
    expect(await lerSanto(armazenamentoEmMemoria())).toBe('nossa-senhora');
  });

  it('salvar e ler de novo devolve a mesma escolha (simula fechar e reabrir)', async () => {
    const arm = armazenamentoEmMemoria();
    await salvarSanto(arm, 'sao-jose');
    expect(arm.dados.get(CHAVES.santo)).toBe('sao-jose');
    expect(await lerSanto(arm)).toBe('sao-jose');
  });

  it('valor desconhecido ou antigo não quebra o app: volta ao padrão', async () => {
    expect(await lerSanto(armazenamentoEmMemoria({ santo: 'santo-que-nao-existe' }))).toBe(SANTO_PADRAO);
    expect(santoOuPadrao('')).toBe(SANTO_PADRAO);
    expect(santoOuPadrao(undefined)).toBe(SANTO_PADRAO);
  });

  it('a chave gravada continua "santo" (dados já salvos dependem dela)', () => {
    expect(CHAVES.santo).toBe('santo');
  });
});
