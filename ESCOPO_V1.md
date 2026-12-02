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
| Terço | Terço guiado |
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
- Biblioteca completa, Bíblia, dogmas; liturgia licenciada.
- Trilhas, novenas, revisão semanal, diretor espiritual.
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
| D8 | 02/12/2026 | **Oratório sem portas**: removidas as camadas das portas; moldura alargada (papel 280×360), filete dourado, halo e base de madeira | Decisão da Ana: entrar e já ver e tocar os objetos. As portas eram só decoração; não havia gesto, estado salvo nem oração da noite ligada a elas |

## Conteúdo e direitos (pendências)

| Item | Situação |
|---|---|
| Textos devocionais | Nenhum no app ainda. Exigem fonte, versão e permissão registradas antes de entrar (Marco C) |
| Liturgia do dia | Sem fonte licenciada. A tela diz isso explicitamente |
| Arte do oratório | Desenho provisório próprio (Views). Imagens dos três santos (Nossa Senhora, Aparecida, São José) a revisar com padre/teólogo antes de distribuir |
| Nome "Sacrário" | Provisório; ouvir padre/teólogo e consultar INPI (v0.3, seção 1) |
| Aprovação eclesiástica, licenças, parcerias | Nenhuma existe. Não declarar no app |
