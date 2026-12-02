# Sacrário (nome provisório)

Aplicativo católico de oração pessoal, em português do Brasil. A tela inicial é um pequeno
oratório de madeira: o **terço** abre a aba **Rezar** (terço de hoje, novenas e orações), a **Bíblia** abre a Liturgia do dia e o
**caderno** abre o Plano do dia. Tudo também está acessível em uma **lista**.

React Native + Expo SDK 58 + TypeScript (estrito) + Expo Router. Android primeiro.

- O que entra no alpha: [ESCOPO_V1.md](ESCOPO_V1.md)
- Marco atual e critérios de aceite: [TAREFAS.md](TAREFAS.md)
- Último resultado verificado e próximo passo: [PROGRESSO.md](PROGRESSO.md)
- Inventário de orações, fontes e direitos: [CATALOGO.md](CATALOGO.md)

## Pré-requisitos

- Node.js (testado com 26) e npm.
- No celular Android: app **Expo Go** (Play Store), versão compatível com o SDK 58.
- Celular e computador **na mesma rede Wi-Fi**.

## Abrir no Android

No PowerShell, a partir da pasta do projeto:

```powershell
cd "C:\Users\Ana Laura\Desktop\V02 S APP"
npm install
npx expo start
```

Abra o Expo Go no celular e leia o QR code que aparece no terminal.
Se o Windows perguntar sobre o firewall para o Node.js, permita em **redes privadas**.
Se o celular não conectar (rede da faculdade, roteador que isola aparelhos), use
`npx expo start --tunnel` (na primeira vez o Expo pede para instalar um pacote auxiliar).

Para ver no navegador: `npm run web` (útil para conferir layout; o alvo é o Android).

## Versão instalável para teste (APK, funciona sem o computador)

No Expo Go o código vem do computador; para testar em **modo avião** é preciso instalar o APK.
O APK é gerado na nuvem do Expo (EAS Build, plano gratuito; exige uma conta Expo sua).
O perfil `preview` do [eas.json](eas.json) gera um `.apk` com o código embutido.
Identificador Android provisório: `com.sacrario.app` (trocar antes de publicar na loja, se quiser outro).

```powershell
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

Na primeira vez o EAS pergunta se pode criar o projeto na sua conta e gerar a chave de assinatura
Android: responda sim (a chave fica guardada no Expo). Ao terminar (alguns minutos na fila gratuita),
aparecem um link e um QR code. Abra o link no celular, baixe o APK e instale (o Android pede para
permitir "instalar apps desta fonte"). Roteiro de teste: [TESTE_ANDROID.md](TESTE_ANDROID.md).

## Verificações automáticas

```powershell
npm run verificar
```

Roda a checagem de tipos (`tsc --noEmit`) e os testes (`jest`). Também vale rodar
`npx expo-doctor` depois de instalar ou atualizar dependências.
Para instalar pacotes, use sempre `npx expo install <pacote>`, que escolhe a versão compatível com o SDK.

## Como o código está organizado

```
src/
  app/                 rotas do Expo Router (cada arquivo é uma tela)
    _layout.tsx        pilha raiz: abas + telas por cima (rezando, devocao, liturgia)
    (abas)/            Oratório (index), Rezar (oracao.tsx), Plano, Configurações
    rezando/[id].tsx   terço/coroa passo a passo, salva a cada passo
    devocao/[id].tsx   oração, novena, "Ler na fonte" e procedência
    liturgia.tsx
  oratorio/
    layoutCena.ts      geometria da cena: posição de cada objeto e sua área de toque
    CenaOratorio.tsx   desenha a cena e os botões dos objetos
    desenhos.tsx       arte provisória feita com Views (troque aqui)
    santos.ts          catálogo dos santos de devoção
  navegacao/
    destinos.ts        registro único: objeto -> destino -> rota (cena e lista usam o mesmo)
  persistencia/
    migracoes.ts       migrações versionadas do SQLite (nunca edite uma já publicada)
    armazenamento.ts   SQLite no aparelho (.web.ts: localStorage só para o navegador)
  oracao/              aba Rezar: catálogo (catalogo.ts), mistérios, roteiros, sessão,
                       novena, busca, data civil; estado pessoal em OracaoContext
  preferencias/        santo salvo; modo cena/lista (ainda em memória)
  tema/noite.ts        cores e tamanhos do tema Noite
  componentes/         botões, lista e tela provisória
  dominio/             funções puras (data por extenso)
```

Testes ficam em pastas `__tests__` ao lado do código (nunca dentro de `src/app`, que só aceita rotas).
