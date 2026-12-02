# Progresso

## Último resultado verificado — 02/12/2026 (Marco A)

**Automatizado (passou):**
- `npx tsc --noEmit`: sem erros.
- `npx jest`: 4 suítes, 24 testes. Cobrem: áreas de toque ≥ 48 dp na menor cena, sem sobreposição,
  dentro da cena; ordem de foco; escala da cena; objeto → destino; paridade cena/lista; cada rota tem arquivo;
  contraste AA do tema Noite; data por extenso; regra de modo lista sugerido.
- `npx expo-doctor`: 20/20 verificações.

**Navegador (web, viewport 375×812 e 320×640):**
- Cena renderiza com portas, moldura, brasão, Nossa Senhora, flores, Bíblia, caderno e terço.
- Toque no desenho de cada objeto abriu Terço guiado, Liturgia do dia e Plano do dia.
- Voltar pelo botão "Voltar ao oratório", pela seta do cabeçalho e pelo voltar do navegador.
- Percurso repetido pela lista; Configurações troca cena/lista; aba Oração lista Terço e Liturgia.
- Sem erros no console.

**Ainda não verificado (depende do seu aparelho):**
- Abrir no Android pelo Expo Go e tocar os objetos com o dedo.
- TalkBack: rótulos ("Bíblia", "Caderno", "Terço" + dica "Abre ...") e ordem de foco.
- Fonte do sistema em 200%: a lista deve aparecer sozinha e os textos devem caber.
- Rótulo da aba "Configurações": na web aparece cortado; no Android deve encolher para caber.
- Modo avião: **não se aplica ainda**. No Expo Go o código vem do computador; o teste offline real
  exige a versão instalável (Marco E). Nada no Marco A usa internet.
- Nenhum emulador Android foi usado (Android SDK não está instalado neste computador).

## Problemas conhecidos

- Preferência cena/lista volta ao padrão ao fechar o app (persistência entra no Marco B).
- Na web, o `react-native-web` sempre diz que há leitor de tela ativo; por isso a detecção só roda no aparelho.

## Pendências de conteúdo

Ver "Conteúdo e direitos" em [ESCOPO_V1.md](ESCOPO_V1.md).

## Próxima tarefa concreta

Marco B, tarefa B1 (ver [TAREFAS.md](TAREFAS.md)): escolher o santo de devoção entre três opções
locais, salvar com `expo-sqlite` (migração versão 1) e mostrar na cena; aceite após fechar e reabrir.
