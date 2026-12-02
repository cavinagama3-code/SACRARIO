/**
 * Geometria da cena do oratório.
 *
 * Tudo é desenhado num "papel" fixo de 280 x 360 unidades. Na tela, cada
 * unidade é multiplicada pela escala `s` (largura real / 280). Como a arte e
 * a área de toque usam os mesmos retângulos, o toque acompanha o objeto em
 * qualquer largura de tela.
 */

export const CENA = { largura: 280, altura: 360 } as const;

/** Limites da largura da cena em dp. Abaixo disso os alvos de toque ficariam pequenos. */
export const LARGURA_MINIMA_CENA = 260;
export const LARGURA_MAXIMA_CENA = 440;

/** Folga, em unidades da cena, somada em volta do desenho de cada objeto tocável. */
export const FOLGA_TOQUE = 6;

export type Retangulo = { x: number; y: number; largura: number; altura: number };

/** Objetos que levam a algum lugar. Os decorativos ficam fora desta lista. */
export type ObjetoTocavel = 'biblia' | 'caderno' | 'terco';

/** Ordem de foco para leitor de tela: de cima para baixo, da esquerda para a direita. */
export const ORDEM_OBJETOS: readonly ObjetoTocavel[] = ['biblia', 'caderno', 'terco'];

export const OBJETOS: Readonly<Record<ObjetoTocavel, Retangulo>> = {
  biblia: { x: 56, y: 200, largura: 46, altura: 46 },
  caderno: { x: 178, y: 200, largura: 46, altura: 46 },
  terco: { x: 102, y: 258, largura: 76, altura: 50 },
};

/**
 * Peças decorativas (sem função), em unidades da cena.
 * Decisão de 02/12/2026: o oratório não tem portas. A moldura ocupa a
 * largura toda e tudo fica visível e tocável assim que a tela aparece.
 */
export const DECORACAO = {
  moldura: { x: 10, y: 14, largura: 260, altura: 322 },
  /** Filete dourado por dentro da moldura (entalhe). */
  friso: { x: 17, y: 21, largura: 246, altura: 308 },
  nicho: { x: 32, y: 60, largura: 216, altura: 186 },
  luz: { x: 76, y: 74, largura: 128, altura: 128 },
  /** Segundo halo, mais concentrado em volta do santo. */
  luzInterna: { x: 96, y: 108, largura: 88, altura: 88 },
  brasao: { x: 128, y: 24, largura: 24, altura: 24 },
  santa: { x: 118, y: 92, largura: 44, altura: 124 },
  pedestal: { x: 114, y: 214, largura: 52, altura: 12 },
  floresEsquerda: { x: 60, y: 150, largura: 32, altura: 48 },
  floresDireita: { x: 188, y: 150, largura: 32, altura: 48 },
  mesa: { x: 24, y: 246, largura: 232, altura: 84 },
  toalha: { x: 32, y: 246, largura: 216, altura: 68 },
  /** Base de madeira em que o oratório se apoia. */
  base: { x: 2, y: 330, largura: 276, altura: 16 },
} as const satisfies Record<string, Retangulo>;

/** Retângulo do desenho acrescido da folga de toque. */
export function areaDeToque(objeto: ObjetoTocavel): Retangulo {
  const r = OBJETOS[objeto];
  return {
    x: r.x - FOLGA_TOQUE,
    y: r.y - FOLGA_TOQUE,
    largura: r.largura + FOLGA_TOQUE * 2,
    altura: r.altura + FOLGA_TOQUE * 2,
  };
}

/**
 * Escolhe a escala da cena para caber no espaço disponível,
 * respeitando a largura mínima e máxima.
 */
export function escalaDaCena(larguraDisponivel: number, alturaDisponivel: number): number {
  const larguraPelaAltura = (alturaDisponivel * CENA.largura) / CENA.altura;
  const largura = Math.min(larguraDisponivel, larguraPelaAltura, LARGURA_MAXIMA_CENA);
  return Math.max(largura, LARGURA_MINIMA_CENA) / CENA.largura;
}

/** Converte um retângulo da cena para dp na tela. */
export function escalar(r: Retangulo, s: number): { left: number; top: number; width: number; height: number } {
  return { left: r.x * s, top: r.y * s, width: r.largura * s, height: r.altura * s };
}

export function seSobrepoem(a: Retangulo, b: Retangulo): boolean {
  return a.x < b.x + b.largura && b.x < a.x + a.largura && a.y < b.y + b.altura && b.y < a.y + a.altura;
}
