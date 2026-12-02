import {
  areaDeToque,
  CENA,
  escalaDaCena,
  LARGURA_MAXIMA_CENA,
  LARGURA_MINIMA_CENA,
  OBJETOS,
  ORDEM_OBJETOS,
  seSobrepoem,
} from '../layoutCena';
import { ALVO_MINIMO } from '@/tema/noite';

describe('layout da cena do oratório', () => {
  it('cada objeto tocável tem área de toque de pelo menos 48 dp na menor cena', () => {
    const sMin = LARGURA_MINIMA_CENA / CENA.largura;
    for (const objeto of ORDEM_OBJETOS) {
      const area = areaDeToque(objeto);
      expect(area.largura * sMin).toBeGreaterThanOrEqual(ALVO_MINIMO);
      expect(area.altura * sMin).toBeGreaterThanOrEqual(ALVO_MINIMO);
    }
  });

  it('as áreas de toque não se sobrepõem', () => {
    for (const a of ORDEM_OBJETOS) {
      for (const b of ORDEM_OBJETOS) {
        if (a !== b) expect(seSobrepoem(areaDeToque(a), areaDeToque(b))).toBe(false);
      }
    }
  });

  it('as áreas de toque ficam dentro da cena', () => {
    for (const objeto of ORDEM_OBJETOS) {
      const r = areaDeToque(objeto);
      expect(r.x).toBeGreaterThanOrEqual(0);
      expect(r.y).toBeGreaterThanOrEqual(0);
      expect(r.x + r.largura).toBeLessThanOrEqual(CENA.largura);
      expect(r.y + r.altura).toBeLessThanOrEqual(CENA.altura);
    }
  });

  it('a área de toque contém o desenho do objeto', () => {
    for (const objeto of ORDEM_OBJETOS) {
      const d = OBJETOS[objeto];
      const t = areaDeToque(objeto);
      expect(t.x).toBeLessThan(d.x);
      expect(t.x + t.largura).toBeGreaterThan(d.x + d.largura);
    }
  });

  it('a ordem de foco segue a leitura: de cima para baixo, da esquerda para a direita', () => {
    const ordenada = [...ORDEM_OBJETOS].sort((a, b) => OBJETOS[a].y - OBJETOS[b].y || OBJETOS[a].x - OBJETOS[b].x);
    expect(ORDEM_OBJETOS).toEqual(ordenada);
  });

  describe('escalaDaCena', () => {
    it('usa a largura disponível em um celular comum', () => {
      expect(escalaDaCena(360, 800) * CENA.largura).toBeCloseTo(360);
    });
    it('limita pela altura quando a tela é baixa', () => {
      expect(escalaDaCena(400, 360) * CENA.altura).toBeCloseTo(360);
    });
    it('nunca fica menor que a largura mínima (tela pequena)', () => {
      expect(escalaDaCena(200, 200) * CENA.largura).toBeCloseTo(LARGURA_MINIMA_CENA);
    });
    it('não cresce demais em tablets', () => {
      expect(escalaDaCena(1200, 2000) * CENA.largura).toBeCloseTo(LARGURA_MAXIMA_CENA);
    });
  });
});
