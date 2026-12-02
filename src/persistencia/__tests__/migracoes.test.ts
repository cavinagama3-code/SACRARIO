import { MIGRACOES, migrar, validarSequencia, type BancoMigravel, type Migracao } from '../migracoes';

/** Banco de mentira: guarda a versão, o SQL executado e uma tabela de dados já existentes. */
function bancoFalso(versaoInicial = 0) {
  const estado = { versao: versaoInicial, executado: [] as string[], dados: new Map<string, string>() };
  const banco: BancoMigravel = {
    async versaoAtual() {
      return estado.versao;
    },
    async aplicar(m) {
      estado.executado.push(m.sql);
      estado.versao = m.versao;
    },
  };
  return { banco, estado };
}

/** Uma migração futura de mentira, logo depois da última do app. */
const proxima: Migracao = { versao: MIGRACOES.length + 1, descricao: 'teste', sql: 'ALTER TABLE preferencias ADD COLUMN x TEXT;' };

describe('migrações', () => {
  it('as migrações do app estão em sequência 1, 2, 3...', () => {
    expect(() => validarSequencia(MIGRACOES)).not.toThrow();
  });

  it('banco novo: aplica todas e termina na última versão', async () => {
    const { banco, estado } = bancoFalso(0);
    expect(await migrar(banco)).toEqual(MIGRACOES.map((m) => m.versao));
    expect(estado.versao).toBe(MIGRACOES.length);
  });

  it('reabrir o app: nada é reaplicado', async () => {
    const { banco, estado } = bancoFalso(0);
    await migrar(banco);
    const antes = estado.executado.length;
    expect(await migrar(banco)).toEqual([]);
    expect(estado.executado).toHaveLength(antes);
  });

  it('atualização do app: aplica só a versão nova e preserva os dados existentes', async () => {
    const { banco, estado } = bancoFalso(1);
    estado.dados.set('santo', 'aparecida');
    expect(await migrar(banco, [...MIGRACOES, proxima])).toEqual(MIGRACOES.slice(1).map((m) => m.versao).concat(proxima.versao));
    expect(estado.executado).toEqual([...MIGRACOES.slice(1).map((m) => m.sql), proxima.sql]);
    expect(estado.dados.get('santo')).toBe('aparecida');
  });

  it('banco mais novo que o app: não mexe em nada', async () => {
    const { banco, estado } = bancoFalso(5);
    expect(await migrar(banco)).toEqual([]);
    expect(estado.versao).toBe(5);
  });

  it('recusa migrações fora de ordem ou com buraco', () => {
    expect(() => validarSequencia([proxima])).toThrow(/esperava versão 1/);
  });

  it('versão 2: quem já tinha o santo salvo (versão 1) ganha a tabela da aba Rezar sem perder nada', async () => {
    const { banco, estado } = bancoFalso(1);
    estado.dados.set('santo', 'sao-jose');
    expect(await migrar(banco)).toEqual([2]);
    expect(estado.executado[0]).toMatch(/CREATE TABLE IF NOT EXISTS estado_oracao/);
    expect(estado.dados.get('santo')).toBe('sao-jose');
  });

  it('a versão 1 cria a tabela de preferências sem apagar dados (IF NOT EXISTS, sem DROP)', () => {
    const sql = MIGRACOES[0]?.sql ?? '';
    expect(sql).toMatch(/CREATE TABLE IF NOT EXISTS preferencias/);
    expect(MIGRACOES.map((m) => m.sql).join(' ')).not.toMatch(/DROP|DELETE/i);
  });
});
