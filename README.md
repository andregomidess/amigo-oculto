# 🎮 Amigo Oculto Steam — Presente Surpresa

Experiência web mobile-first para entrega de gift card de amigo oculto, acessada via QR Code. Coleta o e-mail Steam da pessoa e abre o WhatsApp do organizador com a mensagem pronta. Sem backend, sem banco de dados, sem envio automático.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Lucide React

## Fluxo

1. **Intro** — "Você tem um presente esperando por você!"
2. **Revelação** — "ACHIEVEMENT UNLOCKED"
3. **Identificação** — formulário de e-mail (validação de formato, obrigatório)
4. **Final** — botão abre o WhatsApp com a mensagem preenchida (`https://wa.me/...`)

Nenhum e-mail é armazenado no navegador, enviado a servidor, ou logado — ele só viaja dentro do link `wa.me` montado no momento do clique.

## Configuração

Edite **[`src/config.ts`](src/config.ts)**:

```ts
export const config = {
  whatsappNumber: '5511999998888', // número do organizador, só dígitos, com DDI
  eventName: 'Amigo Oculto',
  eventYear: 2026,
  buildWhatsappMessage: (email) => `...`,
}
```

## Instalação e execução local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # gera dist/
npm run preview    # serve o build local
```

## Publicação no GitHub Pages

### Automática (recomendado)

O workflow em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builda e publica a cada push na branch `main`.

Passos únicos no repositório GitHub:

1. Settings → Pages → Source → **GitHub Actions**.
2. Push na `main` já dispara o deploy.

### Manual (alternativa)

```bash
npm run deploy   # usa gh-pages, publica dist/ na branch gh-pages
```

### Base path

`vite.config.ts` define `base: '/amigo-oculto/'`, pra bater com o repo [andregomidess/amigo-oculto](https://github.com/andregomidess/amigo-oculto). Se renomear o repositório, ajuste esse valor para `/<nome-do-repo>/` (ou `/` se for um Pages de usuário/organização, `usuario.github.io`).

## Estrutura

```
src/
  config.ts            # número do WhatsApp, nome/ano do evento, mensagem
  App.tsx               # orquestra as 4 etapas
  index.css             # tema Tailwind (cores Steam, safe-area, reduced-motion)
  components/
    GlowButton.tsx
    ProgressBar.tsx
    FloatingParticles.tsx
  screens/
    IntroScreen.tsx
    RevealScreen.tsx
    EmailScreen.tsx
    FinalScreen.tsx
```

## Notas

- Mobile-first (360–430px), `min-height: 100dvh`, safe-areas, sem scroll horizontal.
- Respeita `prefers-reduced-motion`.
- Não há integração com a API da Steam nem envio automático de gift card — a compra é manual, feita pelo organizador no site oficial da Steam.
