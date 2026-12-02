# Tarefas

## Marco A — Primeiro protótipo navegável (sprints 0 e 1) · implementado, falta aceite no aparelho

Critérios de aceite:

- [x] Projeto Expo + TypeScript estrito executa (`npx expo start`).
- [x] Tela do Oratório no tema Noite com terço, Bíblia e caderno dentro da cena.
- [x] Área de toque acompanha cada objeto em larguras diferentes (testado em 320 e 375 px na web; ≥ 48 dp por teste automático).
- [x] Terço → "Terço guiado"; Bíblia → "Liturgia do dia"; caderno → "Plano do dia"; cada destino identificado como protótipo.
- [x] Voltar ao oratório (botão na tela, seta do cabeçalho, voltar do sistema).
- [x] Lista acessível leva aos mesmos destinos (mesmo registro de rotas).
- [x] Áreas Oratório, Oração, Plano e Configurações acessíveis pelas abas.
- [x] Oratório sem portas (D8): ao abrir, santo e objetos já visíveis; só os três objetos recebem toque.
- [ ] **Aceite no Android da Ana** (com a composição sem portas): abrir, reconhecer e tocar os três objetos, voltar, repetir pela lista.
- [ ] Conferir com TalkBack ligado e com fonte grande no aparelho.

## Marco B — Oratório pessoal (sprint 2) · em andamento

### B1 — Santo de devoção salvo · implementado, falta aceite no aparelho

- [x] `expo-sqlite` com migração versionada (versão 1: tabela `preferencias`, chave e valor).
- [x] Camada `src/persistencia/` (SQLite no aparelho; localStorage só no navegador); testes das migrações.
- [x] Três santos: Nossa Senhora (padrão), Nossa Senhora Aparecida, São José.
- [x] Escolha em Configurações → "Santo de devoção"; a cena mostra a escolha na hora.
- [x] Valor salvo desconhecido volta ao padrão sem quebrar o app.
- [x] Navegador: a escolha permanece após recarregar a página.
- [ ] **Aceite no Android**: trocar o santo, fechar o app por completo (tirar dos recentes), reabrir e ver o santo escolhido.
- [ ] Reabrir em modo avião (depende da versão instalável do Marco E; no Expo Go o código vem do computador).

### Próximas tarefas do Marco B, em ordem

- **B2 (próxima):** salvar também o modo cena/lista (hoje fica só na memória). Usa a mesma tabela, chave `modoExibicao`; sem nova migração.
- B3: 2–3 cores (madeira/toalha) salvas.
- B4: resposta visual simples ao tocar nos objetos, com versão estática quando "reduzir movimento" estiver ligado.
- B5: separar fundo, moldura, santo e objetos em camadas substituíveis.

Retirado do backlog (D8, 02/12/2026): portas que abrem e fecham, "boa noite" ao fechar as portas.
Nenhum dado de portas foi salvo em versão alguma, então a persistência do Marco B não precisa migrar nada disso.
