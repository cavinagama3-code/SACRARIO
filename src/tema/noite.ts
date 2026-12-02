import { Platform } from 'react-native';

/**
 * Tema Noite (Especificação v0.3, seção 19).
 * As quatro primeiras cores vêm da especificação; as demais são
 * apoio provisório da arte do protótipo. O contraste dos pares usados
 * em texto e controles é conferido em src/tema/__tests__/contraste.test.ts.
 */
export const cores = {
  parede: '#2A2140',
  nicho: '#1D1530',
  ouro: '#D9B45A',
  marfim: '#EFE6D2',
  /** Texto secundário sobre parede ou nicho. */
  marfimSuave: '#CFC6DD',

  // Arte provisória do oratório
  madeira: '#7A4E2A',
  madeiraEscura: '#4E3019',
  madeiraClara: '#9A6A3C',
  linho: '#F1ECE0',
  manto: '#3E5BA9',
  veu: '#F4EFE4',
  pele: '#E6C7A3',
  peleMorena: '#5B3A29',
  mantoAparecida: '#22356E',
  mantoJose: '#7A5230',
  tunicaJose: '#4E6B47',
  cabeloJose: '#4A3020',
  contaTerco: '#6B3E1E',
  capaBiblia: '#6E2028',
  capaCaderno: '#3F6B4F',
  flor: '#E9A3B4',
  folha: '#5C8A5A',
} as const;

export const espaco = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 } as const;
export const raio = { m: 12, l: 16, xl: 24 } as const;

/** Alvo de toque mínimo (Android recomenda 48 dp; a especificação pede 44 pt). */
export const ALVO_MINIMO = 48;

export const fonteSerifa = Platform.select({
  android: 'serif',
  ios: 'Georgia',
  default: 'Georgia, serif',
});

export const texto = {
  titulo: { fontFamily: fonteSerifa, fontSize: 28, color: cores.marfim },
  subtitulo: { fontSize: 16, color: cores.marfimSuave },
  corpo: { fontSize: 17, lineHeight: 26, color: cores.marfim },
  rotulo: { fontSize: 17, fontWeight: '600' as const, color: cores.marfim },
};
