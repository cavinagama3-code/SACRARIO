# Progresso

## Último resultado verificado — 02/12/2026 (Marco B, tarefa B1)

**Mudança:** escolha do santo de devoção entre três opções, salva no aparelho.
- Persistência local com `expo-sqlite` (banco `sacrario.db`, migração versão 1 cria a tabela `preferencias`).
  Cada migração roda uma vez, em transação, e grava `PRAGMA user_version`.
- No navegador, a mesma interface usa `localStorage` (`src/persistencia/armazenamento.web.ts`), só para testes.
- Configurações → "Santo de devoção": Nossa Senhora (padrão), Nossa Senhora Aparecida, São José.
- A cena mostra o santo escolhido; valor salvo desconhecido volta ao padrão.

**Automatizado (passou):**
- `npx tsc --noEmit`: sem erros.
- `npx jest`: 6 suítes, 40 testes. Novos: migrações (banco novo, reabertura sem reaplicar, atualização
  que preserva dados, banco mais novo que o app, ordem inválida, nada de DROP/DELETE) e repositório
  (padrão na primeira abertura, salvar e ler de novo, valor desconhecido → padrão, nome da chave estável).
- `npx expo-doctor`: 20/20.

**Navegador (web, 375×812):**
- Escolher Aparecida em Configurações grava a escolha; o Oratório mostra Aparecida.
- Recarregar a página inteira mantém Aparecida; o mesmo com São José.
- Valor salvo inválido → Nossa Senhora, sem erro.
- Leitor de tela: as opções são "radio" com marcação (aria-checked) correta.
- Terço, Bíblia e caderno continuam abrindo seus destinos.

**Ainda não verificado (depende do seu aparelho):**
- SQLite no Android: escolher um santo, fechar o app por completo e reabrir.
- Aceite do Marco A no Android (toque nos objetos, lista, TalkBack, fonte 200%).
- Modo avião: só com a versão instalável (Marco E).

## Problemas conhecidos

- Modo cena/lista ainda volta ao padrão ao fechar o app (tarefa B2).
- Na web, o `react-native-web` sempre diz que há leitor de tela ativo; a detecção só roda no aparelho.
- Na web, `localStorage` substitui o SQLite: testar persistência real só no Android.

## Pendências de conteúdo

Ver "Conteúdo e direitos" em [ESCOPO_V1.md](ESCOPO_V1.md) (inclui revisão das imagens dos santos).

## Próxima tarefa concreta

Marco B, **B2**: salvar o modo cena/lista na tabela `preferencias` (chave `modoExibicao`), mantendo a
sugestão automática (lista com leitor de tela ou fonte grande) enquanto a pessoa não escolher.
Aceite: escolher "Lista", fechar e reabrir o app, e a lista continuar.
