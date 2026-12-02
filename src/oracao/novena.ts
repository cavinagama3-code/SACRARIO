/**
 * Progresso de novena.
 * - A pessoa escolhe quando começar e conclui um dia por vez.
 * - Ficar dias sem rezar não apaga nada: o próximo dia continua esperando.
 * - "Concluir este dia" só vale para o dia que está na tela: um segundo toque
 *   (ou um toque repetido rápido) não pula o dia seguinte.
 */
import { dataCivil } from './datas';

export type ProgressoNovena = {
  formato: 1;
  devocaoId: string;
  versaoId: string;
  iniciadaEm: string;
  /** Dias concluídos, em ordem (1, 2, 3...), com a data civil local de cada um. */
  concluidos: { dia: number; em: string }[];
};

export function iniciarNovena(devocaoId: string, versaoId: string, agora: Date): ProgressoNovena {
  return { formato: 1, devocaoId, versaoId, iniciadaEm: agora.toISOString(), concluidos: [] };
}

/** Dia a rezar agora (1 a total). Depois do último, devolve total + 1. */
export function proximoDia(p: ProgressoNovena): number {
  return p.concluidos.length + 1;
}

export function novenaConcluida(p: ProgressoNovena, totalDias: number): boolean {
  return p.concluidos.length >= totalDias;
}

/**
 * Conclui `dia` se ele for exatamente o próximo. Qualquer outro valor (dia repetido,
 * dia futuro, novena já completa) devolve o mesmo progresso, sem mudança.
 */
export function concluirDia(p: ProgressoNovena, dia: number, totalDias: number, agora: Date): ProgressoNovena {
  if (dia !== proximoDia(p) || dia > totalDias) return p;
  return { ...p, concluidos: [...p.concluidos, { dia, em: dataCivil(agora) }] };
}

export function resumoNovena(p: ProgressoNovena, titulo: string, totalDias: number): string {
  if (novenaConcluida(p, totalDias)) return `${titulo} · concluída`;
  return `${titulo} · dia ${proximoDia(p)} de ${totalDias}`;
}

export function lerNovenaSalva(json: string | null): ProgressoNovena | null {
  if (!json) return null;
  try {
    const v = JSON.parse(json) as Partial<ProgressoNovena>;
    if (v.formato !== 1 || typeof v.devocaoId !== 'string' || typeof v.versaoId !== 'string') return null;
    const lista = Array.isArray(v.concluidos) ? v.concluidos : [];
    // Mantém só a sequência válida 1, 2, 3... (protege contra dado corrompido).
    const concluidos: { dia: number; em: string }[] = [];
    for (const c of lista) {
      if (c && c.dia === concluidos.length + 1) concluidos.push({ dia: c.dia, em: String(c.em ?? '') });
    }
    return { formato: 1, devocaoId: v.devocaoId, versaoId: v.versaoId, iniciadaEm: String(v.iniciadaEm ?? ''), concluidos };
  } catch {
    return null;
  }
}
