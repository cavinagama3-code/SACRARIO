# Teste no Android (versão instalável, modo avião)

Objetivo: conferir no seu celular a aba Rezar sem internet e a retomada na 6ª Ave-Maria.
Use o **APK** (veja "Versão instalável" no [README](README.md)). O Expo Go não serve para o modo avião:
nele o código vem do computador.

## 1. Instalar (com internet, uma vez)

1. No computador, na pasta do projeto:
   ```powershell
   npx eas-cli@latest login
   ```
   ```powershell
   npx eas-cli@latest build -p android --profile preview
   ```
   Responda **sim** às perguntas da primeira vez (criar o projeto na sua conta e gerar a chave Android).
2. Quando terminar, abra no celular o link (ou leia o QR code) que aparece no terminal.
3. Baixe o APK e toque nele. Se o Android perguntar, permita **instalar apps desta fonte** (pode desligar depois).
4. Abra o Sacrário uma vez com internet e feche.

## 2. Modo avião

1. Puxe a barra de cima do Android e ligue o **Modo avião** (confira que o Wi-Fi também ficou desligado).
2. Abra o Sacrário. O oratório deve aparecer normalmente.

## 3. Retomada na 6ª Ave-Maria

1. Toque no **terço** do oratório. Deve abrir **Rezar** com "Terço de hoje" e o grupo do dia
   (quarta e domingo: gloriosos; segunda e sábado: gozosos; terça e sexta: dolorosos; quinta: luminosos).
2. Toque em **Começar o terço**.
3. Toque em **Avançar** 14 vezes. Você passa por: sinal da cruz, Creio, Pai-Nosso, três Ave-Marias,
   Glória (7), anúncio do 1º mistério, Pai-Nosso (9) e cinco Ave-Marias (14).
   A tela deve mostrar **"Ave-Maria · 6 de 10"**, "1ª dezena de 5" e a 6ª bolinha destacada.
4. Saia do app por completo: botão de apps recentes → arraste o Sacrário para fechar.
5. Abra de novo (ainda em modo avião). Toque no terço → em **Continuar rezando** deve aparecer
   "Mistérios … · 1ª dezena · próxima conta 6". Toque nele.
6. Esperado: **"Ave-Maria · 6 de 10"** de novo. ✔
7. Extra: toque em **Voltar** (Ave-Maria 5), feche o app, reabra: deve voltar na 5.

## 4. Novena em modo avião

Nenhuma novena tem texto dentro do app (não há permissão de redistribuição; ver [CATALOGO.md](CATALOGO.md)).
Em modo avião o app **guarda o progresso**; o texto de cada dia abre no site da fonte, com internet.

1. Rezar → busque **sao jose** → **Novena de São José** → **Começar a novena**.
2. Leia o dia 1 (com internet, em "Ler na fonte ↗"; pode ser antes de ligar o modo avião).
3. Em modo avião: toque em **Concluir o dia 1** duas vezes rápido. Deve ir só para "Dia 2 · próximo".
4. Feche e reabra o app: em Rezar → Continuar rezando deve aparecer "Novena de São José · dia 2 de 9".
5. Nos dias seguintes, repita. Pular dias não apaga nada. No dia 9 aparece "Novena concluída".

## 5. Acessibilidade (se der tempo)

- TalkBack ligado: ao tocar em Avançar, ele deve ler a nova oração; as bolinhas são lidas como "Conta 6 de 10".
- Configurações do Android → Tamanho da fonte no máximo: os botões e textos devem continuar legíveis, sem cortar.

## Anote para mim

Modelo do celular, versão do Android, e para cada passo: ok / o que apareceu de diferente (uma foto da tela ajuda).
