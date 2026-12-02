import { ScrollView, StyleSheet, Text } from 'react-native';
import { ListaDestinos } from '@/componentes/ListaDestinos';
import { useAbrirDestino } from '@/navegacao/useNavegarDestino';
import { cores, espaco, texto } from '@/tema/noite';

/** Área Oração: práticas disponíveis. Mais orações entram no Marco C. */
export default function TelaOracao() {
  const abrir = useAbrirDestino();
  return (
    <ScrollView style={styles.fundo} contentContainerStyle={styles.conteudo}>
      <Text style={texto.corpo}>Escolha como quer rezar agora.</Text>
      <ListaDestinos onAbrir={abrir} ids={['terco', 'liturgia']} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.parede },
  conteudo: { padding: espaco.l, gap: espaco.l },
});
