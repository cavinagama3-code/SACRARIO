/**
 * Catálogo editorial inicial da aba Rezar (empacotado no app, funciona offline).
 *
 * Regras (ver ESCOPO_V1.md, "Catálogo de oração"):
 * - "rezavel": texto completo no app. Só fórmulas tradicionais de uso comum, redação corrente
 *   no Brasil, conferidas com a fonte indicada. Todas em "revisão pendente".
 * - "fonte-externa": a instituição publica o texto integral no próprio site; o app mostra
 *   "Ler na fonte" (precisa de internet). Não copiamos esses textos.
 * - "inventario": loja, notícia, página fora do ar ou só em outro idioma. Fica registrado aqui
 *   e no CATALOGO.md, mas não aparece no app (nada de cartões vazios).
 * Ids de devoção e de versão são estáveis: nunca renomeie um id publicado.
 */
import { AVE_MARIA, CREDO_APOSTOLOS, GLORIA, JACULATORIA_FATIMA, LEMBRAI_VOS, PAI_NOSSO, SALVE_RAINHA, SINAL_DA_CRUZ } from './textos';
import type { Devocao, Fonte, InfoNovena, Versao } from './tipos';

// ---------- Fontes ----------
function f(instituicao: string, url: string, papel: Fonte['papel'], idioma: Fonte['idioma'], observacao?: string): Fonte {
  return observacao ? { instituicao, url, papel, idioma, observacao } : { instituicao, url, papel, idioma };
}
const SANTA_SE = 'Santa Sé';
const CN = 'Canção Nova';
const A12 = 'Santuário Nacional de Aparecida (A12)';
const OPUS = 'Opus Dei (Livro de Orações)';
const OPUS_ART = 'Opus Dei';
const FATIMA = 'Santuário de Fátima';
const ED_SANTUARIO = 'Editora Santuário (loja)';

const URL_OPUS = (secao: number) => `https://opusdei.org/pt-br/prayers/section/?section1=${secao}`;
const URL_COMPENDIO = 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_po.html';
const URL_FATIMA = 'https://www.santuario-fatima.pt/pt/pages/oracoes-de-fatima';

const COMPENDIO = f(SANTA_SE, URL_COMPENDIO, 'existencia', 'pt-PT', 'Compêndio do Catecismo, apêndice "Orações comuns"');
const opus = (secao: number, obs?: string) => f(OPUS, URL_OPUS(secao), 'roteiro', 'pt-BR', obs);
const FONTE_FATIMA = f(FATIMA, URL_FATIMA, 'existencia', 'pt-PT', 'Orações de Fátima: nome e contexto');

// ---------- Fábricas de versões ----------
function tradicional(id: string, texto: string, fontes: Fonte[], observacao?: string): Versao {
  const v: Versao = {
    id,
    idioma: 'pt-BR',
    disponibilidade: 'rezavel',
    direitos: 'formula-tradicional',
    estadoEditorial: 'revisao-pendente',
    fontes,
    texto,
  };
  return observacao ? { ...v, observacao } : v;
}

function roteiroNoApp(id: string, roteiro: NonNullable<Versao['roteiro']>, fontes: Fonte[], observacao: string, urlLeitura?: string): Versao {
  const v: Versao = {
    id,
    idioma: 'pt-BR',
    disponibilidade: 'rezavel',
    direitos: 'formula-tradicional',
    estadoEditorial: 'revisao-pendente',
    fontes,
    roteiro,
    observacao,
  };
  return urlLeitura ? { ...v, urlLeitura } : v;
}

function externa(id: string, urlLeitura: string, fontes: Fonte[], observacao?: string, novena?: InfoNovena, edicao?: string): Versao {
  return {
    id,
    idioma: 'pt-BR',
    disponibilidade: 'fonte-externa',
    direitos: 'reservados-instituicao',
    estadoEditorial: 'aguardando-texto',
    fontes,
    urlLeitura,
    ...(observacao ? { observacao } : {}),
    ...(novena ? { novena } : {}),
    ...(edicao ? { edicao } : {}),
  };
}

/**
 * Redação já escolhida e com fonte pt-BR identificada, mas sem permissão para copiar no app:
 * fica em "Ler na fonte" e continua em revisão pastoral pendente.
 */
function escolhidaNaFonte(id: string, urlLeitura: string, fontes: Fonte[], observacao: string): Versao {
  return { ...externa(id, urlLeitura, fontes, observacao), estadoEditorial: 'revisao-pendente' };
}

function inventario(id: string, fontes: Fonte[], observacao: string, edicao?: string): Versao {
  return {
    id,
    idioma: 'pt-BR',
    disponibilidade: 'inventario',
    direitos: 'nao-verificado',
    estadoEditorial: 'aguardando-texto',
    fontes,
    observacao,
    ...(edicao ? { edicao } : {}),
  };
}

const NOVE_DIAS = (formato: string, titulosDosDias?: string[]): InfoNovena =>
  titulosDosDias ? { totalDias: 9, formato, titulosDosDias } : { totalDias: 9, formato };

// ---------- Textos das orações rezáveis (fórmulas tradicionais) ----------
const T = {
  atoFe:
    'Meu Deus, eu creio firmemente em tudo o que revelastes e a santa Igreja nos ensina, ' +
    'porque sois a própria verdade, que não pode enganar-se nem enganar-nos. Amém.',
  atoEsperanca:
    'Meu Deus, espero com firme confiança que, pelos méritos de Jesus Cristo, me dareis a salvação eterna ' +
    'e as graças necessárias para alcançá-la, porque sois sumamente bom e poderoso e o prometestes. Amém.',
  atoCaridade:
    'Meu Deus, eu vos amo de todo o coração e sobre todas as coisas, porque sois infinitamente bom e amável; ' +
    'e, por amor de vós, amo o meu próximo como a mim mesmo. Amém.',
  atoContricao:
    'Meu Deus, eu me arrependo de todo o coração de vos ter ofendido, porque sois tão bom e amável. ' +
    'Prometo, com a vossa graça, esforçar-me para ser bom. Meu Jesus, misericórdia!',
  angelus:
    'O anjo do Senhor anunciou a Maria.\n— E ela concebeu do Espírito Santo.\nAve, Maria...\n\n' +
    'Eis aqui a serva do Senhor.\n— Faça-se em mim segundo a vossa palavra.\nAve, Maria...\n\n' +
    'E o Verbo se fez carne.\n— E habitou entre nós.\nAve, Maria...\n\n' +
    'Rogai por nós, santa Mãe de Deus.\n— Para que sejamos dignos das promessas de Cristo.\n\n' +
    'Oremos: Infundi, Senhor, como vos pedimos, a vossa graça em nossas almas, para que nós, que pela ' +
    'anunciação do anjo conhecemos a encarnação de Cristo, vosso Filho, por sua paixão e morte na cruz ' +
    'sejamos conduzidos à glória da ressurreição. Pelo mesmo Cristo, nosso Senhor. Amém.',
  reginaCaeli:
    'Rainha do céu, alegrai-vos, aleluia!\n— Porque quem merecestes trazer em vosso seio, aleluia!\n' +
    'Ressuscitou como disse, aleluia!\n— Rogai a Deus por nós, aleluia!\n' +
    'Exultai e alegrai-vos, ó Virgem Maria, aleluia!\n— Porque o Senhor ressuscitou verdadeiramente, aleluia!\n\n' +
    'Oremos: Ó Deus, que vos dignastes alegrar o mundo com a ressurreição do vosso Filho, nosso Senhor ' +
    'Jesus Cristo, concedei-nos que, por sua Mãe, a Virgem Maria, alcancemos as alegrias da vida eterna. ' +
    'Pelo mesmo Cristo, nosso Senhor. Amém.',
  subTuum:
    'À vossa proteção recorremos, santa Mãe de Deus; não desprezeis as nossas súplicas em nossas ' +
    'necessidades, mas livrai-nos sempre de todos os perigos, ó Virgem gloriosa e bendita. Amém.',
  vindeEspirito:
    'Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.\n' +
    'Enviai o vosso Espírito, e tudo será criado.\n— E renovareis a face da terra.\n\n' +
    'Oremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos ' +
    'que no mesmo Espírito saibamos o que é reto e gozemos sempre da sua consolação. ' +
    'Por Cristo, nosso Senhor. Amém.',
  comunhaoEspiritual:
    'Meu Jesus, eu creio que estais presente no Santíssimo Sacramento do altar. Amo-vos sobre todas as ' +
    'coisas e desejo receber-vos em minha alma. Já que agora não posso receber-vos sacramentalmente, ' +
    'vinde ao menos espiritualmente ao meu coração. Como se já vos tivesse recebido, eu vos abraço e me ' +
    'uno todo a vós. Não permitais, Senhor, que eu jamais me separe de vós. Amém.',
  santoAnjo:
    'Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, ' +
    'sempre me rege, me guarda, me governa e me ilumina. Amém.',
  saoMiguel:
    // Alinhado ao Blog da Redação da Canção Nova (pontuação e "a satanás" como na fonte).
    'São Miguel Arcanjo, defendei-nos no combate, sede nosso refúgio contra as maldades e ciladas do ' +
    'demônio. Ordene-lhe Deus, instantemente o pedimos, e vós, príncipe da milícia celeste, pela virtude ' +
    'divina, precipitai no inferno a satanás e aos outros espíritos malignos, que andam pelo mundo para ' +
    'perder as almas. Amém.',
  saoJose:
    'A vós, São José, recorremos em nossa tribulação e, depois de ter implorado o auxílio de vossa ' +
    'santíssima Esposa, cheios de confiança solicitamos também o vosso patrocínio. Por esse laço sagrado ' +
    'de caridade que vos uniu à Virgem Imaculada, Mãe de Deus, e pelo amor paternal que tivestes ao ' +
    'Menino Jesus, ardentemente suplicamos que lanceis um olhar benigno sobre a herança que Jesus Cristo ' +
    'conquistou com o seu sangue, e nos socorrais em nossas necessidades com o vosso auxílio e poder.\n' +
    'Protegei, ó guarda providente da divina Família, a raça eleita de Jesus Cristo. Afastai para longe de ' +
    'nós, ó pai amantíssimo, a peste do erro e do vício. Assisti-nos do alto do céu, ó nosso fortíssimo ' +
    'sustentáculo, na luta contra o poder das trevas; e, assim como outrora salvastes da morte a vida ' +
    'ameaçada do Menino Jesus, assim também defendei agora a santa Igreja de Deus contra as ciladas de ' +
    'seus inimigos e contra toda adversidade.\nAmparai a cada um de nós com o vosso constante patrocínio, ' +
    'a fim de que, a vosso exemplo e sustentados com o vosso auxílio, possamos viver virtuosamente, ' +
    'piedosamente morrer e obter no céu a eterna bem-aventurança. Amém.',
  descansoEterno:
    // Alinhado ao Livro de Orações do Opus Dei (seção "Preces").
    'Dai-lhes, Senhor, o descanso eterno.\n— E brilhe sobre eles a vossa luz.\nDescansem em paz.\n— Amém.',
  oferecimentoDia:
    'Divino Coração de Jesus, eu vos ofereço, por meio do Coração Imaculado de Maria, as orações, obras e ' +
    'sofrimentos deste dia, em reparação das ofensas por que sois ofendido e por todas as intenções pelas ' +
    'quais continuamente vos imolais sobre o altar. Eu vo-los ofereço, em particular, pelas intenções do ' +
    'Santo Padre para este mês. Amém.',
  anjoMeuDeus:
    'Meu Deus, eu creio, adoro, espero e amo-vos. Peço-vos perdão para os que não creem, não adoram, ' +
    'não esperam e não vos amam.\n\n(O anjo ensinou a rezá-la três vezes.)',
  anjoTrindade:
    'Santíssima Trindade, Pai, Filho e Espírito Santo, adoro-vos profundamente e ofereço-vos o ' +
    'preciosíssimo Corpo, Sangue, Alma e Divindade de Jesus Cristo, presente em todos os sacrários da ' +
    'terra, em reparação dos ultrajes, sacrilégios e indiferenças com que ele mesmo é ofendido. E, pelos ' +
    'méritos infinitos do seu Santíssimo Coração e do Coração Imaculado de Maria, peço-vos a conversão ' +
    'dos pobres pecadores.',
  sacrificios:
    'Ó Jesus, é por vosso amor, pela conversão dos pecadores e em reparação pelos pecados cometidos ' +
    'contra o Imaculado Coração de Maria.',
};

// ---------- Catálogo ----------
export const CATALOGO: readonly Devocao[] = [
  // ===== Terços e coroas =====
  {
    id: 'santo-terco',
    titulo: 'Santo Terço',
    nomesAlternativos: ['Terço mariano', 'Rosário', 'Terço de Nossa Senhora', 'Rosário completo'],
    categoria: 'terco',
    tipo: 'terco',
    intencoes: ['mariana'],
    etiquetas: ['mistérios', 'gozosos', 'luminosos', 'dolorosos', 'gloriosos', 'Nossa Senhora', 'Maria'],
    resumo: 'Cinco dezenas com os mistérios do dia, outro grupo à sua escolha ou o rosário completo (20 dezenas).',
    versoes: [
      roteiroNoApp(
        'santo-terco.cancaonova',
        'santo-terco',
        [
          f(SANTA_SE, 'https://www.vatican.va/special/rosary/documents/misteri_po.html', 'existencia', 'pt-BR', 'Mistérios e distribuição semanal'),
          f(CN, 'https://formacao.cancaonova.com/espiritualidade/oracao/voce-sabe-como-rezar-o-santo-terco/', 'roteiro', 'pt-BR', 'Sequência das orações'),
          f(FATIMA, URL_FATIMA, 'existencia', 'pt-PT', 'Jaculatória de Fátima (opcional)'),
        ],
        'Sequência da Canção Nova: sinal da cruz, Creio, Pai-Nosso, três Ave-Marias, Glória; em cada dezena, anúncio, Pai-Nosso, dez Ave-Marias e Glória; Salve-Rainha no fim. A jaculatória de Fátima não está nessa página e aparece como opcional.',
      ),
    ],
  },
  {
    id: 'terco-divina-misericordia',
    titulo: 'Terço da Divina Misericórdia',
    nomesAlternativos: ['Terço da Misericórdia', 'Coroa da Divina Misericórdia', 'Santa Faustina'],
    categoria: 'terco',
    tipo: 'terco',
    intencoes: [],
    etiquetas: ['Jesus misericordioso', 'três da tarde'],
    resumo: 'Nas contas grandes, "Eterno Pai"; nas pequenas, "Pela sua dolorosa Paixão". Cinco dezenas.',
    versoes: [
      roteiroNoApp(
        'terco-divina-misericordia.cancaonova',
        'divina-misericordia',
        [f(CN, 'https://santuario.cancaonova.com/terco-da-misericordia/', 'roteiro', 'pt-BR', 'Sequência das orações')],
        'Sequência do Santuário Canção Nova. A página não diz quantas vezes se reza "Deus Santo" no fim; o app usa três vezes, como no Diário de Santa Faustina (n. 476). Conferir na revisão.',
      ),
    ],
  },
  {
    id: 'terco-divina-providencia',
    titulo: 'Terço da Divina Providência',
    nomesAlternativos: ['Terço da Providência'],
    categoria: 'terco',
    tipo: 'terco',
    intencoes: [],
    etiquetas: [],
    resumo: 'Roteiro completo publicado pela Canção Nova.',
    versoes: [
      externa('terco-divina-providencia.cancaonova', 'https://clube.cancaonova.com/outras-materias/terco-da-divina-providencia/', [
        f(CN, 'https://clube.cancaonova.com/outras-materias/terco-da-divina-providencia/', 'roteiro', 'pt-BR'),
      ]),
    ],
  },
  {
    id: 'terco-pelas-almas',
    titulo: 'Terço pelas Almas',
    nomesAlternativos: ['Terço das almas', 'Terço pelas almas do purgatório'],
    categoria: 'terco',
    tipo: 'terco',
    intencoes: ['falecidos'],
    etiquetas: ['purgatório', 'finados'],
    resumo: 'Roteiro completo publicado pela Canção Nova.',
    versoes: [
      externa('terco-pelas-almas.cancaonova', 'https://formacao.cancaonova.com/espiritualidade/oracao/terco-pelas-almas/', [
        f(CN, 'https://formacao.cancaonova.com/espiritualidade/oracao/terco-pelas-almas/', 'roteiro', 'pt-BR'),
      ]),
    ],
  },
  {
    id: 'terco-mae-divina-misericordia',
    titulo: 'Terço Mãe da Divina Misericórdia',
    nomesAlternativos: ['Terço de Nossa Senhora Mãe da Misericórdia'],
    categoria: 'terco',
    tipo: 'terco',
    intencoes: ['mariana'],
    etiquetas: ['Nossa Senhora'],
    resumo: 'Devoção mariana própria, diferente do Terço da Divina Misericórdia. Roteiro da Canção Nova.',
    versoes: [
      externa(
        'terco-mae-divina-misericordia.cancaonova',
        'https://formacao.cancaonova.com/espiritualidade/oracao/terco-mae-da-divina-misericordia/',
        [f(CN, 'https://formacao.cancaonova.com/espiritualidade/oracao/terco-mae-da-divina-misericordia/', 'roteiro', 'pt-BR')],
        'Tem invocações marianas, três contas iniciais, três finais e uma consagração: não confundir com o Terço da Divina Misericórdia.',
      ),
    ],
  },
  {
    id: 'coroa-franciscana',
    titulo: 'Coroa Franciscana das Sete Alegrias',
    nomesAlternativos: ['Rosário Franciscano', 'Coroa das Sete Alegrias de Nossa Senhora', 'Sete alegrias'],
    categoria: 'terco',
    tipo: 'coroa',
    intencoes: ['mariana'],
    etiquetas: ['São Francisco', 'Nossa Senhora', '72 Ave-Marias'],
    resumo: 'Sete dezenas, uma para cada alegria de Nossa Senhora, mais duas Ave-Marias iniciais (72 ao todo).',
    versoes: [
      roteiroNoApp(
        'coroa-franciscana.cffb-2020',
        'coroa-franciscana',
        [f('Conferência da Família Franciscana do Brasil (CFFB)', 'https://cffb.org.br/wp-content/uploads/2020/11/Coroa-Franciscana.pdf', 'roteiro', 'pt-BR', 'Folheto em PDF, 2020')],
        'Estrutura e nomes das alegrias do folheto da CFFB. O cântico, o oferecimento e as meditações de cada alegria são textos do folheto e ficam na fonte.',
        'https://cffb.org.br/wp-content/uploads/2020/11/Coroa-Franciscana.pdf',
      ),
    ],
  },
  {
    id: 'coroa-sete-dores',
    titulo: 'Coroa das Sete Dores de Nossa Senhora',
    nomesAlternativos: ['Terço das Sete Dores', 'Rosário das Dores', 'Servos de Maria'],
    categoria: 'terco',
    tipo: 'coroa',
    intencoes: ['mariana'],
    etiquetas: [],
    resumo: '',
    versoes: [
      inventario(
        'coroa-sete-dores.servos-de-maria',
        [f('Ordem dos Servos de Maria', 'https://servidimaria.net/sitoosm/po/textos-osm/coroa.pdf', 'roteiro', 'pt-PT')],
        'O PDF dos Servos de Maria não abriu (certificado do site vencido em 02/12/2026). Falta uma fonte em pt-BR acessível.',
      ),
    ],
  },
  {
    id: 'coroa-sao-miguel',
    titulo: 'Coroa de São Miguel Arcanjo',
    nomesAlternativos: ['Terço de São Miguel', 'Coroa Angélica'],
    categoria: 'terco',
    tipo: 'coroa',
    intencoes: [],
    etiquetas: [],
    resumo: '',
    versoes: [
      inventario(
        'coroa-sao-miguel.pendente',
        [f('Canção Nova (loja)', 'https://loja.cancaonova.com/terco-de-sao-miguel-arcanjo-com-folheto', 'existencia', 'pt-BR', 'Página de produto')],
        'Só a página da loja comprova a devoção. A página de formação da Canção Nova sobre o terço estava fora do ar (404). Falta fonte com o roteiro.',
      ),
    ],
  },
  {
    id: 'coroinha-menino-jesus-praga',
    titulo: 'Coroinha do Menino Jesus de Praga',
    nomesAlternativos: ['Terço do Menino Jesus de Praga'],
    categoria: 'terco',
    tipo: 'coroa',
    intencoes: [],
    etiquetas: [],
    resumo: '',
    versoes: [
      inventario(
        'coroinha-menino-jesus-praga.pendente',
        [f('EWTN', 'https://www.ewtn.com/catholicism/library/little-crown-of-the-infant-jesus-of-prague-11846', 'existencia', 'en', 'Descrição em inglês: 3 Pai-Nossos e 12 Ave-Marias')],
        'Só há referência em inglês. Falta versão em português do Brasil.',
      ),
    ],
  },

  // ===== Novenas =====
  {
    id: 'novena-santa-teresinha',
    titulo: 'Novena das Rosas a Santa Teresinha',
    nomesAlternativos: ['Novena de Santa Teresinha do Menino Jesus', 'Santa Terezinha'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: [],
    etiquetas: ['rosas'],
    resumo: 'A mesma oração nos nove dias, cada dia com uma intenção própria.',
    versoes: [
      externa(
        'novena-santa-teresinha.a12',
        'https://a12.com/redacaoa12/oracoes/reze-a-novena-das-rosas-de-santa-terezinha-do-menino-jesus',
        [f(A12, 'https://a12.com/redacaoa12/oracoes/reze-a-novena-das-rosas-de-santa-terezinha-do-menino-jesus', 'roteiro', 'pt-BR', 'Crédito da página: Santuário Santa Terezinha')],
        'Política de direitos do A12 (versão de 16/10/2024): só permite replicar em site, com crédito; outro meio exige autorização por escrito.',
        NOVE_DIAS('A mesma oração em todos os dias; muda a intenção de cada dia (texto e intenções na fonte).'),
      ),
    ],
  },
  {
    id: 'novena-natal-santo-afonso',
    titulo: 'Novena de Natal de Santo Afonso',
    nomesAlternativos: ['Novena do Natal', 'Santo Afonso de Ligório'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: [],
    etiquetas: ['Advento', 'Natal', 'redentoristas'],
    resumo: 'Nove meditações próprias, uma por dia, para preparar o Natal.',
    versoes: [
      externa(
        'novena-natal-santo-afonso.a12',
        'https://a12.com/redentoristas/novena-de-natal-de-santo-afonso',
        [f(A12, 'https://a12.com/redentoristas/novena-de-natal-de-santo-afonso', 'roteiro', 'pt-BR', 'Publicada pelos Redentoristas; tradução sem tradutor nem data')],
        'Original de 1758 em domínio público, mas a tradução da página não tem tradutor nem data. ' +
          'Política de direitos do A12 (versão de 16/10/2024): só permite replicar em site, com crédito; outro meio exige autorização por escrito.',
        NOVE_DIAS('Uma meditação própria para cada dia, na ordem da fonte.'),
        'Texto de Santo Afonso (1758), tradução publicada pelos Redentoristas',
      ),
    ],
  },
  {
    id: 'novena-trabalho',
    titulo: 'Novena do Trabalho',
    nomesAlternativos: ['Novena do Trabalho a São Josemaria', 'São Josemaria Escrivá'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: ['trabalho'],
    etiquetas: ['emprego'],
    resumo: 'Por intercessão de São Josemaria. Pode ser rezada um dia por semana.',
    versoes: [
      externa(
        'novena-trabalho.opusdei',
        'https://opusdei.org/pt-br/article/novena-do-trabalho/',
        [f(OPUS_ART, 'https://opusdei.org/pt-br/article/novena-do-trabalho/', 'roteiro', 'pt-BR')],
        'A fonte sugere também a forma de um dia por semana. ' +
          'Aviso legal do Opus Dei (opusdei.org/pt-br/legal): reprodução só com autorização expressa dos titulares.',
        NOVE_DIAS('Uma meditação própria por dia, com os títulos da fonte.', [
          'Trabalho, caminho de santidade',
          'Trabalhar por amor a Deus',
          'Trabalhar com ordem e constância',
          'Trabalho bem acabado',
          'Todos os trabalhos honestos são dignos',
          'Trabalhar em companhia de Deus e com reta intenção',
          'Amadurecer nas virtudes através do trabalho',
          'Trabalhar é servir, ajudar os outros',
          'Fazer apostolado com o nosso trabalho',
        ]),
      ),
    ],
  },
  {
    id: 'novena-familia',
    titulo: 'Novena da Família',
    nomesAlternativos: ['Novena da Família a São Josemaria'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: ['familia'],
    etiquetas: ['São Josemaria', 'casamento', 'filhos'],
    resumo: 'Por intercessão de São Josemaria. Texto completo em PDF na página da fonte.',
    versoes: [
      externa(
        'novena-familia.opusdei',
        'https://opusdei.org/pt-br/article/novena-da-familia/',
        [f(OPUS_ART, 'https://opusdei.org/pt-br/article/novena-da-familia/', 'roteiro', 'pt-BR', 'Texto integral no PDF da página')],
        'Aviso legal do Opus Dei (opusdei.org/pt-br/legal): reprodução só com autorização expressa dos titulares.',
        NOVE_DIAS('Formato da fonte (PDF).'),
      ),
    ],
  },
  {
    id: 'novena-enfermos',
    titulo: 'Novena dos Enfermos',
    nomesAlternativos: ['Novena pelos doentes', 'Novena dos Enfermos a São Josemaria'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: ['enfermos'],
    etiquetas: ['São Josemaria', 'doença', 'saúde'],
    resumo: 'Por intercessão de São Josemaria. Texto completo em PDF na página da fonte.',
    versoes: [
      externa(
        'novena-enfermos.opusdei',
        'https://opusdei.org/pt-br/article/novena-dos-enfermos/',
        [f(OPUS_ART, 'https://opusdei.org/pt-br/article/novena-dos-enfermos/', 'roteiro', 'pt-BR', 'Texto integral no PDF da página')],
        'Aviso legal do Opus Dei (opusdei.org/pt-br/legal): reprodução só com autorização expressa dos titulares.',
        NOVE_DIAS('Formato da fonte (PDF).'),
      ),
    ],
  },
  {
    id: 'novena-guadalupe-ortiz',
    titulo: 'Novena à Beata Guadalupe Ortiz de Landázuri',
    nomesAlternativos: ['Guadalupe Ortiz'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: [],
    etiquetas: ['beata'],
    resumo: 'Texto completo em PDF na página da fonte. A fonte indica que é para devoção privada.',
    versoes: [
      externa(
        'novena-guadalupe-ortiz.opusdei',
        'https://opusdei.org/pt-br/article/novena-guadalupe-ortiz-de-landazuri/',
        [f(OPUS_ART, 'https://opusdei.org/pt-br/article/novena-guadalupe-ortiz-de-landazuri/', 'roteiro', 'pt-BR', 'Texto integral no PDF da página; "oração para devoção privada"; composta pelo pe. Francisco Faus')],
        'Aviso legal do Opus Dei (opusdei.org/pt-br/legal): reprodução só com autorização expressa dos titulares.',
        NOVE_DIAS('Formato da fonte (PDF).'),
      ),
    ],
  },
  {
    id: 'novena-sao-jose',
    titulo: 'Novena de São José',
    nomesAlternativos: ['Novena a São José'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: ['familia'],
    etiquetas: ['São José', 'pai nutrício'],
    resumo: 'Nove dias completos publicados pela Canção Nova. Texto na fonte; o app guarda os dias concluídos.',
    versoes: [
      externa(
        'novena-sao-jose.radio-cancaonova',
        'https://radio.cancaonova.com/sao-jose-dos-campos/novena-de-sao-jose/',
        [
          f(CN, 'https://radio.cancaonova.com/sao-jose-dos-campos/novena-de-sao-jose/', 'roteiro', 'pt-BR', 'Nove dias na página; sem autor ou tradutor indicado'),
          f(A12, 'https://www.a12.com/santuario/noticias/adquira-o-seu-ebook-e-livreto-da-novena-de-sao-jose-do-santuario-de-aparecida', 'existencia', 'pt-BR', 'Edição do Santuário só em e-book pago'),
        ],
        'Pesquisa de 02/12/2026: nenhuma edição completa em pt-BR com permissão documentada de redistribuição. ' +
          'Canção Nova: "todos os direitos reservados"; A12: e-book pago; Diocese de São José dos Campos (PDF 2021): sem licença.',
        NOVE_DIAS('Uma meditação própria por dia, com tema de São José (texto na fonte).'),
      ),
    ],
  },
  ...[
    ['novena-sao-sebastiao', 'Novena de São Sebastião', 'https://a12.com/redacaoa12/oracoes/inicie-o-ano-com-fe-reze-a-novena-de-sao-sebastiao', 'Página de divulgação; não traz os nove dias.'],
    ['novena-nossa-senhora-lourdes', 'Novena de Nossa Senhora de Lourdes', 'https://a12.com/jornalsantuario/conheca-a-historia-de-nossa-senhora-de-lourdes', 'Página da novena fora do ar (404); só a história da devoção.'],
    ['novena-santo-expedito', 'Novena de Santo Expedito', 'https://www.editorasantuario.com.br/novena-de-santo-expedito', 'Só livreto à venda.'],
    ['novena-pentecostes', 'Novena de Pentecostes', 'https://www.editorasantuario.com.br/catalogsearch/result/?q=novena+de+pentecostes', 'Nenhum resultado com o texto.'],
    ['novena-santo-antonio', 'Novena de Santo Antônio de Pádua', 'https://www.editorasantuario.com.br/novena-de-santo-antonio', 'Só livreto à venda.'],
    ['novena-nossa-senhora-carmo', 'Novena de Nossa Senhora do Carmo', 'https://www.editorasantuario.com.br/novena-de-nossa-senhora-do-carmo', 'Só livreto à venda.'],
    ['novena-santo-agostinho', 'Novena de Santo Agostinho', 'https://www.editorasantuario.com.br/novena-de-santo-agostinho', 'Só livreto à venda.'],
    ['novena-nossa-senhora-dores', 'Novena de Nossa Senhora das Dores', 'https://a12.com/redacaoa12/noticias/novena-de-nossa-senhora-das-dores-consolo-nas-provacoes', 'Notícia com trecho; não traz os nove dias.'],
    ['novena-nossa-senhora-gracas', 'Novena de Nossa Senhora das Graças', 'https://www.editorasantuario.com.br/novena-de-nossa-senhora-das-gracas', 'Só livreto à venda.'],
  ].map(
    ([id, titulo, url, motivo]): Devocao => ({
      id: id as string,
      titulo: titulo as string,
      nomesAlternativos: [],
      categoria: 'novena',
      tipo: 'novena',
      intencoes: [],
      etiquetas: [],
      resumo: '',
      versoes: [
        inventario(`${id as string}.pendente`, [
          f(A12, 'https://a12.com/redacaoa12/espiritualidade/confira-12-novenas-para-rezar-em-2026/', 'existencia', 'pt-BR', 'Índice "12 novenas para rezar em 2026"'),
          f((url as string).includes('editorasantuario') ? ED_SANTUARIO : A12, url as string, 'existencia', 'pt-BR'),
        ], motivo as string),
      ],
    }),
  ),
  {
    id: 'novena-nossa-senhora-aparecida',
    titulo: 'Novena de Nossa Senhora Aparecida',
    nomesAlternativos: ['Novena da Padroeira'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: ['mariana'],
    etiquetas: [],
    resumo: '',
    versoes: [
      inventario(
        'novena-nossa-senhora-aparecida.2026',
        [f(A12, 'https://a12.com/santuario/liturgia/novena-da-padroeira-2026-abertura/', 'existencia', 'pt-BR', 'Notícia da abertura')],
        'Edição anual. A página de 2026 é notícia da celebração (3 a 11/10/2026), sem o roteiro dos nove dias.',
        'Novena da Padroeira 2026',
      ),
    ],
  },
  {
    id: 'novena-perpetuo-socorro',
    titulo: 'Novena Perpétua de Nossa Senhora do Perpétuo Socorro',
    nomesAlternativos: ['Novena do Perpétuo Socorro'],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: ['mariana'],
    etiquetas: [],
    resumo: '',
    versoes: [
      inventario(
        'novena-perpetuo-socorro.semanal',
        [f(A12, 'https://www.a12.com/source/files/originals/22_0648_DM_novena_nsa_perpetuo_socorro_A44-551591.pdf', 'roteiro', 'pt-BR')],
        'Modalidade de celebração perpétua semanal (não são nove dias seguidos). O PDF indicado está fora do ar (404).',
        'Celebração perpétua semanal',
      ),
    ],
  },
  {
    id: 'novena-divina-misericordia',
    titulo: 'Novena da Divina Misericórdia',
    nomesAlternativos: [],
    categoria: 'novena',
    tipo: 'novena',
    intencoes: [],
    etiquetas: [],
    resumo: '',
    versoes: [
      inventario(
        'novena-divina-misericordia.pendente',
        [f('Marians of the Immaculate Conception', 'https://divinemercy.org/divine-mercy-explained/novena/', 'existencia', 'en', 'Só os títulos, em inglês')],
        'Falta versão integral em português do Brasil.',
      ),
    ],
  },

  // ===== Orações =====
  ...oracoesSimples(),
];

function oracoesSimples(): Devocao[] {
  type Def = Omit<Devocao, 'categoria' | 'versoes' | 'resumo'> & { resumo?: string; versao: Versao };
  const lista: Def[] = [
    // Fundamentais
    { id: 'sinal-da-cruz', titulo: 'Sinal da Cruz', nomesAlternativos: ['Persignação', 'Pelo sinal'], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental'], versao: tradicional('sinal-da-cruz.tradicional', SINAL_DA_CRUZ, [opus(191, 'Conferência')]) },
    { id: 'pai-nosso', titulo: 'Pai-Nosso', nomesAlternativos: ['Oração do Senhor', 'Pai Nosso'], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental'], versao: tradicional('pai-nosso.tradicional', PAI_NOSSO, [COMPENDIO, opus(191, 'Conferência')]) },
    { id: 'ave-maria', titulo: 'Ave-Maria', nomesAlternativos: ['Ave Maria', 'Saudação angélica'], tipo: 'oracao', intencoes: ['mariana'], etiquetas: ['fundamental', 'Nossa Senhora'], versao: tradicional('ave-maria.tradicional', AVE_MARIA, [COMPENDIO, opus(191, 'Conferência')]) },
    { id: 'gloria-ao-pai', titulo: 'Glória ao Pai', nomesAlternativos: ['Glória', 'Doxologia'], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental', 'Santíssima Trindade'], versao: tradicional('gloria-ao-pai.tradicional', GLORIA, [COMPENDIO, opus(191, 'Conferência')]) },
    { id: 'credo-apostolos', titulo: 'Credo dos Apóstolos', nomesAlternativos: ['Creio', 'Símbolo dos Apóstolos'], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental', 'profissão de fé'], versao: tradicional('credo-apostolos.tradicional', CREDO_APOSTOLOS, [COMPENDIO, opus(191, 'Conferência')]) },
    { id: 'credo-niceno', titulo: 'Credo Niceno-Constantinopolitano', nomesAlternativos: ['Creio em um só Deus', 'Símbolo Niceno'], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental', 'profissão de fé', 'missa'], resumo: 'Texto integral no Livro de Orações do Opus Dei.', versao: externa('credo-niceno.opusdei', URL_OPUS(191), [opus(191), COMPENDIO]) },
    { id: 'ato-de-fe', titulo: 'Ato de Fé', nomesAlternativos: [], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental', 'atos'], versao: tradicional('ato-de-fe.tradicional', T.atoFe, [f(OPUS, URL_OPUS(192), 'existencia', 'pt-BR', 'Há várias fórmulas; o app usa uma redação breve de catecismo')]) },
    { id: 'ato-de-esperanca', titulo: 'Ato de Esperança', nomesAlternativos: [], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental', 'atos'], versao: tradicional('ato-de-esperanca.tradicional', T.atoEsperanca, [f(OPUS, URL_OPUS(192), 'existencia', 'pt-BR', 'Há várias fórmulas; o app usa uma redação breve de catecismo')]) },
    { id: 'ato-de-caridade', titulo: 'Ato de Caridade', nomesAlternativos: ['Ato de Amor'], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental', 'atos'], versao: tradicional('ato-de-caridade.tradicional', T.atoCaridade, [f(OPUS, URL_OPUS(192), 'existencia', 'pt-BR', 'Há várias fórmulas; o app usa uma redação breve de catecismo')]) },
    { id: 'ato-de-contricao', titulo: 'Ato de Contrição', nomesAlternativos: ['Ato de arrependimento', 'Meu Jesus, misericórdia'], tipo: 'oracao', intencoes: [], etiquetas: ['fundamental', 'atos', 'confissão'], versao: tradicional('ato-de-contricao.breve', T.atoContricao, [f(OPUS, URL_OPUS(191), 'existencia', 'pt-BR', 'Há várias fórmulas; o app usa a breve, comum na catequese')]) },
    // Marianas
    { id: 'salve-rainha', titulo: 'Salve-Rainha', nomesAlternativos: ['Salve Rainha', 'Salve Regina'], tipo: 'oracao', intencoes: ['mariana'], etiquetas: ['Nossa Senhora'], versao: tradicional('salve-rainha.tradicional', SALVE_RAINHA, [COMPENDIO, opus(195, 'Conferência')]) },
    { id: 'angelus', titulo: 'Angelus', nomesAlternativos: ['Ângelus', 'O anjo do Senhor'], tipo: 'oracao', intencoes: ['mariana'], etiquetas: ['Nossa Senhora', 'meio-dia'], versao: tradicional('angelus.tradicional', T.angelus, [COMPENDIO, opus(195, 'Conferência')], 'Fora do Tempo Pascal. No Tempo Pascal reza-se a Rainha do Céu.') },
    { id: 'regina-caeli', titulo: 'Rainha do Céu', nomesAlternativos: ['Regina Caeli', 'Regina Coeli'], tipo: 'oracao', intencoes: ['mariana'], etiquetas: ['Nossa Senhora', 'Páscoa'], versao: tradicional('regina-caeli.tradicional', T.reginaCaeli, [COMPENDIO, opus(195, 'Conferência')], 'Rezada no Tempo Pascal, no lugar do Angelus.') },
    { id: 'lembrai-vos', titulo: 'Lembrai-vos', nomesAlternativos: ['Memorare', 'Oração de São Bernardo'], tipo: 'oracao', intencoes: ['mariana'], etiquetas: ['Nossa Senhora'], versao: tradicional('lembrai-vos.tradicional', LEMBRAI_VOS, [opus(195, 'Conferência')]) },
    { id: 'sub-tuum', titulo: 'À Vossa Proteção', nomesAlternativos: ['Sub tuum praesidium', 'À vossa proteção recorremos'], tipo: 'oracao', intencoes: ['mariana'], etiquetas: ['Nossa Senhora'], versao: tradicional('sub-tuum.tradicional', T.subTuum, [opus(195, 'Conferência')]) },
    { id: 'magnificat', titulo: 'Magnificat', nomesAlternativos: ['Cântico de Maria', 'A minha alma engrandece o Senhor'], tipo: 'hino', intencoes: ['mariana', 'agradecimento'], etiquetas: ['Nossa Senhora', 'louvor'], resumo: 'Texto integral no Livro de Orações do Opus Dei.', versao: externa('magnificat.opusdei', URL_OPUS(195), [opus(195)]) },
    { id: 'ladainha-nossa-senhora', titulo: 'Ladainha de Nossa Senhora', nomesAlternativos: ['Ladainha Lauretana', 'Ladainha de Loreto'], tipo: 'ladainha', intencoes: ['mariana'], etiquetas: ['Nossa Senhora'], resumo: 'Texto integral no Livro de Orações do Opus Dei.', versao: externa('ladainha-nossa-senhora.opusdei', URL_OPUS(195), [opus(195)], 'Conferir se a página já traz as invocações acrescentadas em 2020 (Mãe da misericórdia, Mãe da esperança, Conforto dos migrantes).') },
    // Espírito Santo
    { id: 'vinde-espirito-santo', titulo: 'Vinde, Espírito Santo', nomesAlternativos: ['Oração ao Espírito Santo'], tipo: 'oracao', intencoes: [], etiquetas: ['Espírito Santo', 'Pentecostes'], versao: tradicional('vinde-espirito-santo.tradicional', T.vindeEspirito, [opus(194, 'Conferência')]) },
    { id: 'veni-creator', titulo: 'Veni Creator Spiritus', nomesAlternativos: ['Vinde, Espírito Criador', 'Veni Creator'], tipo: 'hino', intencoes: [], etiquetas: ['Espírito Santo', 'Pentecostes'], resumo: 'Hino. Texto integral no Livro de Orações do Opus Dei.', versao: externa('veni-creator.opusdei', URL_OPUS(194), [opus(194)]) },
    { id: 'veni-sancte-spiritus', titulo: 'Sequência de Pentecostes', nomesAlternativos: ['Veni Sancte Spiritus', 'Vinde, ó Santo Espírito'], tipo: 'hino', intencoes: [], etiquetas: ['Espírito Santo', 'Pentecostes'], resumo: 'Sequência. Texto integral no Livro de Orações do Opus Dei.', versao: externa('veni-sancte-spiritus.opusdei', URL_OPUS(194), [opus(194)]) },
    // Eucarísticas e de louvor
    { id: 'alma-de-cristo', titulo: 'Alma de Cristo', nomesAlternativos: ['Anima Christi', 'Aspirações ao Santíssimo Redentor'], tipo: 'oracao', intencoes: ['adoracao'], etiquetas: ['Eucaristia', 'comunhão'], resumo: 'Redação escolhida: Livro de Orações do Opus Dei. Texto na fonte.', versao: escolhidaNaFonte('alma-de-cristo.opusdei', URL_OPUS(197) + '&section2=37', [
      f(OPUS, 'https://opusdei.org/pt-br/prayers/section/?section1=197&section2=37', 'roteiro', 'pt-BR', 'Subseção "Aspirações ao Santíssimo Redentor"; no PDF, p. 55, "Invocações ao Santíssimo Redentor"'),
      f(OPUS, 'https://multimedia.opusdei.org/pdf/pt/oracoes.pdf', 'roteiro', 'pt-BR', 'PDF "Orações", © Escritório de Informação do Opus Dei no Brasil'),
      f(A12, 'https://www.a12.com/redacaoa12/oracoes/oracao-alma-de-cristo-encontro-com-jesus-eucaristico', 'existencia', 'pt-BR', 'Variante corrente no Brasil (não escolhida)'),
    ], 'Oração tradicional (séc. XIV). Redação do Opus Dei escolhida em 02/12/2026; fica em "Ler na fonte" até haver permissão de redistribuição.') },
    { id: 'comunhao-espiritual', titulo: 'Comunhão espiritual', nomesAlternativos: ['Oração da comunhão espiritual', 'Santo Afonso'], tipo: 'oracao', intencoes: ['adoracao'], etiquetas: ['Eucaristia', 'Santíssimo'], versao: tradicional('comunhao-espiritual.santo-afonso', T.comunhaoEspiritual, [opus(193, 'Conferência')], 'Fórmula atribuída a Santo Afonso de Ligório; há outras.') },
    { id: 'adoro-te-devote', titulo: 'Adoro te devote', nomesAlternativos: ['Adoro-te devotamente', 'São Tomás de Aquino'], tipo: 'hino', intencoes: ['adoracao'], etiquetas: ['Eucaristia', 'Santíssimo'], resumo: 'Hino. Texto integral no Livro de Orações do Opus Dei.', versao: externa('adoro-te-devote.opusdei', URL_OPUS(193), [opus(193)]) },
    { id: 'tantum-ergo', titulo: 'Tantum Ergo', nomesAlternativos: ['Tão sublime sacramento', 'Pange lingua'], tipo: 'hino', intencoes: ['adoracao'], etiquetas: ['Eucaristia', 'bênção do Santíssimo'], resumo: 'Últimas estrofes do hino Pange lingua, no Livro de Orações do Opus Dei.', versao: externa('tantum-ergo.opusdei', URL_OPUS(193), [opus(193, 'Dentro do "Pange, língua"')]) },
    { id: 'te-deum', titulo: 'Te Deum', nomesAlternativos: ['A vós, ó Deus, louvamos'], tipo: 'hino', intencoes: ['agradecimento'], etiquetas: ['louvor', 'ação de graças'], resumo: 'Hino de ação de graças. Texto integral no Livro de Orações do Opus Dei.', versao: externa('te-deum.opusdei', URL_OPUS(192), [opus(192)]) },
    { id: 'visita-santissimo', titulo: 'Visita ao Santíssimo Sacramento', nomesAlternativos: ['Visita ao Santíssimo'], tipo: 'oracao', intencoes: ['adoracao'], etiquetas: ['Eucaristia', 'Santíssimo'], resumo: 'Texto integral no Livro de Orações do Opus Dei.', versao: externa('visita-santissimo.opusdei', URL_OPUS(193), [opus(193)]) },
    // Proteção e intercessão
    { id: 'santo-anjo', titulo: 'Santo Anjo do Senhor', nomesAlternativos: ['Anjo da Guarda', 'Oração ao anjo da guarda'], tipo: 'oracao', intencoes: [], etiquetas: ['anjos', 'crianças'], versao: tradicional('santo-anjo.tradicional', T.santoAnjo, [f(OPUS, URL_OPUS(191), 'existencia', 'pt-BR', 'O livro traz outra fórmula ("Ao Anjo da Guarda"); o app usa a mais rezada no Brasil')]) },
    { id: 'oracao-sao-miguel', titulo: 'Oração a São Miguel Arcanjo', nomesAlternativos: ['São Miguel Arcanjo, defendei-nos', 'Leão XIII'], tipo: 'oracao', intencoes: [], etiquetas: ['anjos', 'proteção'], versao: tradicional('oracao-sao-miguel.cancaonova', T.saoMiguel, [
      f(CN, 'https://blog.cancaonova.com/redacao/sao-miguel-arcanjo-defendei-nos-no-combate/', 'roteiro', 'pt-BR', 'Redação tradicional; texto do app alinhado a esta página'),
      f(OPUS_ART, 'https://opusdei.org/pt-br/article/terco-intencao-outubro-papa-francisco-sao-miguel-sub-tuum/', 'existencia', 'pt-BR', 'Tradução mais nova, diferente ("Que Deus manifeste o seu poder sobre ele")'),
    ], 'Fórmula breve do Papa Leão XIII (1886), na tradução tradicional usada no Brasil.') },
    { id: 'oracao-sao-jose', titulo: 'Oração a São José', nomesAlternativos: ['A vós, São José', 'Leão XIII'], tipo: 'oracao', intencoes: ['familia'], etiquetas: ['São José', 'proteção'], versao: tradicional('oracao-sao-jose.leao-xiii', T.saoJose, [f(SANTA_SE, 'https://www.vatican.va/content/dam/wss/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20210501_invocazioni-san-giuseppe_po.html', 'existencia', 'pt-BR', 'Devoção a São José; a oração é da encíclica Quamquam pluries (1889)')]) },
    { id: 'descanso-eterno', titulo: 'Descanso eterno', nomesAlternativos: ['Oração pelos falecidos', 'Requiem aeternam'], tipo: 'oracao', intencoes: ['falecidos'], etiquetas: ['finados', 'almas'], versao: tradicional('descanso-eterno.opusdei', T.descansoEterno, [
      f(OPUS, 'https://opusdei.org/pt-br/prayers/section/?section1=198', 'roteiro', 'pt-BR', 'Seção "Preces"; texto do app alinhado a esta página'),
    ], 'Fórmula tradicional (Requiem aeternam).') },
    // Vida diária
    { id: 'oferecimento-do-dia', titulo: 'Oferecimento do dia', nomesAlternativos: ['Oferecimento diário', 'Apostolado da Oração'], tipo: 'oracao', intencoes: [], etiquetas: ['manhã', 'Sagrado Coração'], versao: tradicional('oferecimento-do-dia.apostolado-oracao', T.oferecimentoDia, [
      f('Apostolado da Oração Brasil – MEJ', 'https://aomej.org.br/oracoes/oferecimento-diario', 'existencia', 'pt-BR', 'Texto atual oficial é outro (dirigido a "Deus, nosso Pai")'),
    ], 'Forma tradicional (Divino Coração de Jesus), mantida por decisão da Ana em 02/12/2026 (D17). Nenhuma fonte institucional pt-BR online com esta redação; registrar um livro impresso na revisão.') },
    { id: 'bencao-mesa', titulo: 'Bênção antes das refeições', nomesAlternativos: ['Oração antes das refeições', 'Bênção da mesa', 'Bênção dos alimentos'], tipo: 'oracao', intencoes: ['familia', 'agradecimento'], etiquetas: ['refeição', 'almoço', 'jantar'], resumo: 'Redação escolhida: Livro de Orações do Opus Dei, seção "Preces". Texto na fonte.', versao: escolhidaNaFonte('bencao-mesa.opusdei', URL_OPUS(198), [
      opus(198, 'Subseção "Preces", bênção dos alimentos ("Abençoai-nos, Senhor, a nós e a estes dons…"); no PDF, p. 77–78, "Benção dos alimentos"'),
      f(OPUS, 'https://multimedia.opusdei.org/pdf/pt/oracoes.pdf', 'roteiro', 'pt-BR', 'Mesmo texto no PDF "Orações", © Escritório de Informação do Opus Dei no Brasil'),
    ], 'Fórmula tradicional "Benedic, Domine". Redação do Opus Dei escolhida em 02/12/2026; fica em "Ler na fonte" até haver permissão de redistribuição.') },
    { id: 'gracas-mesa', titulo: 'Ação de graças depois das refeições', nomesAlternativos: ['Agradecimento depois da refeição'], tipo: 'oracao', intencoes: ['familia', 'agradecimento'], etiquetas: ['refeição'], resumo: 'Redação escolhida: Livro de Orações do Opus Dei, seção "Preces". Texto na fonte.', versao: escolhidaNaFonte('gracas-mesa.opusdei', URL_OPUS(198), [
      opus(198, 'Subseção "Preces", ação de graças depois das refeições ("Nós vos damos graças, Deus onipotente…"); no PDF, p. 77–78'),
      f(OPUS, 'https://multimedia.opusdei.org/pdf/pt/oracoes.pdf', 'roteiro', 'pt-BR', 'Mesmo texto no PDF "Orações", © Escritório de Informação do Opus Dei no Brasil'),
    ], 'Fórmula tradicional "Agimus tibi gratias". Redação do Opus Dei escolhida em 02/12/2026; fica em "Ler na fonte" até haver permissão de redistribuição.') },
    // Fátima
    { id: 'fatima-meu-deus-eu-creio', titulo: 'Oração do Anjo: Meu Deus, eu creio', nomesAlternativos: ['Meu Deus, eu creio, adoro, espero e amo-vos', 'Oração do Perdão'], tipo: 'oracao', intencoes: ['adoracao'], etiquetas: ['Fátima', 'anjo'], versao: tradicional('fatima-meu-deus-eu-creio.fatima', T.anjoMeuDeus, [FONTE_FATIMA], 'Ensinada pelo Anjo aos pastorinhos (1916). Adaptada para o português do Brasil.') },
    { id: 'fatima-santissima-trindade', titulo: 'Oração do Anjo à Santíssima Trindade', nomesAlternativos: ['Santíssima Trindade, Pai, Filho e Espírito Santo'], tipo: 'oracao', intencoes: ['adoracao'], etiquetas: ['Fátima', 'anjo', 'Eucaristia'], versao: tradicional('fatima-santissima-trindade.fatima', T.anjoTrindade, [FONTE_FATIMA], 'Ensinada pelo Anjo aos pastorinhos (1916). Adaptada para o português do Brasil.') },
    { id: 'fatima-sacrificios', titulo: 'Oferecimento dos sacrifícios', nomesAlternativos: ['Ó Jesus, é por vosso amor'], tipo: 'oracao', intencoes: [], etiquetas: ['Fátima', 'reparação'], versao: tradicional('fatima-sacrificios.fatima', T.sacrificios, [FONTE_FATIMA], 'Ensinada por Nossa Senhora aos pastorinhos (1917).') },
    { id: 'fatima-jaculatoria', titulo: 'Jaculatória de Fátima', nomesAlternativos: ['Ó meu Jesus, perdoai-nos'], tipo: 'jaculatoria', intencoes: [], etiquetas: ['Fátima', 'terço', 'dezena'], versao: tradicional('fatima-jaculatoria.fatima', JACULATORIA_FATIMA, [FONTE_FATIMA], 'Pedida por Nossa Senhora em 13/07/1917 para o fim de cada dezena do terço.') },
    // Inventário (não aparecem no app)
    { id: 'acao-gracas-comunhao', titulo: 'Ação de graças depois da Comunhão', nomesAlternativos: [], tipo: 'oracao', intencoes: ['adoracao'], etiquetas: [], versao: inventario('acao-gracas-comunhao.pendente', [f(OPUS, 'https://opusdei.org/pt-br/prayers/?pb1=pt-br&pb2=', 'existencia', 'pt-BR')], 'Há várias orações; falta escolher a fórmula e a fonte com link próprio.') },
    { id: 'ladainha-sao-jose', titulo: 'Ladainha de São José', nomesAlternativos: [], tipo: 'ladainha', intencoes: ['familia'], etiquetas: [], versao: inventario('ladainha-sao-jose.pendente', [f(SANTA_SE, 'https://www.vatican.va/content/dam/wss/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20210501_invocazioni-san-giuseppe_po.html', 'existencia', 'pt-BR', 'Só a carta de 2021 com as sete invocações novas; a ladainha completa não está na página')], 'Falta fonte com a ladainha completa, já com as invocações de 2021.') },
    { id: 'ladainha-preciosissimo-sangue', titulo: 'Ladainha do Preciosíssimo Sangue', nomesAlternativos: [], tipo: 'ladainha', intencoes: [], etiquetas: [], versao: inventario('ladainha-preciosissimo-sangue.pendente', [f(SANTA_SE, 'https://www.vatican.va/content/john-xxiii/pt/apost_letters/1960/documents/hf_j-xxiii_apl_19600630_indeaprimis.html', 'existencia', 'pt-BR', 'Carta Inde a primis (1960): devoção, sem o texto da ladainha')], 'Falta fonte com o texto da ladainha.') },
    { id: 'oracao-da-manha', titulo: 'Oração da manhã', nomesAlternativos: [], tipo: 'oracao', intencoes: [], etiquetas: [], versao: inventario('oracao-da-manha.pendente', [], 'Não há uma fórmula única; falta escolher qual e de que fonte.') },
    { id: 'oracao-da-noite', titulo: 'Oração da noite', nomesAlternativos: [], tipo: 'oracao', intencoes: [], etiquetas: [], versao: inventario('oracao-da-noite.pendente', [], 'Não há uma fórmula única; falta escolher qual e de que fonte.') },
  ];
  return lista.map(({ versao, resumo, ...d }) => ({ ...d, categoria: 'oracao', resumo: resumo ?? '', versoes: [versao] }));
}

// ---------- Consultas ----------

/** Versão que o app usa hoje: a primeira que não é só inventário. */
export function versaoEmUso(d: Devocao): Versao | undefined {
  return d.versoes.find((v) => v.disponibilidade !== 'inventario');
}

/** Itens que aparecem no app (rezáveis ou com fonte externa). */
export const VISIVEIS: readonly Devocao[] = CATALOGO.filter((d) => versaoEmUso(d) !== undefined);

export function devocaoPorId(id: string): Devocao | undefined {
  return CATALOGO.find((d) => d.id === id);
}

/** Procura uma versão pelo id, mesmo que não seja mais a versão em uso (sessões antigas). */
export function versaoPorId(d: Devocao, versaoId: string): Versao | undefined {
  return d.versoes.find((v) => v.id === versaoId);
}

/** Contagem por categoria e disponibilidade (relatório e testes). */
export function contagem() {
  const r = {
    terco: { rezavel: 0, 'fonte-externa': 0, inventario: 0 },
    novena: { rezavel: 0, 'fonte-externa': 0, inventario: 0 },
    oracao: { rezavel: 0, 'fonte-externa': 0, inventario: 0 },
  };
  for (const d of CATALOGO) {
    const v = versaoEmUso(d) ?? d.versoes[0];
    if (v) r[d.categoria][v.disponibilidade] += 1;
  }
  return r;
}
