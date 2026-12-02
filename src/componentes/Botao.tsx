import { Pressable, StyleSheet, Text } from 'react-native';
import { ALVO_MINIMO, cores, espaco, raio } from '@/tema/noite';

type Props = {
  titulo: string;
  onPress: () => void;
  dica?: string;
  testID?: string;
};

/** Botão secundário com contorno dourado. */
export function Botao({ titulo, onPress, dica, testID }: Props) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityHint={dica}
      onPress={onPress}
      style={({ pressed }) => [styles.botao, pressed && styles.pressionado]}
    >
      <Text style={styles.texto}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: ALVO_MINIMO,
    paddingHorizontal: espaco.xl,
    paddingVertical: espaco.s,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.xl,
    borderWidth: 1.5,
    borderColor: cores.ouro,
  },
  pressionado: { backgroundColor: 'rgba(217, 180, 90, 0.18)' },
  texto: { fontSize: 16, fontWeight: '600', color: cores.ouro, textAlign: 'center' },
});
