import { Pressable, StyleSheet, Text } from 'react-native';
import { ALVO_MINIMO, cores, espaco, raio } from '@/tema/noite';

type Props = {
  titulo: string;
  marcado: boolean;
  onPress: () => void;
  testID?: string;
};

/**
 * Botão de filtro que liga e desliga.
 * Marcado: fundo dourado E um sinal "✓" antes do nome (não depende só da cor).
 */
export function Filtro({ titulo, marcado, onPress, testID }: Props) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ selected: marcado }}
      aria-pressed={marcado}
      onPress={onPress}
      style={({ pressed }) => [styles.filtro, marcado && styles.marcado, pressed && styles.pressionado]}
    >
      <Text style={[styles.texto, marcado && styles.textoMarcado]}>
        {marcado ? '✓ ' : ''}
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  filtro: {
    minHeight: ALVO_MINIMO,
    paddingHorizontal: espaco.l,
    justifyContent: 'center',
    borderRadius: raio.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(217, 180, 90, 0.6)',
  },
  marcado: { backgroundColor: cores.ouro, borderColor: cores.ouro },
  pressionado: { opacity: 0.8 },
  texto: { fontSize: 15, fontWeight: '600', color: cores.marfim },
  textoMarcado: { color: cores.nicho },
});
