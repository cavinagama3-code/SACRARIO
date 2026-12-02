import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ALVO_MINIMO, cores, espaco, raio, texto } from '@/tema/noite';

type Props = {
  titulo: string;
  descricao: string;
  marcado: boolean;
  onPress: () => void;
  testID?: string;
};

/** Uma opção de escolha única. Use dentro de uma View com accessibilityRole="radiogroup". */
export function OpcaoRadio({ titulo, descricao, marcado, onPress, testID }: Props) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="radio"
      accessibilityState={{ checked: marcado }}
      aria-checked={marcado}
      accessibilityLabel={titulo}
      accessibilityHint={descricao}
      onPress={onPress}
      style={({ pressed }) => [styles.opcao, marcado && styles.opcaoMarcada, pressed && styles.pressionado]}
    >
      <View style={[styles.radio, marcado && styles.radioMarcado]}>
        {marcado && <View style={styles.radioPonto} />}
      </View>
      <View style={styles.textos}>
        <Text style={texto.rotulo}>{titulo}</Text>
        <Text style={styles.descricao}>{descricao}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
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
  // A marcação não depende só da cor: há também o ponto dentro do círculo e a borda mais grossa.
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
});
