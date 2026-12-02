import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Botao } from '@/componentes/Botao';
import { Filtro } from '@/componentes/Filtro';
import { itensContinuar, rotuloDisponibilidade } from '@/oracao/apresentacao';
import { filtrar, intencoesComConteudo } from '@/oracao/busca';
import { devocaoPorId, versaoEmUso, VISIVEIS } from '@/oracao/catalogo';
import { diaDaSemana } from '@/oracao/datas';
import { GRUPOS, grupoDoDia, ORDEM_ROSARIO, ordinal, type GrupoId } from '@/oracao/misterios';
import { useOracao } from '@/oracao/OracaoContext';
import { criarSessao, etapasDaSessao, resumoDaPosicao, type Modalidade } from '@/oracao/sessao';
import { NOMES_CATEGORIA, NOMES_INTENCAO, NOMES_TIPO, ORDEM_INTENCOES, type Categoria, type Devocao, type Intencao } from '@/oracao/tipos';
import { useDataCivil } from '@/oracao/useDataCivil';
import { ALVO_MINIMO, cores, espaco, raio, texto } from '@/tema/noite';

const SANTO_TERCO = 'santo-terco';

type Pedido = { modalidade: Modalidade; grupos: GrupoId[] };

/**
 * Aba Rezar: terço de hoje, continuar rezando e o catálogo (busca, categorias,
 * intenções e favoritos). O terço do oratório abre esta mesma tela.
 */
export default function TelaRezar() {
  const { agora } = useDataCivil();
  const { sessoes, novenas, favoritos, gravarSessao, alternarFavorito } = useOracao();
  const grupoHoje = grupoDoDia(agora);
  const grupo = GRUPOS[grupoHoje];

  const [verMisterios, setVerMisterios] = useState(false);
  const [verOutros, setVerOutros] = useState(false);
  const [confirmar, setConfirmar] = useState<Pedido | null>(null);

  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [intencao, setIntencao] = useState<Intencao | null>(null);
  const [soFavoritos, setSoFavoritos] = useState(false);

  const continuar = useMemo(() => itensContinuar(sessoes, novenas), [sessoes, novenas]);
  const intencoes = useMemo(() => intencoesComConteudo(VISIVEIS), []);
  const resultados = useMemo(
    () => filtrar(VISIVEIS, { texto: busca, categoria, intencao, favoritos: soFavoritos ? favoritos : null }),
    [busca, categoria, intencao, soFavoritos, favoritos],
  );

  const sessaoTerco = sessoes[SANTO_TERCO];
  const tercoEmAndamento = sessaoTerco && !sessaoTerco.concluida ? sessaoTerco : null;

  function comecar(p: Pedido, substituir = false) {
    if (tercoEmAndamento && !substituir) {
      setConfirmar(p);
      return;
    }
    const versao = versaoEmUso(devocaoPorId(SANTO_TERCO) as Devocao);
    gravarSessao(
      criarSessao({
        devocaoId: SANTO_TERCO,
        versaoId: versao?.id ?? 'santo-terco.cancaonova',
        roteiro: 'santo-terco',
        modalidade: p.modalidade,
        grupos: p.grupos,
        agora: new Date(),
      }),
    );
    setConfirmar(null);
    router.push(`/rezando/${SANTO_TERCO}`);
  }

  function abrirContinuar(devocaoId: string, tipo: 'sessao' | 'novena') {
    router.push(tipo === 'sessao' ? `/rezando/${devocaoId}` : `/devocao/${devocaoId}`);
  }

  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
      {/* ---------- Terço de hoje ---------- */}
      <View style={styles.cartao} testID="terco-de-hoje">
        <Text style={styles.sobretitulo}>{diaDaSemana(agora)}</Text>
        <Text style={texto.titulo} accessibilityRole="header">
          Terço de hoje
        </Text>
        <Text style={styles.grupo} testID="grupo-de-hoje">
          {grupo.nome}
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={verMisterios ? 'Esconder os cinco mistérios' : 'Ver os cinco mistérios'}
          accessibilityState={{ expanded: verMisterios }}
          aria-expanded={verMisterios}
          onPress={() => setVerMisterios((v) => !v)}
          style={styles.expansor}
          testID="ver-misterios"
        >
          <Text style={styles.expansorTexto}>
            {verMisterios ? '▾ Esconder os cinco mistérios' : '▸ Ver os cinco mistérios'}
          </Text>
        </Pressable>
        {verMisterios && (
          <View style={styles.listaMisterios}>
            {grupo.misterios.map((m, i) => (
              <Text key={m} style={texto.corpo}>
                {ordinal(i + 1)} · {m}
              </Text>
            ))}
          </View>
        )}

        <Botao
          titulo="Começar o terço"
          variante="principal"
          dica={`Cinco dezenas com os ${grupo.nome.toLowerCase()}`}
          onPress={() => comecar({ modalidade: 'hoje', grupos: [grupoHoje] })}
          testID="comecar-terco"
        />

        {confirmar && tercoEmAndamento && (
          <View style={styles.confirmacao} testID="confirmar-substituir" accessibilityLiveRegion="polite">
            <Text style={texto.corpo}>
              Você tem um terço em andamento:{' '}
              {resumoDaPosicao(tercoEmAndamento, etapasDaSessao(tercoEmAndamento), 'Santo Terço')}. Começar outro
              substitui esse lugar salvo.
            </Text>
            <Botao
              titulo="Continuar o que comecei"
              variante="principal"
              onPress={() => {
                setConfirmar(null);
                router.push(`/rezando/${SANTO_TERCO}`);
              }}
              testID="manter-sessao"
            />
            <Botao titulo="Começar outro" onPress={() => comecar(confirmar, true)} testID="substituir-sessao" />
          </View>
        )}

        <Botao
          titulo={verOutros ? 'Fechar outros mistérios' : 'Escolher outros mistérios'}
          dica="A escolha vale só para este terço"
          onPress={() => setVerOutros((v) => !v)}
          testID="escolher-outros"
        />
        {verOutros && (
          <View style={styles.listaMisterios}>
            {ORDEM_ROSARIO.filter((g) => g !== grupoHoje).map((g) => (
              <Botao
                key={g}
                titulo={`Rezar os ${GRUPOS[g].nome.toLowerCase()}`}
                dica={`Normalmente rezados na ${GRUPOS[g].dias}`}
                onPress={() => comecar({ modalidade: 'escolhido', grupos: [g] })}
                testID={`comecar-${g}`}
              />
            ))}
          </View>
        )}
        <Botao
          titulo="Rezar o rosário completo"
          dica="Vinte dezenas: gozosos, luminosos, dolorosos e gloriosos"
          onPress={() => comecar({ modalidade: 'rosario', grupos: [...ORDEM_ROSARIO] })}
          testID="comecar-rosario"
        />
      </View>

      {/* ---------- Continuar rezando ---------- */}
      {continuar.length > 0 && (
        <View style={styles.secao} testID="continuar-rezando">
          <Text style={styles.tituloSecao} accessibilityRole="header">
            Continuar rezando
          </Text>
          {continuar.map((item) => (
            <Pressable
              key={item.chave}
              accessibilityRole="button"
              accessibilityLabel={`Continuar: ${item.detalhe}`}
              onPress={() => abrirContinuar(item.devocaoId, item.tipo)}
              style={({ pressed }) => [styles.item, pressed && styles.itemPressionado]}
              testID={`continuar-${item.devocaoId}`}
            >
              <View style={styles.itemTextos}>
                <Text style={texto.rotulo}>{item.tipo === 'sessao' ? item.titulo : 'Novena'}</Text>
                <Text style={styles.itemDetalhe}>{item.detalhe}</Text>
              </View>
              <Text style={styles.seta} importantForAccessibility="no" accessibilityElementsHidden>
                ›
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* ---------- Catálogo ---------- */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao} accessibilityRole="header">
          Orações, terços e novenas
        </Text>
        <TextInput
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar pelo nome (ex.: São José)"
          placeholderTextColor={cores.marfimSuave}
          accessibilityLabel="Buscar oração, terço ou novena"
          style={styles.busca}
          autoCorrect={false}
          returnKeyType="search"
          testID="busca"
        />
        <View style={styles.filtros} accessibilityLabel="Categorias">
          <Filtro titulo="Todos" marcado={categoria === null} onPress={() => setCategoria(null)} testID="categoria-todos" />
          {(Object.keys(NOMES_CATEGORIA) as Categoria[]).map((c) => (
            <Filtro
              key={c}
              titulo={NOMES_CATEGORIA[c]}
              marcado={categoria === c}
              onPress={() => setCategoria(categoria === c ? null : c)}
              testID={`categoria-${c}`}
            />
          ))}
          <Filtro titulo="Favoritos" marcado={soFavoritos} onPress={() => setSoFavoritos((v) => !v)} testID="so-favoritos" />
        </View>
        <Text style={styles.rotuloFiltros}>Intenção</Text>
        <View style={styles.filtros}>
          {ORDEM_INTENCOES.filter((i) => intencoes.has(i)).map((i) => (
            <Filtro
              key={i}
              titulo={NOMES_INTENCAO[i]}
              marcado={intencao === i}
              onPress={() => setIntencao(intencao === i ? null : i)}
              testID={`intencao-${i}`}
            />
          ))}
        </View>

        <Text style={styles.contagem} accessibilityLiveRegion="polite" testID="contagem-resultados">
          {resultados.length === 1 ? '1 item' : `${resultados.length} itens`}
        </Text>
        {resultados.length === 0 && (
          <Text style={texto.corpo}>
            {soFavoritos && favoritos.size === 0
              ? 'Você ainda não marcou favoritos. Toque em "☆ Favoritar" ao lado de uma oração.'
              : 'Nada encontrado. Tente outra palavra ou tire um filtro.'}
          </Text>
        )}
        {resultados.map((d) => {
          const v = versaoEmUso(d);
          const fav = favoritos.has(d.id);
          return (
            <View key={d.id} style={styles.linhaItem}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${d.titulo}. ${NOMES_TIPO[d.tipo]}. ${v ? rotuloDisponibilidade(v) : ''}`}
                onPress={() => router.push(`/devocao/${d.id}`)}
                style={({ pressed }) => [styles.item, styles.itemFlex, pressed && styles.itemPressionado]}
                testID={`item-${d.id}`}
              >
                <View style={styles.itemTextos}>
                  <Text style={texto.rotulo}>{d.titulo}</Text>
                  <Text style={styles.itemDetalhe}>
                    {NOMES_TIPO[d.tipo]} · {v ? rotuloDisponibilidade(v) : ''}
                  </Text>
                </View>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={fav ? `Tirar ${d.titulo} dos favoritos` : `Favoritar ${d.titulo}`}
                accessibilityState={{ selected: fav }}
                aria-pressed={fav}
                onPress={() => alternarFavorito(d.id)}
                style={({ pressed }) => [styles.favorito, pressed && styles.itemPressionado]}
                testID={`favorito-${d.id}`}
              >
                <Text style={styles.favoritoIcone}>{fav ? '★' : '☆'}</Text>
                <Text style={styles.favoritoTexto}>{fav ? 'Favorito' : 'Favoritar'}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.parede },
  conteudo: { padding: espaco.l, gap: espaco.xl, paddingBottom: espaco.xxl },
  cartao: {
    gap: espaco.m,
    padding: espaco.l,
    borderRadius: raio.l,
    backgroundColor: cores.nicho,
    borderWidth: 1,
    borderColor: 'rgba(217, 180, 90, 0.45)',
  },
  sobretitulo: { ...texto.subtitulo },
  grupo: { fontSize: 20, fontWeight: '600', color: cores.ouro },
  expansor: { minHeight: ALVO_MINIMO, justifyContent: 'center' },
  expansorTexto: { fontSize: 16, fontWeight: '600', color: cores.marfim, textDecorationLine: 'underline' },
  listaMisterios: { gap: espaco.s },
  confirmacao: { gap: espaco.m, padding: espaco.m, borderRadius: raio.m, borderWidth: 1, borderColor: cores.ouro },
  secao: { gap: espaco.m },
  tituloSecao: { ...texto.titulo, fontSize: 22 },
  item: {
    minHeight: ALVO_MINIMO + 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.m,
    paddingHorizontal: espaco.l,
    paddingVertical: espaco.m,
    borderRadius: raio.m,
    backgroundColor: cores.nicho,
    borderWidth: 1,
    borderColor: 'rgba(217, 180, 90, 0.35)',
  },
  itemFlex: { flex: 1 },
  itemPressionado: { backgroundColor: 'rgba(217, 180, 90, 0.18)' },
  itemTextos: { flex: 1, gap: 2 },
  itemDetalhe: { fontSize: 15, color: cores.marfimSuave },
  seta: { fontSize: 28, color: cores.ouro },
  linhaItem: { flexDirection: 'row', gap: espaco.s, alignItems: 'stretch' },
  favorito: {
    minWidth: ALVO_MINIMO + 24,
    minHeight: ALVO_MINIMO,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.m,
    borderWidth: 1,
    borderColor: 'rgba(217, 180, 90, 0.35)',
    paddingHorizontal: espaco.xs,
  },
  favoritoIcone: { fontSize: 22, color: cores.ouro },
  favoritoTexto: { fontSize: 12, color: cores.marfimSuave },
  busca: {
    minHeight: ALVO_MINIMO,
    paddingHorizontal: espaco.l,
    borderRadius: raio.m,
    borderWidth: 1.5,
    borderColor: cores.ouro,
    color: cores.marfim,
    fontSize: 17,
    backgroundColor: cores.nicho,
  },
  filtros: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s },
  rotuloFiltros: { ...texto.subtitulo, marginTop: espaco.xs },
  contagem: { ...texto.subtitulo },
});
