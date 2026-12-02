import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { DESTINOS, type DestinoId } from './destinos';

/** Abre um destino do oratório. Usado pela cena, pela lista e pela aba Oração. */
export function useAbrirDestino() {
  const router = useRouter();
  return useCallback((id: DestinoId) => router.navigate(DESTINOS[id].rota), [router]);
}

/**
 * Volta ao oratório de qualquer tela: fecha as telas empilhadas
 * (Terço, Liturgia) e seleciona a aba Oratório.
 */
export function useVoltarAoOratorio() {
  const router = useRouter();
  return useCallback(() => {
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.navigate('/');
  }, [router]);
}
