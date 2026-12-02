/**
 * Arte provisória do oratório, feita só com Views (sem imagens).
 * Cada desenho recebe a escala `s` e usa coordenadas relativas ao próprio
 * retângulo definido em layoutCena.ts. Para trocar a arte depois, basta
 * substituir o conteúdo destes componentes mantendo o mesmo retângulo.
 */
import { View, type ViewStyle } from 'react-native';
import { cores } from '@/tema/noite';

type Props = { s: number };

/** Atalho: posiciona uma peça em unidades da cena, relativa ao desenho. */
function peca(s: number, x: number, y: number, largura: number, altura: number, estilo: ViewStyle): ViewStyle {
  return { position: 'absolute', left: x * s, top: y * s, width: largura * s, height: altura * s, ...estilo };
}

function circulo(s: number, cx: number, cy: number, diametro: number, cor: string): ViewStyle {
  return peca(s, cx - diametro / 2, cy - diametro / 2, diametro, diametro, {
    backgroundColor: cor,
    borderRadius: (diametro * s) / 2,
  });
}

/** Triângulo com a ponta para cima, feito com bordas transparentes. */
function triangulo(s: number, x: number, y: number, base: number, altura: number, cor: string): ViewStyle {
  return {
    position: 'absolute',
    left: x * s,
    top: y * s,
    width: 0,
    height: 0,
    borderLeftWidth: (base / 2) * s,
    borderRightWidth: (base / 2) * s,
    borderBottomWidth: altura * s,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: cor,
  };
}

// ---------- Objetos com função ----------

export function Biblia({ s }: Props) {
  return (
    <View style={{ width: 46 * s, height: 46 * s }}>
      <View style={peca(s, 0, 0, 46, 46, { backgroundColor: cores.capaBiblia, borderRadius: 3 * s })} />
      <View style={peca(s, 0, 0, 7, 46, { backgroundColor: '#4A141A', borderRadius: 3 * s })} />
      <View style={peca(s, 42, 2, 3, 42, { backgroundColor: cores.linho })} />
      <View style={peca(s, 24, 8, 4, 28, { backgroundColor: cores.ouro })} />
      <View style={peca(s, 18, 15, 16, 4, { backgroundColor: cores.ouro })} />
    </View>
  );
}

export function Caderno({ s }: Props) {
  const espiral = [6, 13, 20, 27, 34, 41];
  return (
    <View style={{ width: 46 * s, height: 46 * s }}>
      <View style={peca(s, 3, 0, 43, 46, { backgroundColor: cores.capaCaderno, borderRadius: 3 * s })} />
      <View style={peca(s, 12, 9, 20, 9, { backgroundColor: cores.linho, borderRadius: 1.5 * s })} />
      <View style={peca(s, 36, 0, 3, 46, { backgroundColor: '#22382A' })} />
      <View style={peca(s, 22, 40, 4, 10, { backgroundColor: cores.ouro })} />
      {espiral.map((y) => (
        <View
          key={y}
          style={peca(s, 0, y - 2, 7, 4, {
            borderWidth: 1.2 * s,
            borderColor: cores.marfim,
            borderRadius: 2 * s,
          })}
        />
      ))}
    </View>
  );
}

export function Terco({ s }: Props) {
  const total = 30;
  const contas = Array.from({ length: total }, (_, i) => {
    const angulo = (i / total) * Math.PI * 2 + Math.PI / 2;
    return {
      cx: 38 + Math.cos(angulo) * 32,
      cy: 17 + Math.sin(angulo) * 12,
      // Contas maiores marcam o início de cada dezena (Pai-Nosso).
      d: i % 6 === 3 ? 7 : 5,
    };
  });
  return (
    <View style={{ width: 76 * s, height: 50 * s }}>
      {contas.map((c, i) => (
        <View key={i} style={circulo(s, c.cx, c.cy, c.d, cores.contaTerco)} />
      ))}
      <View style={circulo(s, 38, 30, 6, cores.ouro)} />
      <View style={circulo(s, 38, 35.5, 4.5, cores.contaTerco)} />
      <View style={peca(s, 36.5, 38, 3, 12, { backgroundColor: cores.contaTerco })} />
      <View style={peca(s, 33, 41, 10, 2.6, { backgroundColor: cores.contaTerco })} />
    </View>
  );
}

// ---------- Decoração ----------

export function Brasao({ s }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: cores.ouro, borderRadius: 12 * s }}>
      <View style={peca(s, 10.5, 5, 3, 14, { backgroundColor: cores.nicho })} />
      <View style={peca(s, 6.5, 9, 11, 3, { backgroundColor: cores.nicho })} />
    </View>
  );
}

/** Imagem de Nossa Senhora, sugerida por padrão no nicho (v0.3, confirmação 1). */
export function NossaSenhora({ s }: Props) {
  return (
    <View style={{ flex: 1 }}>
      <View
        style={peca(s, 7, 0, 30, 30, {
          borderWidth: 2 * s,
          borderColor: cores.ouro,
          borderRadius: 15 * s,
        })}
      />
      <View style={triangulo(s, 0, 24, 44, 100, cores.manto)} />
      <View style={triangulo(s, 12, 46, 20, 78, cores.veu)} />
      <View style={circulo(s, 22, 17, 24, cores.manto)} />
      <View style={circulo(s, 22, 18, 14, cores.pele)} />
      <View style={circulo(s, 22, 52, 7, cores.pele)} />
    </View>
  );
}

/** Nossa Senhora Aparecida: coroa, rosto moreno e manto triangular com borda dourada. */
export function Aparecida({ s }: Props) {
  return (
    <View style={{ flex: 1 }}>
      <View style={triangulo(s, 0, 14, 44, 110, cores.ouro)} />
      <View style={triangulo(s, 3, 21, 38, 103, cores.mantoAparecida)} />
      <View style={circulo(s, 22, 21, 12, cores.peleMorena)} />
      <View style={circulo(s, 22, 46, 6, cores.peleMorena)} />
      <View style={peca(s, 13, 6, 18, 7, { backgroundColor: cores.ouro, borderRadius: 1.5 * s })} />
      <View style={triangulo(s, 12, 0, 6, 7, cores.ouro)} />
      <View style={triangulo(s, 19, 0, 6, 7, cores.ouro)} />
      <View style={triangulo(s, 26, 0, 6, 7, cores.ouro)} />
    </View>
  );
}

/** São José: manto marrom sobre túnica verde, barba e o lírio. */
export function SaoJose({ s }: Props) {
  return (
    <View style={{ flex: 1 }}>
      <View
        style={peca(s, 7, 0, 30, 30, {
          borderWidth: 2 * s,
          borderColor: cores.ouro,
          borderRadius: 15 * s,
        })}
      />
      <View style={triangulo(s, 0, 24, 44, 100, cores.mantoJose)} />
      <View style={triangulo(s, 13, 46, 18, 78, cores.tunicaJose)} />
      <View style={circulo(s, 22, 19, 19, cores.cabeloJose)} />
      <View style={circulo(s, 22, 16, 12, cores.pele)} />
      <View style={peca(s, 34, 30, 2, 38, { backgroundColor: cores.folha })} />
      <View style={circulo(s, 35, 28, 7, cores.linho)} />
      <View style={circulo(s, 31, 33, 6, cores.linho)} />
      <View style={circulo(s, 39, 33, 6, cores.linho)} />
      <View style={circulo(s, 34, 62, 6, cores.pele)} />
    </View>
  );
}

export function Flores({ s }: Props) {
  return (
    <View style={{ flex: 1 }}>
      <View style={peca(s, 15, 10, 2, 22, { backgroundColor: cores.folha })} />
      <View style={peca(s, 8, 14, 2, 18, { backgroundColor: cores.folha, transform: [{ rotate: '-15deg' }] })} />
      <View style={peca(s, 22, 14, 2, 18, { backgroundColor: cores.folha, transform: [{ rotate: '15deg' }] })} />
      <View style={circulo(s, 8, 12, 11, cores.flor)} />
      <View style={circulo(s, 16, 6, 12, cores.linho)} />
      <View style={circulo(s, 24, 12, 11, cores.flor)} />
      <View style={peca(s, 8, 30, 16, 18, { backgroundColor: cores.ouro, borderBottomLeftRadius: 4 * s, borderBottomRightRadius: 4 * s })} />
    </View>
  );
}
