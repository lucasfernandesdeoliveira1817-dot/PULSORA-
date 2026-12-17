# SONORA

Jogo de ritmo: escolha um mp3 ou mp4 do seu aparelho e jogue no ritmo da sua música. As notas nascem da melodia — grave à esquerda, agudo à direita.

## Jogar e instalar (PWA)

Abra o site publicado no GitHub Pages deste repositório:

- **Android (Chrome):** toque em **Instalar** quando o SONORA oferecer, ou no menu ⋮ → **Instalar app**.
- **iPhone/iPad (Safari):** toque em **Compartilhar** → **Adicionar à Tela de Início**.

Depois de instalado, o SONORA abre em tela cheia e funciona offline depois da primeira abertura. Suas músicas continuam no seu aparelho — nada é enviado para servidor.

## APK Android

O workflow **Android APK** (aba Actions) compila o mesmo código como app Android com Capacitor. As versões publicadas ficam nas **Releases** deste repositório (`sonora.apk`).

## Desenvolvimento

- `index.html` — o jogo completo (menu, partida, music player, calibragem, temas e configurações)
- `manifest.webmanifest` + `sw.js` — instalação como app e uso offline
- `icon-*.png` — ícones do app (com cópias `.b64` para envio pela integração)
- `.github/workflows/pages.yml` — publica o PWA no GitHub Pages a cada push na `main`
- `.github/workflows/android.yml` — compila o APK a cada push na `main` e publica na release quando a mensagem do commit contém `publicar apk na release`
