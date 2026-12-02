/**
 * Roteiros dos terços e coroas rezáveis no app.
 * Cada função devolve a lista de etapas, na ordem em que se reza.
 * Os ids das etapas são estáveis: a sessão salva guarda o id da etapa atual.
 */
import { GRUPOS, ordinal, ordinalF, type GrupoId } from './misterios';
import {
  AVE_MARIA,
  CREDO_APOSTOLOS,
  DM_DEUS_SANTO,
  DM_DOLOROSA_PAIXAO,
  DM_ETERNO_PAI,
  EM_NOME_DO_PAI,
  GLORIA,
  JACULATORIA_FATIMA,
  LEMBRAI_VOS,
  PAI_NOSSO,
  SALVE_RAINHA,
  SINAL_DA_CRUZ,
} from './textos';
import type { Etapa, RoteiroId } from './tipos';

/**
 * Santo Terço, na sequência ensinada pela Canção Nova
 * (https://formacao.cancaonova.com/espiritualidade/oracao/voce-sabe-como-rezar-o-santo-terco/):
 * sinal da cruz, Creio, Pai-Nosso, três Ave-Marias, Glória; em cada dezena: anúncio do mistério,
 * Pai-Nosso, dez Ave-Marias, Glória; encerramento com Salve-Rainha.
 * A jaculatória de Fátima não está nessa página: entra marcada como opcional (costume difundido,
 * texto do Santuário de Fátima).
 *
 * grupos: um grupo = terço (5 dezenas); os quatro na ordem do rosário = rosário completo (20 dezenas).
 */
export function roteiroSantoTerco(grupos: readonly GrupoId[]): Etapa[] {
  const etapas: Etapa[] = [
    oracao('abertura.sinal', 'Sinal da cruz', SINAL_DA_CRUZ, 'abertura'),
    oracao('abertura.credo', 'Creio', CREDO_APOSTOLOS, 'abertura'),
    oracao('abertura.pai-nosso', 'Pai-Nosso', PAI_NOSSO, 'abertura'),
    oracao('abertura.ave.1', 'Ave-Maria · pela fé', AVE_MARIA, 'abertura'),
    oracao('abertura.ave.2', 'Ave-Maria · pela esperança', AVE_MARIA, 'abertura'),
    oracao('abertura.ave.3', 'Ave-Maria · pela caridade', AVE_MARIA, 'abertura'),
    oracao('abertura.gloria', 'Glória', GLORIA, 'abertura'),
  ];
  const total = grupos.length * 5;
  grupos.forEach((g, gi) => {
    const grupo = GRUPOS[g];
    grupo.misterios.forEach((misterio, mi) => {
      const numero = gi * 5 + mi + 1;
      const base = `${g}.d${mi + 1}`;
      const dezena = { numero, total, nomeDoGrupo: grupo.nome, totalContas: 10 };
      etapas.push({
        id: `${base}.anuncio`,
        tipo: 'anuncio',
        titulo: `${ordinal(mi + 1)} mistério ${grupo.singular}`,
        texto: misterio,
        secao: 'dezena',
        dezena,
      });
      etapas.push({ ...oracao(`${base}.pai-nosso`, 'Pai-Nosso', PAI_NOSSO, 'dezena'), dezena });
      for (let conta = 1; conta <= 10; conta++) {
        etapas.push({
          ...oracao(`${base}.ave.${conta}`, `Ave-Maria · ${conta} de 10`, AVE_MARIA, 'dezena'),
          dezena: { ...dezena, conta },
        });
      }
      etapas.push({ ...oracao(`${base}.gloria`, 'Glória', GLORIA, 'dezena'), dezena });
      etapas.push({
        ...oracao(`${base}.fatima`, 'Jaculatória de Fátima (opcional)', JACULATORIA_FATIMA, 'dezena'),
        opcional: true,
        dezena,
      });
    });
  });
  etapas.push(oracao('encerramento.salve-rainha', 'Salve-Rainha', SALVE_RAINHA, 'encerramento'));
  etapas.push(oracao('encerramento.sinal', 'Sinal da cruz', EM_NOME_DO_PAI, 'encerramento'));
  return etapas;
}

/**
 * Terço da Divina Misericórdia, na sequência do Santuário Canção Nova
 * (https://santuario.cancaonova.com/terco-da-misericordia/):
 * sinal da cruz; Pai-Nosso, Ave-Maria e Creio; nas contas grandes "Eterno Pai...";
 * nas dez contas pequenas "Pela sua dolorosa Paixão..."; no fim "Deus Santo..." três vezes
 * (a página não diz o número; três vezes é a indicação do Diário de Santa Faustina, n. 476).
 */
export function roteiroDivinaMisericordia(): Etapa[] {
  const etapas: Etapa[] = [
    oracao('abertura.sinal', 'Sinal da cruz', EM_NOME_DO_PAI, 'abertura'),
    oracao('abertura.pai-nosso', 'Pai-Nosso', PAI_NOSSO, 'abertura'),
    oracao('abertura.ave', 'Ave-Maria', AVE_MARIA, 'abertura'),
    oracao('abertura.credo', 'Creio', CREDO_APOSTOLOS, 'abertura'),
  ];
  for (let d = 1; d <= 5; d++) {
    const dezena = { numero: d, total: 5, nomeDoGrupo: 'Divina Misericórdia', totalContas: 10 };
    etapas.push({ ...oracao(`d${d}.eterno-pai`, 'Conta grande', DM_ETERNO_PAI, 'dezena'), dezena });
    for (let conta = 1; conta <= 10; conta++) {
      etapas.push({
        ...oracao(`d${d}.paixao.${conta}`, `Conta pequena · ${conta} de 10`, DM_DOLOROSA_PAIXAO, 'dezena'),
        dezena: { ...dezena, conta },
      });
    }
  }
  for (let v = 1; v <= 3; v++) {
    etapas.push(oracao(`encerramento.deus-santo.${v}`, `Deus Santo · ${v} de 3`, DM_DEUS_SANTO, 'encerramento'));
  }
  etapas.push(oracao('encerramento.sinal', 'Sinal da cruz', EM_NOME_DO_PAI, 'encerramento'));
  return etapas;
}

/** As sete alegrias, como nomeadas no folheto da CFFB. */
export const SETE_ALEGRIAS = [
  'A Anunciação pelo anjo Gabriel',
  'A visita a sua prima Isabel',
  'O nascimento de Jesus em Belém',
  'A adoração dos Reis Magos',
  'Maria e José encontram Jesus no Templo',
  'Maria vê Jesus ressuscitado',
  'A Assunção de Maria e sua coroação',
] as const;

/**
 * Coroa Franciscana das Sete Alegrias, segundo o folheto da Conferência da Família Franciscana
 * do Brasil (https://cffb.org.br/wp-content/uploads/2020/11/Coroa-Franciscana.pdf):
 * Creio, Pai-Nosso e duas Ave-Marias; sete dezenas (Pai-Nosso, dez Ave-Marias, Glória), sem a
 * jaculatória "Ó meu Jesus"; oração final Lembrai-vos. São 72 Ave-Marias (uma por ano da vida de
 * Nossa Senhora, segundo a tradição citada no folheto).
 * O cântico, o oferecimento e as meditações de cada alegria são textos do folheto: ficam na fonte.
 */
export function roteiroCoroaFranciscana(): Etapa[] {
  const etapas: Etapa[] = [
    {
      id: 'abertura.oferecimento',
      tipo: 'instrucao',
      titulo: 'Oferecimento',
      texto:
        'O folheto da Família Franciscana começa com um cântico e um oferecimento a Nossa Senhora. ' +
        'Esses textos estão na fonte; você pode oferecer a coroa com suas próprias palavras.',
      secao: 'abertura',
    },
    oracao('abertura.credo', 'Creio', CREDO_APOSTOLOS, 'abertura'),
    oracao('abertura.pai-nosso', 'Pai-Nosso', PAI_NOSSO, 'abertura'),
    oracao('abertura.ave.1', 'Ave-Maria · 1 de 2', AVE_MARIA, 'abertura'),
    oracao('abertura.ave.2', 'Ave-Maria · 2 de 2', AVE_MARIA, 'abertura'),
  ];
  SETE_ALEGRIAS.forEach((alegria, i) => {
    const n = i + 1;
    const dezena = { numero: n, total: 7, nomeDoGrupo: 'Sete alegrias de Nossa Senhora', totalContas: 10 };
    etapas.push({
      id: `a${n}.anuncio`,
      tipo: 'anuncio',
      titulo: `${ordinalF(n)} alegria de Maria`,
      texto: alegria,
      secao: 'dezena',
      dezena,
    });
    etapas.push({ ...oracao(`a${n}.pai-nosso`, 'Pai-Nosso', PAI_NOSSO, 'dezena'), dezena });
    for (let conta = 1; conta <= 10; conta++) {
      etapas.push({
        ...oracao(`a${n}.ave.${conta}`, `Ave-Maria · ${conta} de 10`, AVE_MARIA, 'dezena'),
        dezena: { ...dezena, conta },
      });
    }
    etapas.push({ ...oracao(`a${n}.gloria`, 'Glória', GLORIA, 'dezena'), dezena });
  });
  etapas.push(oracao('encerramento.lembrai-vos', 'Oração final · Lembrai-vos', LEMBRAI_VOS, 'encerramento'));
  return etapas;
}

/** Monta as etapas de um roteiro. Os grupos só valem para o Santo Terço. */
export function montarRoteiro(roteiro: RoteiroId, grupos: readonly GrupoId[]): Etapa[] {
  switch (roteiro) {
    case 'santo-terco':
      return roteiroSantoTerco(grupos);
    case 'divina-misericordia':
      return roteiroDivinaMisericordia();
    case 'coroa-franciscana':
      return roteiroCoroaFranciscana();
  }
}

function oracao(id: string, titulo: string, texto: string, secao: Etapa['secao']): Etapa {
  return { id, tipo: 'oracao', titulo, texto, secao };
}
