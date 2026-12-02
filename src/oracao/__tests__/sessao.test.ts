import { itensContinuar } from '../apresentacao';
import { dataCivil } from '../datas';
import { grupoDoDia, ORDEM_ROSARIO } from '../misterios';
import { iniciarNovena } from '../novena';
import { roteiroCoroaFranciscana, roteiroDivinaMisericordia, roteiroSantoTerco } from '../roteiros';
import { avancar, criarSessao, etapasDaSessao, lerSessaoSalva, posicao, resumoDaPosicao, voltar, type Sessao } from '../sessao';
import type { Etapa } from '../tipos';

const TERCA_NOITE = new Date(2026, 11, 1, 21, 30); // terça 01/12/2026 21h30
const QUARTA = new Date(2026, 11, 2, 8, 0);

function tercoDeHoje(agora: Date): Sessao {
  return criarSessao({
    devocaoId: 'santo-terco',
    versaoId: 'santo-terco.cancaonova',
    roteiro: 'santo-terco',
    modalidade: 'hoje',
    grupos: [grupoDoDia(agora)],
    agora,
  });
}

/** Avança até a etapa com este id. */
function irAte(s: Sessao, etapaId: string, agora = TERCA_NOITE): Sessao {
  const etapas = etapasDaSessao(s);
  let atual = s;
  for (let n = 0; n < etapas.length && atual.etapaId !== etapaId; n++) atual = avancar(atual, etapas, agora);
  expect(atual.etapaId).toBe(etapaId);
  return atual;
}

function semRepetidos(etapas: Etapa[]) {
  expect(new Set(etapas.map((e) => e.id)).size).toBe(etapas.length);
}

describe('Santo Terço — terço de hoje (5 dezenas)', () => {
  const etapas = roteiroSantoTerco(['dolorosos']);

  it('estrutura: abertura (7), 5 dezenas de 14 (anúncio, Pai-Nosso, 10 Ave, Glória, Fátima opcional), encerramento (2)', () => {
    expect(etapas).toHaveLength(7 + 5 * 14 + 2);
    semRepetidos(etapas);
    expect(etapas.filter((e) => e.secao === 'abertura').map((e) => e.titulo)).toEqual([
      'Sinal da cruz',
      'Creio',
      'Pai-Nosso',
      'Ave-Maria · pela fé',
      'Ave-Maria · pela esperança',
      'Ave-Maria · pela caridade',
      'Glória',
    ]);
    expect(etapas.filter((e) => e.id.includes('.ave.') && e.secao === 'dezena')).toHaveLength(50);
    expect(etapas.filter((e) => e.opcional).every((e) => e.id.endsWith('.fatima'))).toBe(true);
    expect(etapas.filter((e) => e.opcional)).toHaveLength(5);
    expect(etapas.at(-2)?.titulo).toBe('Salve-Rainha');
  });

  it('décima Ave-Maria → Glória → jaculatória opcional → anúncio da dezena seguinte', () => {
    let s = irAte(tercoDeHoje(TERCA_NOITE), 'dolorosos.d1.ave.10');
    const e = etapasDaSessao(s);
    expect(e[posicao(s, e)]?.dezena?.conta).toBe(10);
    s = avancar(s, e, TERCA_NOITE);
    expect(s.etapaId).toBe('dolorosos.d1.gloria');
    s = avancar(s, e, TERCA_NOITE);
    expect(s.etapaId).toBe('dolorosos.d1.fatima');
    s = avancar(s, e, TERCA_NOITE);
    expect(s.etapaId).toBe('dolorosos.d2.anuncio');
    expect(e[posicao(s, e)]?.texto).toBe('Flagelação');
  });

  it('voltar e avançar mudam uma conta e não saem dos limites', () => {
    const s0 = tercoDeHoje(TERCA_NOITE);
    const e = etapasDaSessao(s0);
    expect(voltar(s0, e, TERCA_NOITE).etapaId).toBe('abertura.sinal');
    const s = irAte(s0, 'dolorosos.d3.ave.6');
    expect(voltar(s, e, TERCA_NOITE).etapaId).toBe('dolorosos.d3.ave.5');
  });

  it('frase de "Continuar rezando": Mistérios dolorosos · 3ª dezena · próxima conta 6', () => {
    const s = irAte(tercoDeHoje(TERCA_NOITE), 'dolorosos.d3.ave.6');
    expect(resumoDaPosicao(s, etapasDaSessao(s), 'Santo Terço')).toBe('Mistérios dolorosos · 3ª dezena · próxima conta 6');
  });

  it('a última etapa conclui a sessão', () => {
    const s = irAte(tercoDeHoje(TERCA_NOITE), 'encerramento.sinal');
    const fim = avancar(s, etapasDaSessao(s), TERCA_NOITE);
    expect(fim.concluida).toBe(true);
  });
});

describe('virada do dia e retomada', () => {
  it('começou terça à noite e voltou na quarta: hoje oferece gloriosos, a sessão continua nos dolorosos na conta exata', () => {
    const s = irAte(tercoDeHoje(TERCA_NOITE), 'dolorosos.d3.ave.6');
    const salvo = JSON.stringify(s);

    // Quarta: o app reabre e lê do aparelho.
    const reaberta = lerSessaoSalva(salvo)!;
    expect(grupoDoDia(QUARTA)).toBe('gloriosos');
    expect(reaberta.grupos).toEqual(['dolorosos']);
    expect(reaberta.etapaId).toBe('dolorosos.d3.ave.6');
    expect(reaberta.dataInicio).toBe('2026-12-01');
    expect(dataCivil(QUARTA)).not.toBe(reaberta.dataInicio);

    // Continuar não troca os mistérios no meio da sessão.
    const e = etapasDaSessao(reaberta);
    expect(avancar(reaberta, e, QUARTA).etapaId).toBe('dolorosos.d3.ave.7');
  });

  it('"Continuar rezando" mostra um terço e uma novena ao mesmo tempo', () => {
    const s = irAte(tercoDeHoje(TERCA_NOITE), 'dolorosos.d3.ave.6');
    const novena = {
      ...iniciarNovena('novena-trabalho', 'novena-trabalho.opusdei', TERCA_NOITE),
      concluidos: [1, 2, 3].map((dia) => ({ dia, em: '2026-11-2' + dia })),
    };
    const itens = itensContinuar({ 'santo-terco': s }, { 'novena-trabalho': novena });
    expect(itens.map((i) => i.detalhe).sort()).toEqual([
      'Mistérios dolorosos · 3ª dezena · próxima conta 6',
      'Novena do Trabalho · dia 4 de 9',
    ]);
  });

  it('sessão concluída sai de "Continuar rezando"', () => {
    const s = { ...tercoDeHoje(TERCA_NOITE), concluida: true };
    expect(itensContinuar({ 'santo-terco': s }, {})).toEqual([]);
  });

  it('etapa salva que não existe mais: volta ao índice salvo, dentro dos limites', () => {
    const s = { ...tercoDeHoje(TERCA_NOITE), etapaId: 'id-antigo', indice: 9999 };
    const e = etapasDaSessao(s);
    expect(posicao(s, e)).toBe(e.length - 1);
  });

  it('dado salvo corrompido ou de formato desconhecido é ignorado sem quebrar', () => {
    expect(lerSessaoSalva('{')).toBeNull();
    expect(lerSessaoSalva(JSON.stringify({ formato: 2 }))).toBeNull();
    expect(lerSessaoSalva(JSON.stringify({ ...tercoDeHoje(QUARTA), grupos: ['inventado'] }))).toBeNull();
    expect(lerSessaoSalva(null)).toBeNull();
  });
});

describe('rosário completo (20 dezenas)', () => {
  const rosario = () =>
    criarSessao({
      devocaoId: 'santo-terco',
      versaoId: 'santo-terco.cancaonova',
      roteiro: 'santo-terco',
      modalidade: 'rosario',
      grupos: [...ORDEM_ROSARIO],
      agora: QUARTA,
    });

  it('gozosos, luminosos, dolorosos e gloriosos, nessa ordem, com uma única abertura e um encerramento', () => {
    const e = etapasDaSessao(rosario());
    semRepetidos(e);
    const anuncios = e.filter((x) => x.tipo === 'anuncio');
    expect(anuncios).toHaveLength(20);
    expect(anuncios.map((a) => a.dezena?.nomeDoGrupo)).toEqual([
      ...Array(5).fill('Mistérios gozosos'),
      ...Array(5).fill('Mistérios luminosos'),
      ...Array(5).fill('Mistérios dolorosos'),
      ...Array(5).fill('Mistérios gloriosos'),
    ]);
    expect(anuncios.map((a) => a.dezena?.numero)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    expect(e.filter((x) => x.secao === 'abertura')).toHaveLength(7);
    expect(e.filter((x) => x.secao === 'encerramento')).toHaveLength(2);
  });

  it('troca de grupo: depois da 5ª dezena gozosa vem o 1º mistério luminoso (6ª dezena)', () => {
    let s = irAte(rosario(), 'gozosos.d5.fatima', QUARTA);
    const e = etapasDaSessao(s);
    s = avancar(s, e, QUARTA);
    expect(s.etapaId).toBe('luminosos.d1.anuncio');
    expect(e[posicao(s, e)]?.dezena?.numero).toBe(6);
    expect(resumoDaPosicao(s, e, 'Santo Terço')).toBe('Rosário completo · Mistérios luminosos · 6ª dezena · anúncio');
  });

  it('encerramento depois da 20ª dezena', () => {
    let s = irAte(rosario(), 'gloriosos.d5.fatima', QUARTA);
    const e = etapasDaSessao(s);
    s = avancar(s, e, QUARTA);
    expect(s.etapaId).toBe('encerramento.salve-rainha');
    s = avancar(avancar(s, e, QUARTA), e, QUARTA);
    expect(s.concluida).toBe(true);
  });
});

describe('coroas com estrutura diferente do terço mariano', () => {
  it('Coroa Franciscana: 7 dezenas, 72 Ave-Marias, sem jaculatória de Fátima, termina com Lembrai-vos', () => {
    const e = roteiroCoroaFranciscana();
    semRepetidos(e);
    expect(e.filter((x) => x.tipo === 'anuncio')).toHaveLength(7);
    expect(e.filter((x) => x.titulo.startsWith('Ave-Maria'))).toHaveLength(72);
    expect(e.some((x) => x.id.endsWith('.fatima'))).toBe(false);
    expect(e.at(-1)?.id).toBe('encerramento.lembrai-vos');
    const s = criarSessao({ devocaoId: 'coroa-franciscana', versaoId: 'coroa-franciscana.cffb-2020', roteiro: 'coroa-franciscana', modalidade: 'unica', agora: QUARTA });
    const na7 = irAte(s, 'a7.ave.3', QUARTA);
    expect(resumoDaPosicao(na7, e, 'Coroa Franciscana')).toBe('Coroa Franciscana · 7ª alegria · próxima conta 3');
  });

  it('Divina Misericórdia: conta grande + 10 pequenas por dezena e "Deus Santo" três vezes', () => {
    const e = roteiroDivinaMisericordia();
    semRepetidos(e);
    expect(e.filter((x) => x.id.endsWith('.eterno-pai'))).toHaveLength(5);
    expect(e.filter((x) => x.id.includes('.paixao.'))).toHaveLength(50);
    expect(e.filter((x) => x.id.startsWith('encerramento.deus-santo'))).toHaveLength(3);
    expect(e.some((x) => x.texto.includes('Ave, Maria') && x.secao === 'dezena')).toBe(false);
  });
});
