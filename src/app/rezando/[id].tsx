import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Botao } from '@/componentes/Botao';
import { devocaoPorId } from '@/oracao/catalogo';
import { dataCivil, dataCurta } from '@/oracao/datas';
import { GRUPOS, ordinalF } from '@/oracao/misterios';
import { useOracao } from '@/oracao/OracaoContext';
import { avancar, etapasDaSessao, nomeDaModalidade, posicao, voltar } from '@/oracao/sessao';
import { cores, espaco, raio, texto } from '@/tema/noite';

/**
 * Leitor de terço/coroa, uma oração por vez.
 * Cada "Avançar" ou "Voltar" grava a posição no aparelho na hora:
 * pode sair no meio de uma dezena e voltar à mesma conta.
 */
export default function TelaRezando() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const devocao = devocaoPorId(String(id));
  const { sessoes, gravarSessao } = useOracao();
  const sessao = devocao ? sessoes[devocao.id] : undefined;
  const etapas = useMemo(() => (sessao ? etapasDaSessao(sessao) : []), [sessao]);
  const [terminouAgora, setTerminouAgora] = useState(false);

  const titulo = devocao?.titulo ?? 'Rezar';

  if (!devocao || !sessao || (sessao.concluida && !terminouAgora)) {
    return (
      <View style={styles.fundo}>
        <Stack.Screen options={{ title: titulo }} />
        <View style={styles.conteudo}>
          <Text style={texto.corpo}>Não há oração em andamento aqui.</Text>
          <Botao titulo="Ir para Rezar" variante="principal" onPress={() => router.navigate('/oracao')} testID="ir-rezar" />
        </View>
      </View>
    );
  }

  if (sessao.concluida) {
    return (
      <View style={styles.fundo}>
        <Stack.Screen options={{ title: titulo }} />
        <View style={styles.conteudo} testID="sessao-concluida">
          <Text style={texto.titulo} accessibilityRole="header" accessibilityLiveRegion="polite">
            Amém.
          </Text>
          <Text style={texto.corpo}>
            Você concluiu {sessao.modalidade === 'rosario' ? 'o rosário completo' : `o ${devocao.titulo}`}.
          </Text>
          <Botao titulo="Voltar para Rezar" variante="principal" onPress={() => router.navigate('/oracao')} testID="voltar-rezar" />
        </View>
      </View>
    );
  }

  const i = posicao(sessao, etapas);
  const etapa = etapas[i];
  if (!etapa) return null;
  const ultima = i === etapas.length - 1;
  const proxima = etapas[i + 1];
  const hoje = dataCivil(new Date());

  // Terço "de hoje" começado em outro dia: diz de que dia é, para não confundir com o grupo de hoje.
  const modalidade =
    sessao.modalidade === 'hoje' && sessao.dataInicio && sessao.dataInicio !== hoje
      ? `Terço do dia ${dataCurta(sessao.dataInicio)}`
      : nomeDaModalidade(sessao);
  const cabecalho =
    sessao.roteiro === 'santo-terco'
      ? sessao.modalidade === 'rosario'
        ? modalidade
        : `${modalidade} · ${GRUPOS[sessao.grupos[0] ?? 'gloriosos'].nome}`
      : devocao.titulo;

  const rotuloDezena = sessao.roteiro === 'coroa-franciscana' ? 'alegria' : 'dezena';
  const local =
    etapa.secao === 'abertura'
      ? 'Orações iniciais'
      : etapa.secao === 'encerramento'
        ? 'Encerramento'
        : etapa.dezena
          ? `${ordinalF(etapa.dezena.numero)} ${rotuloDezena} de ${etapa.dezena.total} · ${etapa.dezena.nomeDoGrupo}`
          : '';

  function mover(direcao: 'avancar' | 'voltar') {
    if (!sessao) return;
    const nova = direcao === 'avancar' ? avancar(sessao, etapas, new Date()) : voltar(sessao, etapas, new Date());
    if (nova.concluida) setTerminouAgora(true);
    gravarSessao(nova);
  }

  return (
    <View style={styles.fundo}>
      <Stack.Screen options={{ title: titulo }} />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.modalidade} testID="modalidade">
          {cabecalho}
        </Text>
        {sessao.dataInicio && sessao.dataInicio !== hoje && (
          <Text style={styles.aviso}>Começado em {dataCurta(sessao.dataInicio)}. Os mistérios continuam os mesmos.</Text>
        )}
        <Text style={styles.local} testID="local">
          {local}
        </Text>

        {etapa.dezena?.conta !== undefined && (
          <View
            style={styles.contas}
            accessible
            accessibilityLabel={`Conta ${etapa.dezena.conta} de ${etapa.dezena.totalContas}`}
            testID="contas"
          >
            {Array.from({ length: etapa.dezena.totalContas }, (_, k) => (
              <View
                key={k}
                style={[
                  styles.conta,
                  k + 1 < (etapa.dezena?.conta ?? 0) && styles.contaRezada,
                  k + 1 === etapa.dezena?.conta && styles.contaAtual,
                ]}
              />
            ))}
          </View>
        )}

        <View style={styles.cartao} accessibilityLiveRegion="polite">
          <Text style={styles.tituloEtapa} accessibilityRole="header" testID="titulo-etapa">
            {etapa.titulo}
          </Text>
          {etapa.opcional && (
            <Text style={styles.opcional}>Opcional: pode pular tocando em Avançar.</Text>
          )}
          <Text style={[texto.corpo, etapa.tipo === 'anuncio' && styles.anuncio]} selectable testID="texto-etapa">
            {etapa.texto}
          </Text>
        </View>

        <Text style={styles.aviso}>Seu lugar fica salvo a cada passo.</Text>
      </ScrollView>

      <View style={styles.rodape}>
        <View style={styles.botaoMetade}>
          <Botao
            titulo="Voltar"
            onPress={() => mover('voltar')}
            desativado={i === 0}
            dica="Oração anterior"
            testID="voltar-etapa"
          />
        </View>
        <View style={styles.botaoMetade}>
          <Botao
            titulo={ultima ? 'Concluir' : 'Avançar'}
            variante="principal"
            onPress={() => mover('avancar')}
            dica={proxima ? `Próxima: ${proxima.titulo}` : 'Termina e marca como concluído'}
            testID="avancar-etapa"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.parede },
  conteudo: { padding: espaco.l, gap: espaco.m },
  modalidade: { fontSize: 16, fontWeight: '600', color: cores.ouro },
  local: { ...texto.subtitulo },
  aviso: { fontSize: 14, color: cores.marfimSuave },
  contas: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.s, paddingVertical: espaco.xs },
  conta: { width: 16, height: 16, borderRadius: 8, borderWidth: 1.5, borderColor: cores.ouro },
  contaRezada: { backgroundColor: cores.ouro },
  contaAtual: { borderWidth: 4, borderColor: cores.marfim, transform: [{ scale: 1.25 }] },
  cartao: {
    gap: espaco.m,
    padding: espaco.l,
    borderRadius: raio.l,
    backgroundColor: cores.nicho,
    borderWidth: 1,
    borderColor: 'rgba(217, 180, 90, 0.45)',
  },
  tituloEtapa: { ...texto.titulo, fontSize: 24 },
  opcional: { fontSize: 15, fontStyle: 'italic', color: cores.ouro },
  anuncio: { fontSize: 20, lineHeight: 30, fontWeight: '600' },
  rodape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.m,
    padding: espaco.l,
    borderTopWidth: 1,
    borderTopColor: 'rgba(217, 180, 90, 0.35)',
    backgroundColor: cores.nicho,
  },
  botaoMetade: { flexGrow: 1, flexBasis: 140 },
});
