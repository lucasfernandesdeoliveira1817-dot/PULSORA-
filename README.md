# PULSORA

Jogo de ritmo com o **Sora**, o Cassette Cat. Escolha um mp3 ou mp4 do seu aparelho e jogue no ritmo da sua música.

## Jogar e instalar (PWA)

Abra o site publicado no GitHub Pages deste repositório:

- **Android (Chrome):** toque em **Instalar** quando o PULSORA oferecer, ou no menu ⋮ → **Instalar app**.
- **iPhone/iPad (Safari):** toque em **Compartilhar** → **Adicionar à Tela de Início**.

Depois de instalado, o PULSORA abre em tela cheia, com o ícone do Sora, e funciona offline depois da primeira abertura. Suas músicas continuam no seu aparelho — nada é enviado para servidor.

## APK Android

O workflow **Android APK** (aba Actions) compila o mesmo código como app Android com Capacitor e deixa o arquivo `pulsora-debug.apk` para baixar nos artefatos da execução. É uma versão de teste (debug); a publicação na Play Store usa o mesmo projeto com assinatura própria.

## Desenvolvimento

- `index.html` — o jogo completo (menu, player, temas e Cantinho do Sora)
- `manifest.webmanifest` + `sw.js` — instalação como app e uso offline
- `icon-*.png` — ícones do Sora (com cópias `.b64` para envio pela integração)
- `.github/workflows/pages.yml` — publica o PWA no GitHub Pages a cada push na `main`
- `.github/workflows/android.yml` — compila o APK a cada push na `main` e também manualmente
