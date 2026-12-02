import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Destino } from '@/navegacao/destinos';
import { ALVO_MINIMO, cores, espaco, raio, texto } from '@/tema/noite';

type Props = { destino: Destino; onPress: () => void };

/** Linha grande da lista de destinos (modo lista e aba Oração). */
export function ItemDestino({ destino, onPress }: Props) {
  return (
    <Pressable
      testID={`item-${destino.id}`}
      accessibilityRole="button"
      accessibilityLabel={destino.titulo}
      accessibilityHint={destino.descricao}
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressionado]}
    >
      <View style={styles.textos}>
        <Text style={texto.rotulo}>{destino.titulo}</Text>
        <Text style={styles.descricao}>
          {destino.descricao} · {destino.nomeDoObjeto} no oratório
        </Text>
      </View>
      <Text style={styles.seta} importantForAccessibility="no" accessibilityElementsHidden>
        ›
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    minHeight: ALVO_MINIMO + 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.m,
    paddingHorizontal: espaco.l,
    paddingVertical: espaco.m,
    borderRadius: raio.m,
    backgroundColor: cores.nicho,
    borderWidth: 1,
    borderColor: 'rgba(217, 180, 90, 0.45)',
  },
  pressionado: { backgroundColor: 'rgba(217, 180, 90, 0.18)', borderColor: cores.ouro },
  textos: { flex: 1, gap: 2 },
  descricao: { fontSize: 15, color: cores.marfimSuave },
  seta: { fontSize: 28, color: cores.ouro },
});
