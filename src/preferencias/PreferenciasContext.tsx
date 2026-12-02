import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, useWindowDimensions } from 'react-native';
import { modoSugerido, type ModoExibicao } from './modoExibicao';

type Preferencias = {
  /** Modo em uso agora: escolha da pessoa ou, sem escolha, o sugerido. */
  modoExibicao: ModoExibicao;
  /** true quando a pessoa escolheu explicitamente. */
  modoEscolhido: boolean;
  escolherModo: (modo: ModoExibicao) => void;
};

const Contexto = createContext<Preferencias | null>(null);

/**
 * Preferências da sessão. No Marco A ficam só na memória:
 * ao fechar o app, voltam ao sugerido. A persistência entra no Marco B.
 */
export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [escolha, setEscolha] = useState<ModoExibicao | null>(null);
  const leitorDeTelaAtivo = useLeitorDeTela();
  const { fontScale } = useWindowDimensions();

  const valor = useMemo<Preferencias>(
    () => ({
      modoExibicao: escolha ?? modoSugerido({ leitorDeTelaAtivo, escalaDaFonte: fontScale }),
      modoEscolhido: escolha !== null,
      escolherModo: setEscolha,
    }),
    [escolha, leitorDeTelaAtivo, fontScale],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function usePreferencias(): Preferencias {
  const valor = useContext(Contexto);
  if (!valor) {
    throw new Error('usePreferencias precisa estar dentro de PreferenciasProvider');
  }
  return valor;
}

function useLeitorDeTela(): boolean {
  const [ativo, setAtivo] = useState(false);
  useEffect(() => {
    // No navegador, o react-native-web sempre responde "ativo"; a detecção só vale no aparelho.
    if (Platform.OS === 'web') return;
    let montado = true;
    AccessibilityInfo.isScreenReaderEnabled()
      .then((v) => montado && setAtivo(v))
      .catch(() => undefined);
    const inscricao = AccessibilityInfo.addEventListener('screenReaderChanged', setAtivo);
    return () => {
      montado = false;
      inscricao.remove();
    };
  }, []);
  return ativo;
}
