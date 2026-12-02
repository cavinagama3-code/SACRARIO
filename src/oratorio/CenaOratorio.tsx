import { Pressable, StyleSheet, View } from 'react-native';
import { destinoDoObjeto } from '@/navegacao/destinos';
import { cores } from '@/tema/noite';
import { Biblia, Brasao, Caderno, Flores, NossaSenhora, Terco } from './desenhos';
import {
  areaDeToque,
  CENA,
  DECORACAO,
  escalar,
  FOLGA_TOQUE,
  ORDEM_OBJETOS,
  type ObjetoTocavel,
} from './layoutCena';

type Props = {
  /** Escala calculada por escalaDaCena(). */
  s: number;
  onTocarObjeto: (objeto: ObjetoTocavel) => void;
};

const DESENHOS: Record<ObjetoTocavel, (p: { s: number }) => React.JSX.Element> = {
  biblia: Biblia,
  caderno: Caderno,
  terco: Terco,
};

/**
 * Cena estática do oratório (Marco A).
 * Camada 1: decoração, escondida do leitor de tela e sem receber toques.
 * Camada 2: objetos tocáveis, cada um um botão com rótulo próprio.
 */
export function CenaOratorio({ s, onTocarObjeto }: Props) {
  const d = DECORACAO;
  return (
    <View
      style={{ width: CENA.largura * s, height: CENA.altura * s }}
      testID="cena-oratorio"
    >
      <View
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
      >
        <View
          style={[
            styles.abs,
            escalar(d.moldura, s),
            {
              backgroundColor: cores.madeira,
              borderTopLeftRadius: 112 * s,
              borderTopRightRadius: 112 * s,
              borderRadius: 6 * s,
              borderWidth: 3 * s,
              borderColor: cores.ouro,
            },
          ]}
        />
        <View
          style={[
            styles.abs,
            escalar(d.friso, s),
            {
              borderTopLeftRadius: 106 * s,
              borderTopRightRadius: 106 * s,
              borderRadius: 4 * s,
              borderWidth: 1 * s,
              borderColor: 'rgba(217, 180, 90, 0.55)',
            },
          ]}
        />
        <View
          style={[
            styles.abs,
            escalar(d.nicho, s),
            {
              backgroundColor: cores.nicho,
              borderTopLeftRadius: 90 * s,
              borderTopRightRadius: 90 * s,
              borderWidth: 1.5 * s,
              borderColor: cores.madeiraEscura,
            },
          ]}
        />
        <View
          style={[
            styles.abs,
            escalar(d.luz, s),
            { backgroundColor: cores.ouro, opacity: 0.13, borderRadius: 64 * s },
          ]}
        />
        <View
          style={[
            styles.abs,
            escalar(d.luzInterna, s),
            { backgroundColor: cores.ouro, opacity: 0.1, borderRadius: 44 * s },
          ]}
        />
        <View style={[styles.abs, escalar(d.brasao, s)]}>
          <Brasao s={s} />
        </View>
        <View style={[styles.abs, escalar(d.santa, s)]}>
          <NossaSenhora s={s} />
        </View>
        <View
          style={[
            styles.abs,
            escalar(d.pedestal, s),
            { backgroundColor: cores.madeiraClara, borderRadius: 2 * s },
          ]}
        />
        <View style={[styles.abs, escalar(d.floresEsquerda, s)]}>
          <Flores s={s} />
        </View>
        <View style={[styles.abs, escalar(d.floresDireita, s)]}>
          <Flores s={s} />
        </View>
        <View
          style={[
            styles.abs,
            escalar(d.mesa, s),
            { backgroundColor: cores.madeiraEscura, borderRadius: 3 * s },
          ]}
        />
        <View
          style={[
            styles.abs,
            escalar(d.toalha, s),
            {
              backgroundColor: cores.linho,
              borderBottomWidth: 3 * s,
              borderBottomColor: cores.ouro,
              borderBottomLeftRadius: 6 * s,
              borderBottomRightRadius: 6 * s,
            },
          ]}
        />
        <View
          style={[
            styles.abs,
            escalar(d.base, s),
            {
              backgroundColor: cores.madeiraEscura,
              borderRadius: 3 * s,
              borderTopWidth: 2 * s,
              borderTopColor: cores.ouro,
            },
          ]}
        />
      </View>

      {ORDEM_OBJETOS.map((objeto) => {
        const destino = destinoDoObjeto(objeto);
        const Desenho = DESENHOS[objeto];
        return (
          <Pressable
            key={objeto}
            testID={`objeto-${objeto}`}
            accessibilityRole="button"
            accessibilityLabel={destino.nomeDoObjeto}
            accessibilityHint={`Abre ${destino.titulo}`}
            onPress={() => onTocarObjeto(objeto)}
            style={({ pressed }) => [
              styles.abs,
              styles.objeto,
              escalar(areaDeToque(objeto), s),
              // A borda de 2 dp entra na folga, para o desenho não sair do lugar.
              { padding: FOLGA_TOQUE * s - 2, borderRadius: 8 * s },
              pressed && styles.objetoPressionado,
            ]}
          >
            <Desenho s={s} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  abs: { position: 'absolute' },
  objeto: { borderWidth: 2, borderColor: 'transparent' },
  objetoPressionado: { borderColor: cores.ouro, backgroundColor: 'rgba(217, 180, 90, 0.22)' },
});
