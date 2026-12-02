import { dataPorExtenso } from '../data';
import { modoSugerido } from '@/preferencias/modoExibicao';

describe('dataPorExtenso', () => {
  it('escreve a data local em português', () => {
    expect(dataPorExtenso(new Date(2026, 11, 2, 9, 0))).toBe('quarta-feira, 2 de dezembro');
    expect(dataPorExtenso(new Date(2027, 2, 1, 0, 5))).toBe('segunda-feira, 1 de março');
  });
});

describe('modoSugerido', () => {
  it('mostra a cena por padrão', () => {
    expect(modoSugerido({ leitorDeTelaAtivo: false, escalaDaFonte: 1 })).toBe('cena');
  });
  it('sugere a lista com leitor de tela', () => {
    expect(modoSugerido({ leitorDeTelaAtivo: true, escalaDaFonte: 1 })).toBe('lista');
  });
  it('sugere a lista com fonte grande', () => {
    expect(modoSugerido({ leitorDeTelaAtivo: false, escalaDaFonte: 1.5 })).toBe('lista');
    expect(modoSugerido({ leitorDeTelaAtivo: false, escalaDaFonte: 1.3 })).toBe('cena');
  });
});
