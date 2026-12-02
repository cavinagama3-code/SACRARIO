import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { abrirEstadoOracao } from '@/persistencia/armazenamento';
import type { Armazenamento } from '@/persistencia/tipos';
import { CATALOGO } from './catalogo';
import { concluirDia, iniciarNovena, type ProgressoNovena } from './novena';
import { lerFavoritos, lerNovena, lerSessao, salvarFavoritos, salvarNovena, salvarSessao } from './repositorio';
import type { Sessao } from './sessao';

type EstadoOracao = {
  /** Sessões de terço/coroa por devoção (inclui concluídas). */
  sessoes: Readonly<Record<string, Sessao>>;
  novenas: Readonly<Record<string, ProgressoNovena>>;
  favoritos: ReadonlySet<string>;
  /** Grava a sessão (início, avanço, volta, conclusão). */
  gravarSessao: (s: Sessao) => void;
  comecarNovena: (devocaoId: string, versaoId: string) => void;
  /** Só conclui se `dia` for o próximo: toque repetido não pula dia. */
  concluirDiaDaNovena: (devocaoId: string, dia: number, totalDias: number) => void;
  alternarFavorito: (devocaoId: string) => void;
};

const Contexto = createContext<EstadoOracao | null>(null);

/**
 * Estado pessoal da aba Rezar, salvo só no aparelho (SQLite; no navegador, localStorage).
 * Funciona sem conta e sem internet.
 * Os "espelhos" (refs) são atualizados na hora do toque, antes do React redesenhar:
 * assim dois toques seguidos veem o valor já atualizado.
 */
export function OracaoProvider({ children }: { children: ReactNode }) {
  const [sessoes, setSessoes] = useState<Record<string, Sessao>>({});
  const [novenas, setNovenas] = useState<Record<string, ProgressoNovena>>({});
  const [favoritos, setFavoritos] = useState<ReadonlySet<string>>(new Set());
  const [carregado, setCarregado] = useState(false);
  const espelho = useRef({ sessoes, novenas, favoritos });
  const fila = useRef<Promise<unknown>>(Promise.resolve());

  /** Gravações em fila, na ordem dos toques. Um erro não trava as próximas. */
  const gravar = useCallback((acao: (arm: Armazenamento) => Promise<void>) => {
    fila.current = fila.current
      .then(() => abrirEstadoOracao())
      .then(acao)
      .catch((erro: unknown) => console.warn('Não foi possível salvar o progresso de oração', erro));
  }, []);

  useEffect(() => {
    let montado = true;
    (async () => {
      const arm = await abrirEstadoOracao();
      const s: Record<string, Sessao> = {};
      const n: Record<string, ProgressoNovena> = {};
      for (const d of CATALOGO) {
        if (d.versoes.some((v) => v.roteiro)) {
          const lida = await lerSessao(arm, d.id);
          if (lida) s[d.id] = lida;
        }
        if (d.versoes.some((v) => v.novena)) {
          const lida = await lerNovena(arm, d.id);
          if (lida) n[d.id] = lida;
        }
      }
      const fav = new Set(await lerFavoritos(arm));
      if (!montado) return;
      espelho.current = { sessoes: s, novenas: n, favoritos: fav };
      setSessoes(s);
      setNovenas(n);
      setFavoritos(fav);
    })()
      .catch((erro: unknown) => console.warn('Não foi possível ler o progresso de oração', erro))
      .finally(() => montado && setCarregado(true));
    return () => {
      montado = false;
    };
  }, []);

  const gravarSessao = useCallback(
    (s: Sessao) => {
      const novo = { ...espelho.current.sessoes, [s.devocaoId]: s };
      espelho.current = { ...espelho.current, sessoes: novo };
      setSessoes(novo);
      gravar((arm) => salvarSessao(arm, s));
    },
    [gravar],
  );

  const salvarProgressoNovena = useCallback(
    (p: ProgressoNovena) => {
      const novo = { ...espelho.current.novenas, [p.devocaoId]: p };
      espelho.current = { ...espelho.current, novenas: novo };
      setNovenas(novo);
      gravar((arm) => salvarNovena(arm, p));
    },
    [gravar],
  );

  const comecarNovena = useCallback(
    (devocaoId: string, versaoId: string) => salvarProgressoNovena(iniciarNovena(devocaoId, versaoId, new Date())),
    [salvarProgressoNovena],
  );

  const concluirDiaDaNovena = useCallback(
    (devocaoId: string, dia: number, totalDias: number) => {
      const atual = espelho.current.novenas[devocaoId];
      if (!atual) return;
      const novo = concluirDia(atual, dia, totalDias, new Date());
      if (novo !== atual) salvarProgressoNovena(novo);
    },
    [salvarProgressoNovena],
  );

  const alternarFavorito = useCallback(
    (devocaoId: string) => {
      const novo = new Set(espelho.current.favoritos);
      if (novo.has(devocaoId)) novo.delete(devocaoId);
      else novo.add(devocaoId);
      espelho.current = { ...espelho.current, favoritos: novo };
      setFavoritos(novo);
      gravar((arm) => salvarFavoritos(arm, [...novo]));
    },
    [gravar],
  );

  const valor = useMemo<EstadoOracao>(
    () => ({ sessoes, novenas, favoritos, gravarSessao, comecarNovena, concluirDiaDaNovena, alternarFavorito }),
    [sessoes, novenas, favoritos, gravarSessao, comecarNovena, concluirDiaDaNovena, alternarFavorito],
  );

  // Leitura local de poucos milissegundos; evita mostrar "sem progresso" e trocar em seguida.
  if (!carregado) return null;
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useOracao(): EstadoOracao {
  const v = useContext(Contexto);
  if (!v) throw new Error('useOracao precisa estar dentro de OracaoProvider');
  return v;
}
