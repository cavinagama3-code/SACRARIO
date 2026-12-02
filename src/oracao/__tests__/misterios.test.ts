import { dataCivil, msAteProximaMeiaNoite } from '../datas';
import { GRUPOS, grupoDoDia } from '../misterios';

/** Data local (fuso de Brasília nos testes): ano, mês 1-12, dia, hora, minuto. */
const local = (a: number, m: number, d: number, h = 12, min = 0) => new Date(a, m - 1, d, h, min);

describe('mistérios do dia (data civil local)', () => {
  it('os testes rodam no fuso de Brasília', () => {
    expect(process.env.TZ).toBe('America/Sao_Paulo');
  });

  it('02/12/2026 (quarta-feira) → Gloriosos', () => {
    expect(local(2026, 12, 2).getDay()).toBe(3);
    expect(grupoDoDia(local(2026, 12, 2))).toBe('gloriosos');
    expect(GRUPOS[grupoDoDia(local(2026, 12, 2))].nome).toBe('Mistérios gloriosos');
  });

  it.each([
    ['domingo', local(2026, 11, 29), 'gloriosos'],
    ['segunda', local(2026, 11, 30), 'gozosos'],
    ['terça', local(2026, 12, 1), 'dolorosos'],
    ['quarta', local(2026, 12, 2), 'gloriosos'],
    ['quinta', local(2026, 12, 3), 'luminosos'],
    ['sexta', local(2026, 12, 4), 'dolorosos'],
    ['sábado', local(2026, 12, 5), 'gozosos'],
  ] as const)('%s → %s', (_dia, data, grupo) => {
    expect(grupoDoDia(data)).toBe(grupo);
  });

  it('cada grupo tem os cinco mistérios na ordem da Santa Sé', () => {
    expect(GRUPOS.gozosos.misterios).toEqual([
      'Anunciação',
      'Visitação de Maria a Isabel',
      'Nascimento de Jesus',
      'Apresentação de Jesus no Templo',
      'Encontro de Jesus no Templo',
    ]);
    expect(GRUPOS.dolorosos.misterios).toEqual([
      'Agonia de Jesus no Horto',
      'Flagelação',
      'Coroação de espinhos',
      'Jesus carrega a cruz',
      'Crucificação e morte de Jesus',
    ]);
    expect(GRUPOS.gloriosos.misterios).toEqual([
      'Ressurreição de Jesus',
      'Ascensão de Jesus',
      'Descida do Espírito Santo',
      'Assunção de Maria',
      'Coroação de Maria',
    ]);
    expect(GRUPOS.luminosos.misterios).toEqual([
      'Batismo de Jesus no Jordão',
      'Bodas de Caná',
      'Anúncio do Reino de Deus e convite à conversão',
      'Transfiguração',
      'Instituição da Eucaristia',
    ]);
  });

  it('perto da meia-noite no Brasil vale o dia local, mesmo com UTC já no dia seguinte', () => {
    // 03/12/2026 02:30 UTC = 02/12/2026 23:30 em Brasília (quarta).
    const quaseMeiaNoite = new Date('2026-12-03T02:30:00Z');
    expect(dataCivil(quaseMeiaNoite)).toBe('2026-12-02');
    expect(grupoDoDia(quaseMeiaNoite)).toBe('gloriosos'); // em UTC seria quinta (luminosos)
    // Terça 23:59 local continua terça.
    expect(grupoDoDia(local(2026, 12, 1, 23, 59))).toBe('dolorosos');
    expect(grupoDoDia(local(2026, 12, 2, 0, 0))).toBe('gloriosos');
  });

  it('tempo até a próxima meia-noite local', () => {
    expect(msAteProximaMeiaNoite(local(2026, 12, 1, 23, 59))).toBe(60_000);
    expect(msAteProximaMeiaNoite(local(2026, 12, 2, 0, 0))).toBe(24 * 3600_000);
  });
});
