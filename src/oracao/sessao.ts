/**
 * Sessão de terço/coroa: onde a pessoa parou.
 *
 * Regras:
 * - Os grupos de mistérios ficam gravados na sessão quando ela começa e nunca mudam depois
 *   (começou na terça com os dolorosos → continua nos dolorosos na quarta).
 * - A posição é o id da etapa (estável). O índice serve só de reserva.
 * - Cada avanço ou volta devolve uma sessão nova, que a tela grava em seguida.
 */
import { dataCivil } from './datas';
import { ehGrupo, GRUPOS, ordinalF, type GrupoId } from './misterios';
import { montarRoteiro } from './roteiros';
import type { Etapa, RoteiroId } from './tipos';

/**
 * - hoje: terço do dia (grupo calculado pela data local).
 * - escolhido: a pessoa escolheu outro grupo (vale só para esta sessão).
 * - rosario: rosário completo, 20 dezenas.
 * - unica: terços e coroas com roteiro único (Divina Misericórdia, Coroa Franciscana).
 */
export type Modalidade = 'hoje' | 'escolhido' | 'rosario' | 'unica';

export type Sessao = {
  formato: 1;
  devocaoId: string;
  versaoId: string;
  roteiro: RoteiroId;
  modalidade: Modalidade;
  grupos: GrupoId[];
  etapaId: string;
  indice: number;
  iniciadaEm: string;
  /** Data civil local em que começou ("2026-12-01"). */
  dataInicio: string;
  atualizadaEm: string;
  concluida: boolean;
};

export function criarSessao(p: {
  devocaoId: string;
  versaoId: string;
  roteiro: RoteiroId;
  modalidade: Modalidade;
  grupos?: GrupoId[];
  agora: Date;
}): Sessao {
  const grupos = p.roteiro === 'santo-terco' ? [...(p.grupos ?? [])] : [];
  if (p.roteiro === 'santo-terco' && grupos.length === 0) {
    throw new Error('O Santo Terço precisa de ao menos um grupo de mistérios');
  }
  const etapas = montarRoteiro(p.roteiro, grupos);
  const primeira = etapas[0];
  if (!primeira) throw new Error('Roteiro vazio');
  const iso = p.agora.toISOString();
  return {
    formato: 1,
    devocaoId: p.devocaoId,
    versaoId: p.versaoId,
    roteiro: p.roteiro,
    modalidade: p.modalidade,
    grupos,
    etapaId: primeira.id,
    indice: 0,
    iniciadaEm: iso,
    dataInicio: dataCivil(p.agora),
    atualizadaEm: iso,
    concluida: false,
  };
}

export function etapasDaSessao(s: Sessao): Etapa[] {
  return montarRoteiro(s.roteiro, s.grupos);
}

/** Posição atual: procura pelo id; se não achar (dado antigo), usa o índice dentro dos limites. */
export function posicao(s: Sessao, etapas: readonly Etapa[]): number {
  const porId = etapas.findIndex((e) => e.id === s.etapaId);
  if (porId >= 0) return porId;
  return Math.min(Math.max(0, s.indice), etapas.length - 1);
}

/** Vai para a próxima etapa. Na última, marca a sessão como concluída. */
export function avancar(s: Sessao, etapas: readonly Etapa[], agora: Date): Sessao {
  const i = posicao(s, etapas);
  if (i >= etapas.length - 1) {
    return { ...s, concluida: true, atualizadaEm: agora.toISOString() };
  }
  return irPara(s, etapas, i + 1, agora);
}

export function voltar(s: Sessao, etapas: readonly Etapa[], agora: Date): Sessao {
  const i = posicao(s, etapas);
  return irPara(s, etapas, Math.max(0, i - 1), agora);
}

function irPara(s: Sessao, etapas: readonly Etapa[], i: number, agora: Date): Sessao {
  const etapa = etapas[i];
  if (!etapa) return s;
  return { ...s, etapaId: etapa.id, indice: i, concluida: false, atualizadaEm: agora.toISOString() };
}

/** Nome da modalidade para mostrar na tela. */
export function nomeDaModalidade(s: Pick<Sessao, 'modalidade' | 'grupos'>): string {
  switch (s.modalidade) {
    case 'hoje':
      return 'Terço de hoje';
    case 'escolhido':
      return 'Terço com mistérios escolhidos';
    case 'rosario':
      return 'Rosário completo · 20 dezenas';
    case 'unica':
      return '';
  }
}

/**
 * Frase concreta para "Continuar rezando", sobre a PRÓXIMA oração a rezar.
 * Ex.: "Mistérios dolorosos · 3ª dezena · próxima conta 6".
 */
export function resumoDaPosicao(s: Sessao, etapas: readonly Etapa[], tituloDevocao: string): string {
  const etapa = etapas[posicao(s, etapas)];
  const partes: string[] = [];
  if (s.roteiro === 'santo-terco') {
    if (s.modalidade === 'rosario') partes.push('Rosário completo');
    const grupoAtual = etapa?.dezena?.nomeDoGrupo ?? (s.grupos[0] ? GRUPOS[s.grupos[0]].nome : '');
    partes.push(grupoAtual);
  } else {
    partes.push(tituloDevocao);
  }
  if (!etapa) return partes.join(' · ');
  if (etapa.secao === 'abertura') partes.push('orações iniciais');
  if (etapa.secao === 'encerramento') partes.push('encerramento');
  if (etapa.dezena) {
    const rotulo = s.roteiro === 'coroa-franciscana' ? 'alegria' : 'dezena';
    partes.push(`${ordinalF(etapa.dezena.numero)} ${rotulo}`);
    if (etapa.dezena.conta) partes.push(`próxima conta ${etapa.dezena.conta}`);
    else if (etapa.tipo === 'anuncio') partes.push('anúncio');
    else partes.push(etapa.titulo.replace(' (opcional)', ''));
  }
  return partes.join(' · ');
}

/** Lê com cuidado uma sessão salva (pode ser de outra versão do app ou estar corrompida). */
export function lerSessaoSalva(json: string | null): Sessao | null {
  if (!json) return null;
  try {
    const v = JSON.parse(json) as Partial<Sessao>;
    const roteiros: RoteiroId[] = ['santo-terco', 'divina-misericordia', 'coroa-franciscana'];
    if (
      v.formato !== 1 ||
      typeof v.devocaoId !== 'string' ||
      typeof v.versaoId !== 'string' ||
      !roteiros.includes(v.roteiro as RoteiroId) ||
      typeof v.etapaId !== 'string' ||
      !Array.isArray(v.grupos) ||
      !v.grupos.every(ehGrupo)
    ) {
      return null;
    }
    return {
      formato: 1,
      devocaoId: v.devocaoId,
      versaoId: v.versaoId,
      roteiro: v.roteiro as RoteiroId,
      modalidade: (['hoje', 'escolhido', 'rosario', 'unica'] as const).includes(v.modalidade as Modalidade)
        ? (v.modalidade as Modalidade)
        : 'escolhido',
      grupos: v.grupos,
      etapaId: v.etapaId,
      indice: typeof v.indice === 'number' ? v.indice : 0,
      iniciadaEm: String(v.iniciadaEm ?? ''),
      dataInicio: String(v.dataInicio ?? ''),
      atualizadaEm: String(v.atualizadaEm ?? ''),
      concluida: v.concluida === true,
    };
  } catch {
    return null;
  }
}
