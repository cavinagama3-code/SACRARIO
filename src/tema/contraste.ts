/**
 * Razão de contraste entre duas cores, pela fórmula da WCAG 2.x.
 * 4,5 é o mínimo AA para texto normal; 3 para texto grande e contornos.
 */
export function razaoDeContraste(corA: string, corB: string): number {
  const la = luminancia(corA);
  const lb = luminancia(corB);
  const [clara, escura] = la > lb ? [la, lb] : [lb, la];
  return (clara + 0.05) / (escura + 0.05);
}

function luminancia(hex: string): number {
  const limpo = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(limpo)) {
    throw new Error(`Cor inválida: ${hex}`);
  }
  const canais = [0, 2, 4].map((i) => parseInt(limpo.slice(i, i + 2), 16) / 255);
  const [r, g, b] = canais.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [
    number,
    number,
    number,
  ];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
