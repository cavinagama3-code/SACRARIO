import { StyleSheet, View } from 'react-native';
import { DESTINOS, ORDEM_DESTINOS, type DestinoId } from '@/navegacao/destinos';
import { espaco } from '@/tema/noite';
import { ItemDestino } from './ItemDestino';

type Props = { onAbrir: (id: DestinoId) => void; ids?: readonly DestinoId[] };

/** Alternativa em lista à cena: mesmos destinos, mesmas rotas. */
export function ListaDestinos({ onAbrir, ids = ORDEM_DESTINOS }: Props) {
  return (
    <View style={styles.lista} accessibilityRole="list">
      {ids.map((id) => (
        <ItemDestino key={id} destino={DESTINOS[id]} onPress={() => onAbrir(id)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ lista: { gap: espaco.m } });
