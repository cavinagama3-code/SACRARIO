import { observarDataCivil, type DependenciasRelogio } from '../observarData';

/** Relógio de mentira: dá para adiantar a hora, disparar o temporizador e simular a volta ao app. */
function relogioFalso(inicio: Date) {
  let agora = inicio;
  let timer: { fn: () => void; ms: number } | null = null;
  let voltar: (() => void) | null = null;
  const dep: DependenciasRelogio = {
    agora: () => agora,
    agendar: (fn, ms) => {
      timer = { fn, ms };
      return () => {
        timer = null;
      };
    },
    aoVoltarAoApp: (fn) => {
      voltar = fn;
      return () => {
        voltar = null;
      };
    },
  };
  return {
    dep,
    ajustar: (d: Date) => (agora = d),
    dispararTimer: () => timer?.fn(),
    voltarAoApp: () => voltar?.(),
    msAgendado: () => timer?.ms,
    ativo: () => timer !== null || voltar !== null,
  };
}

describe('atualizar o terço do dia', () => {
  it('na virada da meia-noite com a tela aberta', () => {
    const r = relogioFalso(new Date(2026, 11, 1, 23, 59, 0));
    const mudancas: string[] = [];
    observarDataCivil((d) => mudancas.push(d), r.dep);
    expect(r.msAgendado()).toBe(60_000 + 500);
    r.ajustar(new Date(2026, 11, 2, 0, 0, 0, 500));
    r.dispararTimer();
    expect(mudancas).toEqual(['2026-12-02']);
  });

  it('ao voltar do segundo plano em outro dia (temporizador parado)', () => {
    const r = relogioFalso(new Date(2026, 11, 1, 22, 0));
    const mudancas: string[] = [];
    observarDataCivil((d) => mudancas.push(d), r.dep);
    r.voltarAoApp(); // mesmo dia: nada muda
    expect(mudancas).toEqual([]);
    r.ajustar(new Date(2026, 11, 2, 7, 30));
    r.voltarAoApp();
    expect(mudancas).toEqual(['2026-12-02']);
  });

  it('para de observar ao sair da tela', () => {
    const r = relogioFalso(new Date(2026, 11, 1, 22, 0));
    const parar = observarDataCivil(() => undefined, r.dep);
    parar();
    expect(r.ativo()).toBe(false);
  });
});
