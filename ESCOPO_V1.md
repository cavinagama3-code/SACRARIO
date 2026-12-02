# Escopo do alpha (v1)

Referências: *Sacrário – Especificação Técnica e Funcional v0.3* (produto, visual, regras) e
*Planejamento Do Aplicativo* (ordem solo, sprints 0 a 5). O "P0" da v0.3 é maior que este alpha.

## Percurso que o alpha precisa completar

Abrir o oratório → escolher uma oração ou o terço → rezar → consultar o plano do dia.
Sem pontos, placares, contadores de dias perdidos ou mensagens de culpa.

## Entra no alpha

| Marco | Sprint | Entrega |
|---|---|---|
| A | 0–1 | Base executável, cena estática com terço, Bíblia e caderno tocáveis, lista equivalente, áreas Oratório, Oração, Plano, Configurações |
| B | 2 | Cena em camadas (fundo, moldura, santo, objetos), resposta visual ao toque com alternativa estática, 2–3 santos e cores, escolhas salvas (expo-sqlite) |
| C | 3 | Pequena seleção de orações com procedência, leitor com ajuste de fonte, "Rezar agora", terço guiado por texto com retomada |
| D | 4 | Plano diário: itens, regra mínima, marcar o dia, histórico pela data civil local |
| E | 5 | Versão Android instalável e teste com 3 a 5 pessoas |

Requisitos transversais: funciona em modo avião (inclusive após reabrir), TalkBack, texto até 200%,
alvos de toque ≥ 48 dp, reduzir movimento, nenhuma ação dependente só de cor, animação ou deslizar.

## Significado dos objetos (não mudar sem decisão de produto)

| Objeto | Função |
|---|---|
| Terço | Aba **Rezar** (terço de hoje, continuar rezando, catálogo). Decisão D11 |
| Bíblia | Liturgia do dia (tela provisória até haver texto licenciado; **não inventar leituras**) |
| Caderno | Plano do dia |
| Santo de devoção | Nossa Senhora por padrão; decorativo no Marco A, escolha no Marco B |
| Moldura, nicho, luz, brasão, flores, toalha, base | Só decoração |

**O oratório não tem portas** (decisão D8). Ao abrir a tela, o santo, o terço, a Bíblia e o
caderno já estão visíveis e tocáveis. Não há folhas laterais, dobradiças, puxadores, gesto de
abrir/fechar nem "boa noite" ao fechar. Esta decisão substitui as menções a portas na
especificação v0.3 (seções 5.2, 5.3, 5.7, S01, S02, S10) e no planejamento (sprint 2).

## Fica para depois do alpha (não criar tabelas, telas, integrações ou dependências agora)

- Conta e sincronização (com regra explícita para conflitos offline e isolamento entre usuários).
- Catálogo publicado pelo Supabase (D14): só quando houver revisão editorial e o projeto estiver ativo.
- Biblioteca completa, Bíblia, dogmas; liturgia licenciada.
- Trilhas, revisão semanal, diretor espiritual. (Novenas entraram como acompanhamento de dias, D13.)
- Diário íntimo (exige criptografia de ponta a ponta e recuperação).
- YouTube com curadoria, comunidade com moderação, feed.
- Assinaturas, IA, widgets, temas Aurora/Vitral/Linho, itens sazonais, Rive.

## Decisões provisórias registradas

| # | Data | Decisão | Motivo |
|---|---|---|---|
| D1 | 02/12/2026 | Expo SDK 58, Expo Router, roda no Expo Go (sem development build) | Começar sem build nativo; Router é o padrão do SDK |
| D2 | 02/12/2026 | Quatro abas: Oratório, Oração, Plano, Configurações. Terço e Liturgia abrem por cima das abas, sem barra | Pedido do alpha; "modo oração" da v0.3 esconde as abas |
| D3 | 02/12/2026 | Caderno abre a própria aba Plano (Plano do dia) | Evita duas telas para a mesma coisa |
| D4 | 02/12/2026 | Arte provisória feita com Views, em coordenadas de um "papel" 300×360 | Sem imagens nem dependências; troca fácil; toque acompanha o desenho em qualquer largura |
| D5 | 02/12/2026 | Lista sugerida por padrão com leitor de tela ou fonte ≥ 150% (v0.3, S12); a pessoa pode mudar | Acessibilidade |
| D6 | 02/12/2026 | Saudação fixa "Que bom ter você aqui", sem nome nem hora | Ainda não há nome do usuário; tom acolhedor |
| D7 | 02/12/2026 | Fontes do sistema (serifa nos títulos) | Cormorant/Plus Jakarta (OFL) entram com a arte definitiva |
| D9 | 02/12/2026 | Santos do alpha: Nossa Senhora (padrão), Nossa Senhora Aparecida, São José | Três opções locais pedidas no Marco B; Aparecida pela devoção brasileira, São José como santo masculino. Trocável |
| D10 | 02/12/2026 | Preferências em tabela chave/valor (`preferencias`) no SQLite; no navegador, localStorage | Novas preferências (modo, cores) entram sem nova migração; o navegador serve só para testar layout |
| D11 | 02/12/2026 | A aba Oração virou **Rezar** e o terço do oratório abre essa aba (antes, tela provisória "Terço guiado"). Uma só biblioteca | Pedido da Ana: escolher o que rezar a partir do terço |
| D12 | 02/12/2026 | Catálogo **empacotado no app** (src/oracao/catalogo.ts), ids estáveis de devoção, versão e etapa. Estado pessoal (sessões, novenas, favoritos) na tabela estado_oracao (migração 2), só no aparelho, sem conta | Funciona em modo avião desde o primeiro uso; a sessão guarda a versão e o id da etapa |
| D13 | 02/12/2026 | Texto dentro do app só para fórmulas tradicionais de uso comum; textos de instituições ficam em "Ler na fonte"; loja/notícia/404/outro idioma ficam no inventário (CATALOGO.md) e não aparecem | Direitos: nenhuma permissão de reprodução foi obtida |
| D14 | 02/12/2026 | **Supabase não usado agora.** O projeto "sacrario" está pausado (INACTIVE) e o banco não respondeu à inspeção; nenhuma tabela foi criada | Reativar é decisão da Ana. Quando entrar: migrações aditivas, importação idempotente por id de versão, leitura pública só de versões publicadas (RLS), escrita editorial restrita, nada de chave administrativa no app, progresso pessoal continua no aparelho |
| D15 | 02/12/2026 | Versão de teste Android por **EAS Build** (perfil preview, .apk, plano gratuito, conta Expo da Ana). Identificador provisório com.sacrario.app | Não há Android SDK no computador; o APK traz o código e funciona em modo avião. Trocar o identificador antes da loja implica um app novo |
| D16 | 02/12/2026 | **Nenhuma novena com texto dentro do app.** Novena de São José passa a "Ler na fonte" (Rádio Canção Nova, nove dias) com acompanhamento de dias | Nenhuma fonte pesquisada (Canção Nova, A12, Opus Dei, Diocese de São José dos Campos) documenta permissão de redistribuição em app. Detalhes em CATALOGO.md |
| D17 | 02/12/2026 | Oferecimento do dia: **mantida a forma tradicional** ("Divino Coração de Jesus…") em vez do texto atual do Apostolado da Oração Brasil | Decisão da Ana. Sem fonte online pt-BR com esta redação: registrar livro impresso na revisão |
| D18 | 02/12/2026 | Alma de Cristo, Bênção antes das refeições e Ação de graças depois das refeições: **redação do Livro de Orações do Opus Dei**, em "Ler na fonte" (texto não copiado). Ids de devoção mantidos; versões novas *.opusdei | Decisão da Ana. A redação anterior do app não coincidia com nenhuma fonte pt-BR; a redistribuição da edição escolhida depende de autorização. Revisão pastoral continua pendente |
| D8 | 02/12/2026 | **Oratório sem portas**: removidas as camadas das portas; moldura alargada (papel 280×360), filete dourado, halo e base de madeira | Decisão da Ana: entrar e já ver e tocar os objetos. As portas eram só decoração; não havia gesto, estado salvo nem oração da noite ligada a elas |

## Conteúdo e direitos (pendências)

| Item | Situação |
|---|---|
| Textos devocionais | 25 orações e 3 roteiros de terço/coroa com fórmulas tradicionais, todos em **revisão pendente** (padre/teólogo). Procedência por versão em src/oracao/catalogo.ts e [CATALOGO.md](CATALOGO.md). Textos de Canção Nova, A12, Opus Dei e CFFB não são copiados |
| Novenas | Nenhum texto de novena no app; sete com "Ler na fonte" e acompanhamento de dias (inclui São José). Doze no inventário. Sem permissão documentada para texto offline (D16) |
| Liturgia do dia | Sem fonte licenciada. A tela diz isso explicitamente |
| Arte do oratório | Desenho provisório próprio (Views). Imagens dos três santos (Nossa Senhora, Aparecida, São José) a revisar com padre/teólogo antes de distribuir |
| Nome "Sacrário" | Provisório; ouvir padre/teólogo e consultar INPI (v0.3, seção 1) |
| Aprovação eclesiástica, licenças, parcerias | Nenhuma existe. Não declarar no app |
