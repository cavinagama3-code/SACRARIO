import type { Armazenamento } from '@/persistencia/tipos';
import { concluirDia, iniciarNovena, lerNovenaSalva, novenaConcluida, proximoDia, resumoNovena } from '../novena';
import { lerFavoritos, lerNovena, lerSessao, salvarFavoritos, salvarNovena, salvarSessao } from '../repositorio';
import { avancar, criarSessao, etapasDaSessao } from '../sessao';

const dia = (d: number) => new Date(2026, 11, d, 20, 0);

/** Armazenamento em memória: "fechar e reabrir o app" = ler de novo do mesmo mapa. */
function armazenamentoFalso(): Armazenamento & { dados: Map<string, string> } {
  const dados = new Map<string, string>();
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

describe('novena', () => {
  const nova = () => iniciarNovena('novena-trabalho', 'novena-trabalho.opusdei', dia(1));

  it('começa no dia 1 e conclui o dia 1', () => {
    const p = nova();
    expect(proximoDia(p)).toBe(1);
    const p1 = concluirDia(p, 1, 9, dia(1));
    expect(p1.concluidos).toEqual([{ dia: 1, em: '2026-12-01' }]);
    expect(proximoDia(p1)).toBe(2);
  });

  it('toque duplo em "Concluir o dia 1" não pula o dia 2', () => {
    const p1 = concluirDia(nova(), 1, 9, dia(1));
    const outraVez = concluirDia(p1, 1, 9, dia(1)); // segundo toque pede o mesmo dia
    expect(outraVez).toBe(p1);
    expect(proximoDia(outraVez)).toBe(2);
  });

  it('não conclui um dia fora de ordem', () => {
    expect(concluirDia(nova(), 3, 9, dia(1)).concluidos).toEqual([]);
  });

  it('ausência de alguns dias mantém o progresso', () => {
    let p = concluirDia(nova(), 1, 9, dia(1));
    p = concluirDia(p, 2, 9, dia(2));
    // Sem rezar de 3 a 6. No dia 7 continua do dia 3.
    expect(proximoDia(p)).toBe(3);
    p = concluirDia(p, 3, 9, dia(7));
    expect(p.concluidos.map((c) => c.dia)).toEqual([1, 2, 3]);
    expect(p.concluidos[2]?.em).toBe('2026-12-07');
  });

  it('conclui o dia 9 e a novena termina; nada passa do dia 9', () => {
    let p = nova();
    for (let d = 1; d <= 9; d++) p = concluirDia(p, d, 9, dia(d));
    expect(novenaConcluida(p, 9)).toBe(true);
    expect(concluirDia(p, 10, 9, dia(10))).toBe(p);
  });

  it('reabrir o app preserva os dias concluídos', async () => {
    const arm = armazenamentoFalso();
    let p = concluirDia(nova(), 1, 9, dia(1));
    p = concluirDia(p, 2, 9, dia(2));
    await salvarNovena(arm, p);
    const lido = await lerNovena(arm, 'novena-trabalho');
    expect(lido).toEqual(p);
    expect(proximoDia(lido!)).toBe(3);
  });

  it('Novena de São José: dias 1 a 3, reabre e mostra "dia 4 de 9"', async () => {
    const arm = armazenamentoFalso();
    let p = iniciarNovena('novena-sao-jose', 'novena-sao-jose.radio-cancaonova', dia(1));
    for (let d = 1; d <= 3; d++) p = concluirDia(p, d, 9, dia(d));
    await salvarNovena(arm, p);
    const lido = (await lerNovena(arm, 'novena-sao-jose'))!;
    expect(resumoNovena(lido, 'Novena de São José', 9)).toBe('Novena de São José · dia 4 de 9');
  });

  it('dado salvo com buraco ou corrompido não pula dias', () => {
    const json = JSON.stringify({ ...nova(), concluidos: [{ dia: 1, em: 'a' }, { dia: 3, em: 'b' }] });
    expect(lerNovenaSalva(json)?.concluidos.map((c) => c.dia)).toEqual([1]);
    expect(lerNovenaSalva('não é json')).toBeNull();
  });
});

describe('persistência da aba Rezar (sem conta, no aparelho)', () => {
  it('sessão salva a cada passo e é lida de volta na mesma conta, com a mesma versão', async () => {
    const arm = armazenamentoFalso();
    const agora = new Date(2026, 11, 1, 21, 0);
    let s = criarSessao({ devocaoId: 'santo-terco', versaoId: 'santo-terco.cancaonova', roteiro: 'santo-terco', modalidade: 'hoje', grupos: ['dolorosos'], agora });
    const e = etapasDaSessao(s);
    for (let n = 0; n < 30; n++) {
      s = avancar(s, e, agora);
      await salvarSessao(arm, s); // a tela grava depois de cada passo
    }
    const lida = await lerSessao(arm, 'santo-terco');
    expect(lida?.etapaId).toBe(s.etapaId);
    expect(lida?.versaoId).toBe('santo-terco.cancaonova');
    expect([...arm.dados.keys()]).toEqual(['sessao:santo-terco']);
  });

  it('favoritos: salvar, reabrir e ler', async () => {
    const arm = armazenamentoFalso();
    expect(await lerFavoritos(arm)).toEqual([]);
    await salvarFavoritos(arm, ['pai-nosso', 'novena-trabalho']);
    expect(await lerFavoritos(arm)).toEqual(['pai-nosso', 'novena-trabalho']);
    await arm.gravar('favoritos', '{quebrado');
    expect(await lerFavoritos(arm)).toEqual([]);
  });
});
