import { filtrar, intencoesComConteudo, normalizar } from '../busca';
import { CATALOGO, contagem, devocaoPorId, versaoEmUso, VISIVEIS } from '../catalogo';
import { ORDEM_INTENCOES } from '../tipos';

const ids = (texto: string) => filtrar(VISIVEIS, { texto }).map((d) => d.id);

describe('busca sem acento e sem maiúsculas', () => {
  it('normaliza acentos, cedilha e caixa', () => {
    expect(normalizar('Terço')).toBe('terco');
    expect(normalizar('Terço')).toBe('terco'); // "ç" escrito como c + cedilha combinante
    expect(normalizar('SÃO JOSÉ')).toBe('sao jose');
  });

  it('"Terço", "terco" e "TERÇO" encontram os mesmos terços', () => {
    const a = ids('Terço');
    expect(a).toContain('santo-terco');
    expect(a).toContain('terco-divina-misericordia');
    expect(ids('terco')).toEqual(a);
    expect(ids('TERÇO')).toEqual(a);
    expect(ids('Terço')).toEqual(a);
  });

  it('"Sao Jose" encontra a oração a São José', () => {
    // Os dois itens de São José vêm antes das novenas de São Josemaria.
    expect(ids('Sao Jose').slice(0, 2).sort()).toEqual(['novena-sao-jose', 'oracao-sao-jose']);
  });

  it('"misericordia" encontra os dois terços, sem confundir os títulos', () => {
    const r = ids('misericordia');
    expect(r).toEqual(expect.arrayContaining(['terco-divina-misericordia', 'terco-mae-divina-misericordia']));
    expect(devocaoPorId('terco-mae-divina-misericordia')?.titulo).toBe('Terço Mãe da Divina Misericórdia');
  });

  it('apelidos: "Regina Caeli", "rosario" e "Memorare"', () => {
    expect(ids('regina caeli')).toEqual(['regina-caeli']);
    expect(ids('rosario')).toContain('santo-terco');
    expect(ids('memorare')).toEqual(['lembrai-vos']);
  });

  it('itens só de inventário não aparecem na busca', () => {
    expect(ids('Coroa Angelica')).toEqual([]);
    expect(ids('Santo Expedito')).toEqual([]);
  });

  it('filtros por categoria, intenção e favoritos', () => {
    expect(filtrar(VISIVEIS, { categoria: 'novena' }).every((d) => d.categoria === 'novena')).toBe(true);
    expect(filtrar(VISIVEIS, { intencao: 'falecidos' }).map((d) => d.id)).toEqual(
      expect.arrayContaining(['terco-pelas-almas', 'descanso-eterno']),
    );
    expect(filtrar(VISIVEIS, { favoritos: new Set(['angelus']) }).map((d) => d.id)).toEqual(['angelus']);
    expect(filtrar(VISIVEIS, { favoritos: new Set() })).toEqual([]);
  });

  it('só mostra filtros de intenção que têm conteúdo (hoje, todas as sete)', () => {
    const com = intencoesComConteudo(VISIVEIS);
    expect(ORDEM_INTENCOES.filter((i) => com.has(i))).toEqual([...ORDEM_INTENCOES]);
    expect(intencoesComConteudo([]).size).toBe(0);
  });
});

describe('catálogo editorial', () => {
  it('ids de devoção e de versão são únicos', () => {
    const devs = CATALOGO.map((d) => d.id);
    expect(new Set(devs).size).toBe(devs.length);
    const vers = CATALOGO.flatMap((d) => d.versoes.map((v) => v.id));
    expect(new Set(vers).size).toBe(vers.length);
  });

  it('inventário pedido: 9 terços e coroas e 19 novenas', () => {
    expect(CATALOGO.filter((d) => d.categoria === 'terco')).toHaveLength(9);
    expect(CATALOGO.filter((d) => d.categoria === 'novena')).toHaveLength(19);
  });

  it('"Rezar" só para itens completos; "Ler na fonte" só com link https; inventário sempre explica o motivo', () => {
    for (const d of CATALOGO) {
      for (const v of d.versoes) {
        if (v.disponibilidade === 'rezavel') {
          expect(Boolean(v.texto) || Boolean(v.roteiro)).toBe(true);
          expect(v.direitos).toBe('formula-tradicional');
        }
        if (v.disponibilidade === 'fonte-externa') {
          expect(v.urlLeitura).toMatch(/^https:\/\//);
          expect(v.texto).toBeUndefined(); // texto de instituição não é copiado
          expect(v.fontes.some((f) => f.papel === 'roteiro' && f.url === v.urlLeitura)).toBe(true);
        }
        if (v.disponibilidade === 'inventario') expect(v.observacao).toBeTruthy();
        expect(v.idioma).toBe('pt-BR');
        expect(v.estadoEditorial).not.toBe('revisado'); // ninguém revisou ainda
      }
    }
  });

  it('nenhum cartão vazio: tudo que aparece tem versão utilizável', () => {
    expect(VISIVEIS.every((d) => versaoEmUso(d) !== undefined)).toBe(true);
    expect(VISIVEIS.some((d) => d.versoes.every((v) => v.disponibilidade === 'inventario'))).toBe(false);
  });

  it('novena só tem títulos dos dias quando a fonte dá os nove, na ordem', () => {
    for (const d of CATALOGO) {
      for (const v of d.versoes) {
        const t = v.novena?.titulosDosDias;
        if (t) expect(t).toHaveLength(v.novena!.totalDias);
      }
    }
  });

  it('nenhuma novena tem texto no app: sem permissão documentada de redistribuição (pesquisa de 02/12/2026)', () => {
    const novenas = CATALOGO.filter((d) => d.categoria === 'novena').flatMap((d) => d.versoes);
    expect(novenas.some((v) => v.disponibilidade === 'rezavel' || v.texto)).toBe(false);
    const saoJose = versaoEmUso(devocaoPorId('novena-sao-jose')!);
    expect(saoJose?.disponibilidade).toBe('fonte-externa');
    expect(saoJose?.direitos).toBe('reservados-instituicao');
    expect(ids('novena sao jose')[0]).toBe('novena-sao-jose');
  });

  it('Alma de Cristo e orações das refeições: mesmos ids de devoção (favoritos), redação do Opus Dei em "Ler na fonte", revisão pendente', () => {
    const esperado: Record<string, string> = {
      'alma-de-cristo': 'https://opusdei.org/pt-br/prayers/section/?section1=197&section2=37',
      'bencao-mesa': 'https://opusdei.org/pt-br/prayers/section/?section1=198',
      'gracas-mesa': 'https://opusdei.org/pt-br/prayers/section/?section1=198',
    };
    for (const [id, url] of Object.entries(esperado)) {
      const d = devocaoPorId(id);
      expect(d).toBeDefined(); // favoritos salvos com este id continuam valendo
      expect(VISIVEIS).toContain(d);
      const v = versaoEmUso(d!)!;
      expect(v.disponibilidade).toBe('fonte-externa');
      expect(v.urlLeitura).toBe(url);
      expect(v.texto).toBeUndefined();
      expect(v.estadoEditorial).toBe('revisao-pendente');
      expect(v.fontes.some((f) => f.instituicao.startsWith('Opus Dei') && f.papel === 'roteiro')).toBe(true);
    }
    expect(filtrar(VISIVEIS, { favoritos: new Set(['alma-de-cristo', 'bencao-mesa', 'gracas-mesa']) })).toHaveLength(3);
  });

  it('nenhum texto declara aprovação eclesiástica, imprimatur ou parceria', () => {
    const tudo = JSON.stringify(CATALOGO);
    expect(tudo).not.toMatch(/imprimatur|nihil obstat|aprovad[oa] pela|parceri/i);
  });

  it('contagem para o relatório', () => {
    expect(contagem()).toEqual({
      terco: { rezavel: 3, 'fonte-externa': 3, inventario: 3 },
      novena: { rezavel: 0, 'fonte-externa': 7, inventario: 12 },
      oracao: { rezavel: 25, 'fonte-externa': 12, inventario: 5 },
    });
  });
});
