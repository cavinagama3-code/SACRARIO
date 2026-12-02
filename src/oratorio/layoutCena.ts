/**
 * Geometria da cena do oratório.
 *
 * Tudo é desenhado num "papel" fixo de 300 x 360 unidades. Na tela, cada
 * unidade é multiplicada pela escala `s` (largura real / 300). Como a arte e
 * a área de toque usam os mesmos retângulos, o toque acompanha o objeto em
 * qualquer largura de tela.
 */

export const CENA = { largura: 300, altura: 360 } as const;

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
  biblia: { x: 70, y: 200, largura: 46, altura: 46 },
  caderno: { x: 184, y: 200, largura: 46, altura: 46 },
  terco: { x: 112, y: 258, largura: 76, altura: 50 },
};

/** Peças decorativas (sem função), em unidades da cena. */
export const DECORACAO = {
  portaEsquerda: { x: 2, y: 44, largura: 28, altura: 290 },
  portaDireita: { x: 270, y: 44, largura: 28, altura: 290 },
  moldura: { x: 30, y: 16, largura: 240, altura: 330 },
  nicho: { x: 50, y: 62, largura: 200, altura: 184 },
  luz: { x: 90, y: 80, largura: 120, altura: 120 },
  brasao: { x: 138, y: 26, largura: 24, altura: 24 },
  santa: { x: 128, y: 92, largura: 44, altura: 124 },
  pedestal: { x: 124, y: 214, largura: 52, altura: 12 },
  floresEsquerda: { x: 74, y: 150, largura: 32, altura: 48 },
  floresDireita: { x: 194, y: 150, largura: 32, altura: 48 },
  mesa: { x: 44, y: 246, largura: 212, altura: 86 },
  toalha: { x: 50, y: 246, largura: 200, altura: 68 },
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
