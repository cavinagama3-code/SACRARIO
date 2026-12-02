import type { ObjetoTocavel } from '@/oratorio/layoutCena';

/**
 * Registro único dos destinos do oratório.
 * A cena ilustrada e a lista acessível leem daqui (o terço abre a aba Rezar),
 * então todas levam exatamente às mesmas rotas.
 */
export type DestinoId = 'terco' | 'liturgia' | 'plano';

export type Destino = {
  id: DestinoId;
  titulo: string;
  /** Frase curta usada na lista e como dica do leitor de tela. */
  descricao: string;
  /** Caminho no Expo Router (arquivo correspondente em src/app). */
  rota: '/oracao' | '/liturgia' | '/plano';
  objeto: ObjetoTocavel;
  /** Nome do objeto como a pessoa o reconhece na cena. */
  nomeDoObjeto: string;
};

export const DESTINOS: Readonly<Record<DestinoId, Destino>> = {
  terco: {
    id: 'terco',
    titulo: 'Rezar',
    descricao: 'Terço de hoje, novenas e orações',
    rota: '/oracao',
    objeto: 'terco',
    nomeDoObjeto: 'Terço',
  },
  liturgia: {
    id: 'liturgia',
    titulo: 'Liturgia do dia',
    descricao: 'Leituras da missa de hoje',
    rota: '/liturgia',
    objeto: 'biblia',
    nomeDoObjeto: 'Bíblia',
  },
  plano: {
    id: 'plano',
    titulo: 'Plano do dia',
    descricao: 'Sua rotina de oração para hoje',
    rota: '/plano',
    objeto: 'caderno',
    nomeDoObjeto: 'Caderno',
  },
};

/** Ordem em que os destinos aparecem na lista. */
export const ORDEM_DESTINOS: readonly DestinoId[] = ['terco', 'liturgia', 'plano'];

export function destinoDoObjeto(objeto: ObjetoTocavel): Destino {
  const encontrado = Object.values(DESTINOS).find((d) => d.objeto === objeto);
  if (!encontrado) {
    throw new Error(`Objeto sem destino: ${objeto}`);
  }
  return encontrado;
}
