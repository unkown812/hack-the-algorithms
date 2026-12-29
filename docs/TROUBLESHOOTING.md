# Troubleshooting

- **Extension not loading?** Make sure `dist/extension.js` exists and `npm run compile` ran.
- **Webview errors:** verify the nonce `${randomUUID()}` matches the embedded value in `index.html`.
- **AI asks for credentials:** set `daaCompanion.ai.allowExternalContext=false` and supply keys through SecretStorage consent.
- **Missing module handler:** ensure `src/extension/playground/message-handler.ts` is rebuilt after compiling.
