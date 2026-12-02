import { existsSync } from 'fs';
import { join } from 'path';
import { DESTINOS, destinoDoObjeto, ORDEM_DESTINOS } from '../destinos';
import { ORDEM_OBJETOS } from '@/oratorio/layoutCena';

const PASTA_APP = join(__dirname, '..', '..', 'app');

/** Arquivo do Expo Router que atende a rota (fora ou dentro do grupo de abas). */
function arquivoDaRota(rota: string): string | undefined {
  const nome = rota.replace(/^\//, '');
  return [join(PASTA_APP, `${nome}.tsx`), join(PASTA_APP, '(abas)', `${nome}.tsx`)].find(existsSync);
}

describe('destinos do oratório', () => {
  it('terço, Bíblia e caderno abrem os destinos combinados', () => {
    expect(destinoDoObjeto('terco').titulo).toBe('Rezar');
    expect(destinoDoObjeto('terco').rota).toBe('/oracao');
    expect(destinoDoObjeto('biblia').titulo).toBe('Liturgia do dia');
    expect(destinoDoObjeto('caderno').titulo).toBe('Plano do dia');
  });

  it('todo objeto tocável da cena tem um destino na lista (paridade cena e lista)', () => {
    const objetosDaLista = ORDEM_DESTINOS.map((id) => DESTINOS[id].objeto).sort();
    expect(objetosDaLista).toEqual([...ORDEM_OBJETOS].sort());
  });

  it('cada destino aponta para um arquivo de rota existente', () => {
    for (const id of ORDEM_DESTINOS) {
      expect(arquivoDaRota(DESTINOS[id].rota)).toBeDefined();
    }
  });
});
