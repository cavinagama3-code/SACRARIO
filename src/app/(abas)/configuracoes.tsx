import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { OpcaoRadio } from '@/componentes/OpcaoRadio';
import { ORDEM_SANTOS, SANTOS } from '@/oratorio/santos';
import type { ModoExibicao } from '@/preferencias/modoExibicao';
import { usePreferencias } from '@/preferencias/PreferenciasContext';
import { cores, espaco, texto } from '@/tema/noite';

const OPCOES_MODO: { modo: ModoExibicao; titulo: string; descricao: string }[] = [
  { modo: 'cena', titulo: 'Oratório ilustrado', descricao: 'Toque nos objetos do oratório' },
  { modo: 'lista', titulo: 'Lista', descricao: 'Os mesmos caminhos, em botões grandes' },
];

export default function TelaConfiguracoes() {
  const { modoExibicao, modoEscolhido, escolherModo, santo, escolherSanto } = usePreferencias();
  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo}>
      <Text style={styles.secao} accessibilityRole="header">
        Santo de devoção
      </Text>
      <Text style={styles.nota}>Fica no nicho do seu oratório. A escolha fica salva no aparelho.</Text>
      <View accessibilityRole="radiogroup" style={styles.grupo}>
        {ORDEM_SANTOS.map((id) => (
          <OpcaoRadio
            key={id}
            testID={`opcao-santo-${id}`}
            titulo={SANTOS[id].nome}
            descricao={SANTOS[id].descricao}
            marcado={santo === id}
            onPress={() => escolherSanto(id)}
          />
        ))}
      </View>

      <Text style={styles.secao} accessibilityRole="header">
        Como mostrar o oratório
      </Text>
      <View accessibilityRole="radiogroup" style={styles.grupo}>
        {OPCOES_MODO.map((op) => (
          <OpcaoRadio
            key={op.modo}
            testID={`opcao-${op.modo}`}
            titulo={op.titulo}
            descricao={op.descricao}
            marcado={modoExibicao === op.modo}
            onPress={() => escolherModo(op.modo)}
          />
        ))}
      </View>
      {!modoEscolhido && (
        <Text style={styles.nota}>
          Sem uma escolha sua, a lista aparece sozinha quando o leitor de tela ou uma fonte grande estão ligados.
        </Text>
      )}
      <Text style={styles.nota}>Por enquanto, esta escolha vale até fechar o app.</Text>

      <Text style={styles.secao} accessibilityRole="header">
        Sobre este protótipo
      </Text>
      <Text style={texto.corpo}>
        Sacrário (nome provisório) · versão alpha de desenvolvimento. Os textos e a arte são de demonstração e ainda
        serão revisados.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.parede },
  conteudo: { padding: espaco.l, gap: espaco.m },
  secao: { fontSize: 20, fontWeight: '700', color: cores.ouro, marginTop: espaco.s },
  grupo: { gap: espaco.s },
  nota: { fontSize: 15, lineHeight: 22, color: cores.marfimSuave },
});
