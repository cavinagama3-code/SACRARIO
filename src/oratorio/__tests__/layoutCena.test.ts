import {
  areaDeToque,
  CENA,
  DECORACAO,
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

  it('toda a decoração cabe na cena (nada é cortado em telas estreitas)', () => {
    for (const r of Object.values(DECORACAO)) {
      expect(r.x).toBeGreaterThanOrEqual(0);
      expect(r.y).toBeGreaterThanOrEqual(0);
      expect(r.x + r.largura).toBeLessThanOrEqual(CENA.largura);
      expect(r.y + r.altura).toBeLessThanOrEqual(CENA.altura);
    }
  });

  it('os objetos tocáveis ficam dentro da moldura do oratório', () => {
    const m = DECORACAO.moldura;
    for (const objeto of ORDEM_OBJETOS) {
      const t = areaDeToque(objeto);
      expect(t.x).toBeGreaterThanOrEqual(m.x);
      expect(t.x + t.largura).toBeLessThanOrEqual(m.x + m.largura);
    }
  });

  it('o oratório não tem portas (decisão de 02/12/2026)', () => {
    const nomes = Object.keys(DECORACAO).join(' ').toLowerCase();
    expect(nomes).not.toMatch(/porta|dobradi|puxador/);
  });

  it('a cena fica centrada: Bíblia e caderno estão à mesma distância das bordas', () => {
    const esquerda = OBJETOS.biblia.x;
    const direita = CENA.largura - (OBJETOS.caderno.x + OBJETOS.caderno.largura);
    expect(esquerda).toBe(direita);
    expect(OBJETOS.terco.x + OBJETOS.terco.largura / 2).toBe(CENA.largura / 2);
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
