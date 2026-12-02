import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Botao } from '@/componentes/Botao';
import { NOMES_DIREITOS, NOMES_ESTADO, papelDaFonte, rotuloDisponibilidade } from '@/oracao/apresentacao';
import { devocaoPorId, versaoEmUso, versaoPorId } from '@/oracao/catalogo';
import { dataCurta } from '@/oracao/datas';
import { novenaConcluida, proximoDia } from '@/oracao/novena';
import { useOracao } from '@/oracao/OracaoContext';
import { criarSessao, etapasDaSessao, resumoDaPosicao } from '@/oracao/sessao';
import { NOMES_TIPO, type Devocao, type Versao } from '@/oracao/tipos';
import { cores, espaco, raio, texto } from '@/tema/noite';

/** Página de uma devoção: texto, terço, novena ou link para a fonte, e a procedência. */
export default function TelaDevocao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const devocao = devocaoPorId(String(id));
  const versao = devocao ? versaoEmUso(devocao) : undefined;
  const { favoritos, alternarFavorito } = useOracao();

  if (!devocao || !versao) {
    return (
      <View style={styles.fundo}>
        <Stack.Screen options={{ title: 'Rezar' }} />
        <View style={styles.conteudo}>
          <Text style={texto.corpo}>Este item não está disponível.</Text>
          <Botao titulo="Ir para Rezar" onPress={() => router.navigate('/oracao')} />
        </View>
      </View>
    );
  }
  const fav = favoritos.has(devocao.id);

  return (
    <View style={styles.fundo}>
      <Stack.Screen options={{ title: NOMES_TIPO[devocao.tipo] }} />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={texto.titulo} accessibilityRole="header" testID="titulo-devocao">
          {devocao.titulo}
        </Text>
        {devocao.nomesAlternativos.length > 0 && (
          <Text style={styles.suave}>Também chamado: {devocao.nomesAlternativos.join(', ')}</Text>
        )}
        <Text style={styles.disponibilidade}>{rotuloDisponibilidade(versao)}</Text>
        {devocao.resumo !== '' && <Text style={texto.corpo}>{devocao.resumo}</Text>}

        {versao.texto && (
          <View style={styles.cartao}>
            <Text style={[texto.corpo, styles.textoOracao]} selectable testID="texto-oracao">
              {versao.texto}
            </Text>
          </View>
        )}

        {versao.roteiro && <IniciarRoteiro devocao={devocao} versao={versao} />}
        {versao.novena && <AcompanharNovena devocao={devocao} versao={versao} />}
        {versao.urlLeitura && <LerNaFonte versao={versao} />}

        <Botao
          titulo={fav ? '★ Tirar dos favoritos' : '☆ Favoritar'}
          rotulo={fav ? `Tirar ${devocao.titulo} dos favoritos` : `Favoritar ${devocao.titulo}`}
          onPress={() => alternarFavorito(devocao.id)}
          testID="favoritar"
        />

        <Procedencia versao={versao} />
      </ScrollView>
    </View>
  );
}

function IniciarRoteiro({ devocao, versao }: { devocao: Devocao; versao: Versao }) {
  const { sessoes, gravarSessao } = useOracao();
  const [confirmar, setConfirmar] = useState(false);
  const atual = sessoes[devocao.id];
  const emAndamento = atual && !atual.concluida ? atual : null;

  // O Santo Terço tem a entrada própria no topo da aba Rezar (dia, outros mistérios, rosário).
  if (versao.roteiro === 'santo-terco') {
    return (
      <Botao
        titulo={emAndamento ? 'Continuar o terço' : 'Ir para o Terço de hoje'}
        variante="principal"
        onPress={() => (emAndamento ? router.push(`/rezando/${devocao.id}`) : router.navigate('/oracao'))}
        testID="abrir-terco"
      />
    );
  }

  const comecar = () => {
    gravarSessao(
      criarSessao({ devocaoId: devocao.id, versaoId: versao.id, roteiro: versao.roteiro!, modalidade: 'unica', agora: new Date() }),
    );
    setConfirmar(false);
    router.push(`/rezando/${devocao.id}`);
  };

  return (
    <View style={styles.bloco}>
      {emAndamento ? (
        <>
          <Text style={texto.corpo}>Em andamento: {resumoDaPosicao(emAndamento, etapasDaSessao(emAndamento), devocao.titulo)}</Text>
          <Botao titulo="Continuar" variante="principal" onPress={() => router.push(`/rezando/${devocao.id}`)} testID="continuar-roteiro" />
          {confirmar ? (
            <View style={styles.bloco} accessibilityLiveRegion="polite">
              <Text style={texto.corpo}>Começar de novo apaga o lugar salvo.</Text>
              <Botao titulo="Sim, começar de novo" onPress={comecar} testID="confirmar-recomecar" />
            </View>
          ) : (
            <Botao titulo="Começar de novo" onPress={() => setConfirmar(true)} testID="recomecar-roteiro" />
          )}
        </>
      ) : (
        <Botao titulo="Começar" variante="principal" onPress={comecar} testID="comecar-roteiro" />
      )}
    </View>
  );
}

function AcompanharNovena({ devocao, versao }: { devocao: Devocao; versao: Versao }) {
  const { novenas, comecarNovena, concluirDiaDaNovena } = useOracao();
  const info = versao.novena!;
  const progresso = novenas[devocao.id];
  const [confirmarRecomeco, setConfirmarRecomeco] = useState(false);

  if (!progresso || (confirmarRecomeco && novenaConcluida(progresso, info.totalDias))) {
    return (
      <View style={styles.bloco}>
        <Text style={texto.corpo}>{info.formato}</Text>
        <Text style={styles.suave}>
          Você escolhe quando começar. O app guarda os dias concluídos; se passar dias sem rezar, o progresso continua.
        </Text>
        <Botao
          titulo="Começar a novena"
          variante="principal"
          onPress={() => {
            comecarNovena(devocao.id, versao.id);
            setConfirmarRecomeco(false);
          }}
          testID="comecar-novena"
        />
      </View>
    );
  }

  // Mostra os dias da versão em que a novena começou (mesmo que exista versão mais nova).
  const versaoDaNovena = versaoPorId(devocao, progresso.versaoId) ?? versao;
  const total = versaoDaNovena.novena?.totalDias ?? info.totalDias;
  const titulos = versaoDaNovena.novena?.titulosDosDias;
  const dia = proximoDia(progresso);
  const completa = novenaConcluida(progresso, total);

  return (
    <View style={styles.bloco} testID="progresso-novena">
      <Text style={styles.tituloSecao} accessibilityRole="header">
        {completa ? 'Novena concluída' : `Dia ${dia} de ${total}`}
      </Text>
      {!completa && titulos?.[dia - 1] && <Text style={styles.disponibilidade}>{titulos[dia - 1]}</Text>}
      {!completa && (
        <Text style={styles.suave}>Leia o dia {dia} na fonte e, quando terminar, marque abaixo.</Text>
      )}

      <View style={styles.dias}>
        {Array.from({ length: total }, (_, k) => {
          const feito = progresso.concluidos.find((c) => c.dia === k + 1);
          return (
            <Text key={k} style={[styles.dia, feito && styles.diaFeito]} testID={`dia-${k + 1}`}>
              {feito ? `✓ Dia ${k + 1} · ${dataCurta(feito.em)}` : `Dia ${k + 1}${k + 1 === dia ? ' · próximo' : ''}`}
            </Text>
          );
        })}
      </View>

      {completa ? (
        <Botao titulo="Rezar a novena de novo" onPress={() => setConfirmarRecomeco(true)} testID="recomecar-novena" />
      ) : (
        <Botao
          titulo={`Concluir o dia ${dia}`}
          variante="principal"
          // O dia vai junto: um segundo toque pede o mesmo dia, que já está concluído, e nada muda.
          onPress={() => concluirDiaDaNovena(devocao.id, dia, total)}
          testID="concluir-dia"
        />
      )}
    </View>
  );
}

function LerNaFonte({ versao }: { versao: Versao }) {
  const [erro, setErro] = useState(false);
  const fonte = versao.fontes.find((f) => f.url === versao.urlLeitura) ?? versao.fontes[0];
  const nome = fonte?.instituicao ?? 'da instituição';
  return (
    <View style={styles.bloco}>
      <Botao
        titulo="Ler na fonte ↗"
        rotulo={`Ler na fonte: ${nome}`}
        dica="Abre o site no navegador. Precisa de internet."
        onPress={() => {
          setErro(false);
          Linking.openURL(versao.urlLeitura!).catch(() => setErro(true));
        }}
        testID="ler-na-fonte"
      />
      <Text style={styles.suave}>Abre o site de {nome} fora do app. Precisa de internet.</Text>
      {erro && <Text style={styles.suave}>Não foi possível abrir o link. Confira a conexão.</Text>}
    </View>
  );
}

function Procedencia({ versao }: { versao: Versao }) {
  return (
    <View style={styles.procedencia} testID="procedencia">
      <Text style={styles.tituloSecao} accessibilityRole="header">
        Procedência
      </Text>
      {versao.edicao && <Text style={styles.suave}>Edição: {versao.edicao}</Text>}
      {versao.fontes.length === 0 && <Text style={styles.suave}>Fonte ainda não registrada.</Text>}
      {versao.fontes.map((f) => (
        <Text key={f.url + f.papel} style={styles.suave}>
          {f.instituicao} ({papelDaFonte(f)}, {f.idioma}){f.observacao ? ` · ${f.observacao}` : ''}
          {'\n'}
          {f.url}
        </Text>
      ))}
      <Text style={styles.suave}>{NOMES_DIREITOS[versao.direitos]}.</Text>
      <Text style={styles.suave}>{NOMES_ESTADO[versao.estadoEditorial]}.</Text>
      {versao.observacao && <Text style={styles.suave}>{versao.observacao}</Text>}
      <Text style={styles.suave}>Sem aprovação eclesiástica ou parceria declarada.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.parede },
  conteudo: { padding: espaco.l, gap: espaco.l, paddingBottom: espaco.xxl },
  suave: { fontSize: 15, lineHeight: 22, color: cores.marfimSuave },
  disponibilidade: { fontSize: 16, fontWeight: '600', color: cores.ouro },
  cartao: {
    padding: espaco.l,
    borderRadius: raio.l,
    backgroundColor: cores.nicho,
    borderWidth: 1,
    borderColor: 'rgba(217, 180, 90, 0.45)',
  },
  textoOracao: { fontSize: 19, lineHeight: 30 },
  bloco: { gap: espaco.m },
  tituloSecao: { ...texto.titulo, fontSize: 22 },
  dias: { gap: espaco.xs },
  dia: { fontSize: 16, color: cores.marfimSuave, paddingVertical: 2 },
  diaFeito: { color: cores.marfim, fontWeight: '600' },
  procedencia: {
    gap: espaco.s,
    paddingTop: espaco.l,
    borderTopWidth: 1,
    borderTopColor: 'rgba(217, 180, 90, 0.35)',
  },
});
