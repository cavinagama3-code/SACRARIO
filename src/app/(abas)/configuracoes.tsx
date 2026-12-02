import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ModoExibicao } from '@/preferencias/modoExibicao';
import { usePreferencias } from '@/preferencias/PreferenciasContext';
import { ALVO_MINIMO, cores, espaco, raio, texto } from '@/tema/noite';

const OPCOES: { modo: ModoExibicao; titulo: string; descricao: string }[] = [
  { modo: 'cena', titulo: 'Oratório ilustrado', descricao: 'Toque nos objetos do oratório' },
  { modo: 'lista', titulo: 'Lista', descricao: 'Os mesmos caminhos, em botões grandes' },
];

export default function TelaConfiguracoes() {
  const { modoExibicao, modoEscolhido, escolherModo } = usePreferencias();
  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo}>
      <Text style={styles.secao} accessibilityRole="header">
        Como mostrar o oratório
      </Text>
      <View accessibilityRole="radiogroup" style={styles.grupo}>
        {OPCOES.map((op) => {
          const marcado = modoExibicao === op.modo;
          return (
            <Pressable
              key={op.modo}
              testID={`opcao-${op.modo}`}
              accessibilityRole="radio"
              accessibilityState={{ checked: marcado }}
              accessibilityLabel={op.titulo}
              accessibilityHint={op.descricao}
              onPress={() => escolherModo(op.modo)}
              style={({ pressed }) => [styles.opcao, marcado && styles.opcaoMarcada, pressed && styles.pressionado]}
            >
              <View style={[styles.radio, marcado && styles.radioMarcado]}>
                {marcado && <View style={styles.radioPonto} />}
              </View>
              <View style={styles.textos}>
                <Text style={texto.rotulo}>{op.titulo}</Text>
                <Text style={styles.descricao}>{op.descricao}</Text>
              </View>
            </Pressable>
          );
        })}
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
  opcao: {
    minHeight: ALVO_MINIMO + 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.m,
    padding: espaco.m,
    borderRadius: raio.m,
    backgroundColor: cores.nicho,
    borderWidth: 1,
    borderColor: 'rgba(217, 180, 90, 0.3)',
  },
  opcaoMarcada: { borderColor: cores.ouro, borderWidth: 2 },
  pressionado: { backgroundColor: 'rgba(217, 180, 90, 0.18)' },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: cores.marfimSuave,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioMarcado: { borderColor: cores.ouro },
  radioPonto: { width: 12, height: 12, borderRadius: 6, backgroundColor: cores.ouro },
  textos: { flex: 1, gap: 2 },
  descricao: { fontSize: 15, color: cores.marfimSuave },
  nota: { fontSize: 15, lineHeight: 22, color: cores.marfimSuave },
});
