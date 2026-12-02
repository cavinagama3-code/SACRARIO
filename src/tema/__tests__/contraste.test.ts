import { razaoDeContraste } from '../contraste';
import { cores } from '../noite';

const AA_TEXTO = 4.5;

describe('contraste do tema Noite', () => {
  it('confere a fórmula com valores conhecidos', () => {
    expect(razaoDeContraste('#000000', '#FFFFFF')).toBeCloseTo(21);
    expect(razaoDeContraste('#777777', '#777777')).toBeCloseTo(1);
  });

  const pares: [string, string, string][] = [
    ['marfim sobre parede', cores.marfim, cores.parede],
    ['marfim sobre nicho', cores.marfim, cores.nicho],
    ['ouro sobre parede (botões)', cores.ouro, cores.parede],
    ['ouro sobre nicho (aba ativa, cabeçalho)', cores.ouro, cores.nicho],
    ['marfim suave sobre parede', cores.marfimSuave, cores.parede],
    ['marfim suave sobre nicho (aba inativa)', cores.marfimSuave, cores.nicho],
  ];

  it.each(pares)('%s atinge AA para texto (4,5:1)', (_nome, frente, fundo) => {
    expect(razaoDeContraste(frente, fundo)).toBeGreaterThanOrEqual(AA_TEXTO);
  });

  it('objetos tocáveis se destacam do fundo (3:1 para elementos gráficos)', () => {
    expect(razaoDeContraste(cores.contaTerco, cores.linho)).toBeGreaterThanOrEqual(3);
    expect(razaoDeContraste(cores.ouro, cores.capaBiblia)).toBeGreaterThanOrEqual(3);
  });
});
