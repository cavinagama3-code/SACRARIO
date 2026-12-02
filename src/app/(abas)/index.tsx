import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Botao } from '@/componentes/Botao';
import { ListaDestinos } from '@/componentes/ListaDestinos';
import { dataPorExtenso } from '@/dominio/data';
import { destinoDoObjeto } from '@/navegacao/destinos';
import { useAbrirDestino } from '@/navegacao/useNavegarDestino';
import { CenaOratorio } from '@/oratorio/CenaOratorio';
import { escalaDaCena } from '@/oratorio/layoutCena';
import { usePreferencias } from '@/preferencias/PreferenciasContext';
import { cores, espaco, texto } from '@/tema/noite';

/** Tela inicial: o oratório, em cena ilustrada ou em lista. */
export default function TelaOratorio() {
  const { width, height } = useWindowDimensions();
  const { modoExibicao, escolherModo, santo } = usePreferencias();
  const abrir = useAbrirDestino();

  // A cena ocupa a largura útil (16 dp de cada lado) e no máximo ~60% da altura.
  const s = escalaDaCena(width - espaco.l * 2, height * 0.6);

  return (
    <SafeAreaView style={styles.fundo} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.cabecalho}>
          <Text style={texto.titulo} accessibilityRole="header">
            Que bom ter você aqui
          </Text>
          <Text style={texto.subtitulo}>{dataPorExtenso(new Date())}</Text>
        </View>

        {modoExibicao === 'cena' ? (
          <>
            <View style={styles.cena}>
              <CenaOratorio s={s} santo={santo} onTocarObjeto={(objeto) => abrir(destinoDoObjeto(objeto).id)} />
            </View>
            <Text style={styles.dica}>Toque no terço, na Bíblia ou no caderno.</Text>
            <Botao
              titulo="Ver em lista"
              dica="Mostra os mesmos caminhos do oratório em uma lista"
              onPress={() => escolherModo('lista')}
              testID="alternar-lista"
            />
          </>
        ) : (
          <>
            <ListaDestinos onAbrir={abrir} />
            <Botao
              titulo="Ver oratório ilustrado"
              dica="Mostra a cena do oratório com os objetos"
              onPress={() => escolherModo('cena')}
              testID="alternar-cena"
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.parede },
  conteudo: { padding: espaco.l, gap: espaco.l, alignItems: 'stretch' },
  cabecalho: { gap: espaco.xs, paddingTop: espaco.s },
  cena: { alignItems: 'center' },
  dica: { ...texto.subtitulo, textAlign: 'center' },
});
