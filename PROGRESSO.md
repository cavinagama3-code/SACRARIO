# Progresso

## Último resultado verificado — 02/12/2026 (Marco A, oratório sem portas)

**Mudança:** retiradas as portas do oratório (decisão D8 em [ESCOPO_V1.md](ESCOPO_V1.md)).
As portas eram duas camadas decorativas, sem gesto, animação, som, vibração, estado ou dado salvo.
A cena foi recomposta: moldura em arco ocupando a largura toda, filete dourado, halo duplo de luz
atrás de Nossa Senhora e base de madeira. Destinos e lista não mudaram.

**Automatizado (passou):**
- `npx tsc --noEmit`: sem erros.
- `npx jest`: 4 suítes, 28 testes. Novos: decoração inteira dentro da cena; objetos dentro da moldura;
  cena sem peças de porta; composição centrada. Mantidos: alvos ≥ 48 dp, sem sobreposição, ordem de foco,
  objeto → destino, paridade cena/lista, contraste AA.
- `npx expo-doctor`: 20/20.

**Navegador (web, 375×812 e 320×640):**
- Ao abrir, a cena aparece completa; o primeiro toque no terço abriu Terço guiado.
- Voltar; Bíblia → Liturgia do dia; voltar; caderno → Plano do dia.
- Varredura de toque a cada 4 px na cena: só Bíblia, Caderno e Terço respondem; a camada decorativa
  tem `pointer-events: none`.
- Árvore de acessibilidade: só título, data, os três objetos, a dica, "Ver em lista" e as abas.
- 320 px: sem rolagem horizontal; alvos 60×60 (Bíblia, caderno) e 91×64 (terço).
- Lista: Terço, Liturgia e Plano abrem as mesmas rotas e voltam ao oratório.

**Ainda não verificado (depende do seu aparelho):**
- Aceite no Android pelo Expo Go com a nova composição.
- TalkBack: deve anunciar só "Bíblia", "Caderno", "Terço" (com a dica "Abre ...") na cena, sem
  parar em moldura, flores ou santa.
- Fonte do sistema em 200%: a lista deve aparecer sozinha.
- Rótulo da aba "Configurações" em telas de 360 dp.
- Modo avião: só com a versão instalável (Marco E).

## Problemas conhecidos

- Preferência cena/lista volta ao padrão ao fechar o app (persistência entra no Marco B).
- Na web, o `react-native-web` sempre diz que há leitor de tela ativo; a detecção só roda no aparelho.

## Pendências de conteúdo

Ver "Conteúdo e direitos" em [ESCOPO_V1.md](ESCOPO_V1.md).

## Próxima tarefa concreta

1. Aceite do Marco A no seu Android (roteiro no README e na resposta desta sessão).
2. Depois do aceite: Marco B, tarefa B1 (ver [TAREFAS.md](TAREFAS.md)) — escolher o santo de devoção
   entre três opções locais, salvar com `expo-sqlite` (migração versão 1) e mostrar na cena.
