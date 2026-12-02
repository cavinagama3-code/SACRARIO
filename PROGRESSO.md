# Progresso

## Último resultado verificado — 02/12/2026 (preparação do teste no Android)

**Mudanças:**
- Versão instalável: eas.json (perfil preview → .apk) e ndroid.package = com.sacrario.app (provisório).
  O build roda na nuvem do Expo com a sua conta; roteiro em [TESTE_ANDROID.md](TESTE_ANDROID.md).
- Novena de São José: sem edição com permissão de redistribuição → entra como "Ler na fonte"
  (Rádio Canção Nova, nove dias) com acompanhamento de dias. Nenhuma novena tem texto no app (D16).
- Seis orações sem fonte: fontes mais próximas registradas; São Miguel e Descanso eterno alinhados à fonte;
  Oferecimento do dia: mantida a forma tradicional (D17). Alma de Cristo e refeições: redação do Opus Dei,
  em "Ler na fonte" (D18), mesmos ids de devoção. Orações rezáveis offline: 25.
- Supabase continua pausado.

**Automatizado (passou):** 	sc sem erros; jest 11 suítes, 98 testes (novos: São José "dia 4 de 9" após
reabrir; nenhuma novena com texto no app; busca "novena sao jose"); expo-doctor 20/20.

**Ainda não verificado (depende do seu aparelho):** gerar o APK (exige seu login no Expo), instalar,
modo avião, retomada na 6ª Ave-Maria após fechar o app, novena em modo avião, TalkBack e fonte 200%.
## Resultado anterior — 02/12/2026 (aba Rezar)

**Mudança:** o terço do oratório abre a aba **Rezar** (antes "Oração"), com:
- Terço de hoje pela data civil local; outros mistérios; rosário completo (20 dezenas).
- Leitor de terço uma oração por vez, com contas da dezena; posição salva a cada "Avançar"/"Voltar".
- "Continuar rezando" (terço e novena ao mesmo tempo, com frase concreta).
- Catálogo empacotado: busca sem acento, categorias, intenções, favoritos; novenas com acompanhamento de dias;
  procedência por versão; "Ler na fonte" para textos de instituições. Ver [CATALOGO.md](CATALOGO.md).
- Migração 2 cria `estado_oracao` (sessões, novenas, favoritos), só no aparelho.
- Supabase: projeto pausado, não foi usado (decisão D14 no escopo).

**Automatizado (passou):**
- `npx tsc --noEmit`: sem erros.
- `npx jest`: 11 suítes, 95 testes, rodando no fuso de Brasília (`jest.globalSetup.js`). Novos:
  - os 7 dias da semana; 02/12/2026 → gloriosos; 23h30 de quarta no Brasil (já quinta em UTC) → gloriosos;
  - virada da meia-noite com a tela aberta e volta do segundo plano (relógio de teste);
  - terça à noite → quarta: "Terço de hoje" = gloriosos, sessão continua nos dolorosos na conta 6;
  - 10ª Ave-Maria, fim da dezena, troca de grupo no rosário (5ª → 6ª dezena), encerramento após 20 dezenas;
  - Coroa Franciscana (7 dezenas, 72 Ave-Marias, sem Fátima) e Divina Misericórdia;
  - novena: dia 1, dia 9, toque duplo, dias de ausência, reabrir com progresso, dado corrompido;
  - busca ("Terço", "terco", "Terc + cedilha combinante", "Sao Jose", "misericordia", apelidos), filtros e favoritos;
  - integridade do catálogo (ids únicos, rezável só com texto/roteiro, "Ler na fonte" só com https, sem
    declarar aprovação), contagem do relatório;
  - migração 2 preserva o santo salvo na versão 1.
- `npx expo-doctor`: 20/20.

**Navegador (web, 375 e 320 px):**
- Tocar no terço do oratório abre Rezar: "Quarta-feira · Terço de hoje · Mistérios gloriosos".
- Começar o terço, avançar até a Ave-Maria 6 da 1ª dezena, recarregar a página inteira, tocar de novo no terço:
  "Continuar: Mistérios gloriosos · 1ª dezena · próxima conta 6" → abre na Ave-Maria 6 de 10.
- Sessão de terça (dolorosos, 3ª dezena) aberta na quarta: topo mostra gloriosos; continuar mostra dolorosos,
  conta 6, com "Começado em 01/12/2026".
- Rosário completo: confirmação antes de substituir o terço em andamento; 6ª dezena = 1º mistério luminoso;
  encerramento e "Você concluiu o rosário completo".
- Novena do Trabalho: dois cliques seguidos em "Concluir o dia 1" concluem só o dia 1.
- Terço e novena aparecem juntos em "Continuar rezando"; sem rolagem horizontal em 320 px.
- Busca: "Sao Jose" mostra a Oração a São José primeiro; 7 filtros de intenção; 49 itens visíveis.

**Ainda não verificado (depende do seu aparelho):**
- SQLite no Android: sair no meio de uma dezena, tirar o app dos recentes, reabrir, voltar à conta certa.
- TalkBack (rótulos e anúncio da próxima oração) e fonte 200% no leitor e na aba Rezar.
- "Ler na fonte" abrindo o navegador do Android.
- Modo avião de verdade: só com a versão instalável (Marco E). O cálculo do dia e o catálogo não usam rede.
- Virada de meia-noite e volta do segundo plano no aparelho (testadas só com relógio simulado).

## Problemas conhecidos

- Modo cena/lista ainda volta ao padrão ao fechar o app (tarefa B2).
- Na web, o `react-native-web` sempre diz que há leitor de tela ativo; a detecção só roda no aparelho.
- Na web, `localStorage` substitui o SQLite: testar persistência real só no Android.
- Textos de oração em "revisão pendente"; seis rezáveis sem fonte pt-BR registrada (ver CATALOGO.md).

## Pendências de conteúdo

Ver "Conteúdo e direitos" em [ESCOPO_V1.md](ESCOPO_V1.md) e o inventário em [CATALOGO.md](CATALOGO.md).

## Próxima tarefa concreta

Aceite da aba Rezar no Android (roteiro no fim do relatório desta entrega). Depois, Marco B **B2**:
salvar o modo cena/lista na tabela `preferencias` (chave `modoExibicao`).
