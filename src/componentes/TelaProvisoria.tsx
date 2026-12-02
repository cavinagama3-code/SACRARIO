import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useVoltarAoOratorio } from '@/navegacao/useNavegarDestino';
import { cores, espaco, raio, texto } from '@/tema/noite';
import { Botao } from './Botao';

type Props = {
  titulo: string;
  /** O que esta tela fará quando estiver pronta. */
  proposito: string;
  /** Em qual marco o conteúdo real entra. */
  quando: string;
};

/** Destino identificado do protótipo: título, aviso claro e caminho de volta. */
export function TelaProvisoria({ titulo, proposito, quando }: Props) {
  const voltar = useVoltarAoOratorio();
  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo}>
      <Text style={texto.titulo} accessibilityRole="header">
        {titulo}
      </Text>
      <Text style={texto.corpo}>{proposito}</Text>
      <View style={styles.aviso}>
        <Text style={styles.avisoTitulo}>Tela de protótipo</Text>
        <Text style={styles.avisoTexto}>{quando}</Text>
      </View>
      <Botao titulo="Voltar ao oratório" onPress={voltar} testID="voltar-oratorio" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.parede },
  conteudo: { padding: espaco.xl, gap: espaco.l },
  aviso: {
    padding: espaco.l,
    gap: espaco.xs,
    borderRadius: raio.m,
    backgroundColor: cores.nicho,
    borderLeftWidth: 4,
    borderLeftColor: cores.ouro,
  },
  avisoTitulo: { fontSize: 16, fontWeight: '700', color: cores.ouro },
  avisoTexto: { fontSize: 16, lineHeight: 24, color: cores.marfim },
});
