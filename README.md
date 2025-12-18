# chatbot-in-vue

A simple Vue 3 + Vite chat UI project with composables for lightweight AI-assisted chat interactions.

## Features
- Vue 3 + TypeScript + Vite
- Small component set: `ChatWindow`, `TextMessage`, `RewardMessage`
- Composable: `useChat` for message handling

## Quickstart
1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Lint

```bash
npm run lint
```

## Project Structure
- `src/` — application source
  - `App.vue`, `ChatPage.vue`, `main.ts`
  - `components/` — UI components
  - `composables/useChat.ts` — chat logic
  - `types/` — TypeScript types

## Contributing
Feel free to open issues or PRs. For small fixes, fork the repo, make changes and submit a PR.

## License
MIT

---
Repository: https://github.com/MaheshVankar/chatbot-in-vue
# ai-assist

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd) 
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Keyboard Shortcut

- Press Ctrl+5 to delete conversation history.
