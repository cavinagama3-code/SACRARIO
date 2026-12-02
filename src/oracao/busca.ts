/**
 * Busca do catálogo: ignora acentos, cedilha e maiúsculas.
 * "terco", "Terço" e "TERÇO" são a mesma coisa; "Sao Jose" encontra "São José".
 */
import { NOMES_CATEGORIA, NOMES_TIPO, type Categoria, type Devocao, type Intencao } from './tipos';

export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // tira acentos e cedilha (vêm separados depois do NFD)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Texto em que a busca procura: título, nomes alternativos, etiquetas, tipo e categoria. */
function textoPesquisavel(d: Devocao): string {
  return normalizar(
    [d.titulo, ...d.nomesAlternativos, ...d.etiquetas, NOMES_TIPO[d.tipo], NOMES_CATEGORIA[d.categoria]].join(' '),
  );
}

export type Filtro = {
  texto?: string;
  categoria?: Categoria | null;
  intencao?: Intencao | null;
  /** Só favoritos, quando informado. */
  favoritos?: ReadonlySet<string> | null;
};

/**
 * Todas as palavras digitadas precisam aparecer (em qualquer ordem; o começo de uma palavra
 * basta, para achar enquanto digita). Ordem: primeiro quem tem as palavras inteiras no
 * título ou nos nomes alternativos ("Sao Jose" → "Oração a São José" antes de "São Josemaria").
 */
export function filtrar(devocoes: readonly Devocao[], f: Filtro): Devocao[] {
  const palavras = normalizar(f.texto ?? '')
    .split(' ')
    .filter(Boolean);
  const encontrados = devocoes.filter((d) => {
    if (f.categoria && d.categoria !== f.categoria) return false;
    if (f.intencao && !d.intencoes.includes(f.intencao)) return false;
    if (f.favoritos && !f.favoritos.has(d.id)) return false;
    if (palavras.length === 0) return true;
    const alvo = textoPesquisavel(d);
    return palavras.every((p) => alvo.includes(p));
  });
  if (palavras.length === 0) return encontrados;
  const pontos = (d: Devocao) => {
    const nomes = ` ${normalizar([d.titulo, ...d.nomesAlternativos].join(' '))} `;
    return palavras.filter((p) => nomes.includes(` ${p} `)).length;
  };
  // sort é estável: empates mantêm a ordem do catálogo.
  return encontrados.map((d) => ({ d, p: pontos(d) })).sort((a, b) => b.p - a.p).map((x) => x.d);
}

/** Intenções que têm ao menos um item visível (só essas viram filtro). */
export function intencoesComConteudo(devocoes: readonly Devocao[]): Set<Intencao> {
  const s = new Set<Intencao>();
  for (const d of devocoes) for (const i of d.intencoes) s.add(i);
  return s;
}
