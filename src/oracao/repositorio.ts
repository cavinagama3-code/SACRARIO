/**
 * Leitura e gravação do estado pessoal da aba Rezar (no aparelho).
 * Chaves estáveis na tabela estado_oracao:
 * - "sessao:<devocaoId>"  → sessão de terço/coroa (JSON)
 * - "novena:<devocaoId>"  → progresso de novena (JSON)
 * - "favoritos"           → lista de ids de devoção (JSON)
 */
import type { Armazenamento } from '@/persistencia/tipos';
import { lerNovenaSalva, type ProgressoNovena } from './novena';
import { lerSessaoSalva, type Sessao } from './sessao';

export const CHAVES_ORACAO = {
  sessao: (devocaoId: string) => `sessao:${devocaoId}`,
  novena: (devocaoId: string) => `novena:${devocaoId}`,
  favoritos: 'favoritos',
} as const;

export async function lerSessao(arm: Armazenamento, devocaoId: string): Promise<Sessao | null> {
  return lerSessaoSalva(await arm.ler(CHAVES_ORACAO.sessao(devocaoId)));
}

export function salvarSessao(arm: Armazenamento, s: Sessao): Promise<void> {
  return arm.gravar(CHAVES_ORACAO.sessao(s.devocaoId), JSON.stringify(s));
}

export async function lerNovena(arm: Armazenamento, devocaoId: string): Promise<ProgressoNovena | null> {
  return lerNovenaSalva(await arm.ler(CHAVES_ORACAO.novena(devocaoId)));
}

export function salvarNovena(arm: Armazenamento, p: ProgressoNovena): Promise<void> {
  return arm.gravar(CHAVES_ORACAO.novena(p.devocaoId), JSON.stringify(p));
}

export async function lerFavoritos(arm: Armazenamento): Promise<string[]> {
  try {
    const v: unknown = JSON.parse((await arm.ler(CHAVES_ORACAO.favoritos)) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function salvarFavoritos(arm: Armazenamento, ids: readonly string[]): Promise<void> {
  return arm.gravar(CHAVES_ORACAO.favoritos, JSON.stringify([...ids]));
}
