import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, useWindowDimensions } from 'react-native';
import { SANTO_PADRAO, type SantoId } from '@/oratorio/santos';
import { abrirArmazenamento } from '@/persistencia/armazenamento';
import { modoSugerido, type ModoExibicao } from './modoExibicao';
import { lerSanto, salvarSanto } from './repositorio';

type Preferencias = {
  /** Modo em uso agora: escolha da pessoa ou, sem escolha, o sugerido. */
  modoExibicao: ModoExibicao;
  /** true quando a pessoa escolheu explicitamente. */
  modoEscolhido: boolean;
  escolherModo: (modo: ModoExibicao) => void;
  /** Santo de devoção no nicho do oratório. Fica salvo no aparelho. */
  santo: SantoId;
  escolherSanto: (santo: SantoId) => void;
};

const Contexto = createContext<Preferencias | null>(null);

/**
 * Preferências do oratório.
 * - Santo de devoção: salvo no aparelho (SQLite; no navegador, localStorage).
 * - Modo cena/lista: ainda só na memória (tarefa B2).
 */
export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [escolhaModo, setEscolhaModo] = useState<ModoExibicao | null>(null);
  const [santo, setSanto] = useState<SantoId>(SANTO_PADRAO);
  const [carregado, setCarregado] = useState(false);
  const leitorDeTelaAtivo = useLeitorDeTela();
  const { fontScale } = useWindowDimensions();

  useEffect(() => {
    let montado = true;
    abrirArmazenamento()
      .then(lerSanto)
      .then((salvo) => montado && setSanto(salvo))
      .catch((erro: unknown) => console.warn('Não foi possível ler as preferências salvas', erro))
      .finally(() => montado && setCarregado(true));
    return () => {
      montado = false;
    };
  }, []);

  const escolherSanto = useCallback((novo: SantoId) => {
    setSanto(novo); // a cena muda na hora; a gravação acontece em seguida
    abrirArmazenamento()
      .then((arm) => salvarSanto(arm, novo))
      .catch((erro: unknown) => console.warn('Não foi possível salvar o santo escolhido', erro));
  }, []);

  const valor = useMemo<Preferencias>(
    () => ({
      modoExibicao: escolhaModo ?? modoSugerido({ leitorDeTelaAtivo, escalaDaFonte: fontScale }),
      modoEscolhido: escolhaModo !== null,
      escolherModo: setEscolhaModo,
      santo,
      escolherSanto,
    }),
    [escolhaModo, leitorDeTelaAtivo, fontScale, santo, escolherSanto],
  );

  // Espera a leitura (poucos milissegundos) para não mostrar um santo e trocar em seguida.
  if (!carregado) return null;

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
