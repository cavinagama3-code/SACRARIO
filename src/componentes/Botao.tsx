import { Pressable, StyleSheet, Text } from 'react-native';
import { ALVO_MINIMO, cores, espaco, raio } from '@/tema/noite';

type Props = {
  titulo: string;
  onPress: () => void;
  dica?: string;
  testID?: string;
  /** principal: fundo dourado (a ação mais importante da tela). Padrão: contorno dourado. */
  variante?: 'principal' | 'secundario';
  desativado?: boolean;
  /** Rótulo para o leitor de tela, quando precisa ser mais completo que o título. */
  rotulo?: string;
};

/** Botão grande (≥ 48 dp). O texto quebra em várias linhas com fonte ampliada. */
export function Botao({ titulo, onPress, dica, testID, variante = 'secundario', desativado = false, rotulo }: Props) {
  const principal = variante === 'principal';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={rotulo ?? titulo}
      accessibilityHint={dica}
      accessibilityState={{ disabled: desativado }}
      aria-disabled={desativado}
      disabled={desativado}
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        principal && styles.principal,
        pressed && (principal ? styles.principalPressionado : styles.pressionado),
        desativado && styles.desativado,
      ]}
    >
      <Text style={[styles.texto, principal && styles.textoPrincipal]}>{titulo}</Text>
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
  principal: { backgroundColor: cores.ouro },
  pressionado: { backgroundColor: 'rgba(217, 180, 90, 0.18)' },
  principalPressionado: { backgroundColor: '#C49F45' },
  desativado: { opacity: 0.45 },
  texto: { fontSize: 16, fontWeight: '600', color: cores.ouro, textAlign: 'center' },
  textoPrincipal: { color: cores.nicho, fontSize: 17 },
});
