/**
 * Textos de apresentação da aba Rezar (funções puras, testáveis).
 */
import { devocaoPorId } from './catalogo';
import { novenaConcluida, resumoNovena, type ProgressoNovena } from './novena';
import { etapasDaSessao, resumoDaPosicao, type Sessao } from './sessao';
import type { Direitos, EstadoEditorial, Fonte, Versao } from './tipos';

export function rotuloDisponibilidade(v: Versao): string {
  switch (v.disponibilidade) {
    case 'rezavel':
      return 'Rezar no app · funciona sem internet';
    case 'fonte-externa':
      return 'Ler na fonte · precisa de internet';
    case 'inventario':
      return 'Em preparação';
  }
}

export const NOMES_DIREITOS: Readonly<Record<Direitos, string>> = {
  'formula-tradicional': 'Fórmula tradicional de uso comum, transcrita pelo app',
  'reservados-instituicao': 'Texto da instituição; o app só abre o link',
  'nao-verificado': 'Situação do texto não verificada',
};

export const NOMES_ESTADO: Readonly<Record<EstadoEditorial, string>> = {
  'revisao-pendente': 'Revisão pendente (ainda não conferido por padre ou teólogo)',
  'aguardando-texto': 'Texto não incluído no app',
  revisado: 'Revisado',
};

export function papelDaFonte(f: Fonte): string {
  return f.papel === 'roteiro' ? 'texto ou roteiro' : 'referência da devoção';
}

export type ItemContinuar = {
  chave: string;
  devocaoId: string;
  tipo: 'sessao' | 'novena';
  titulo: string;
  detalhe: string;
  atualizadoEm: string;
};

/**
 * "Continuar rezando": terços/coroas não concluídos e novenas começadas e não terminadas.
 * O mais recente primeiro. Uma novena e um terço podem aparecer juntos.
 */
export function itensContinuar(
  sessoes: Readonly<Record<string, Sessao>>,
  novenas: Readonly<Record<string, ProgressoNovena>>,
): ItemContinuar[] {
  const itens: ItemContinuar[] = [];
  for (const s of Object.values(sessoes)) {
    if (s.concluida) continue;
    const d = devocaoPorId(s.devocaoId);
    if (!d) continue;
    itens.push({
      chave: `sessao:${s.devocaoId}`,
      devocaoId: s.devocaoId,
      tipo: 'sessao',
      titulo: d.titulo,
      detalhe: resumoDaPosicao(s, etapasDaSessao(s), d.titulo),
      atualizadoEm: s.atualizadaEm,
    });
  }
  for (const p of Object.values(novenas)) {
    const d = devocaoPorId(p.devocaoId);
    const total = d?.versoes.find((v) => v.id === p.versaoId)?.novena?.totalDias ?? 9;
    if (!d || novenaConcluida(p, total)) continue;
    const ultima = p.concluidos[p.concluidos.length - 1];
    itens.push({
      chave: `novena:${p.devocaoId}`,
      devocaoId: p.devocaoId,
      tipo: 'novena',
      titulo: d.titulo,
      detalhe: resumoNovena(p, d.titulo, total),
      atualizadoEm: ultima ? ultima.em : p.iniciadaEm,
    });
  }
  return itens.sort((a, b) => b.atualizadoEm.localeCompare(a.atualizadoEm));
}
