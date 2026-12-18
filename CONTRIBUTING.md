# Contributing to AgroLingo

Thank you for helping improve technical English education for agricultural engineering students.

## Development Workflow

1. Fork the repository and create a topic branch (`feat/...` or `fix/...`).
2. Run `npm install`.
3. Keep all TypeScript code strictly typed (`strict: true`, no `any`, no suppressed errors).
4. Ensure any new UI strings are added simultaneously to `src/i18n/locales/en.ts`, `uz.ts` (Latin script only with `oʻ`/`gʻ`/`ʼ`), and `ru.ts`.
5. Run the full verification suite before opening a PR:
   ```bash
   npm run check
   ```

## Storage & Architecture Rules

- Never access `window.localStorage` directly inside components, pages, or Zustand stores—route persistence through `src/services/storage` and repositories in `src/services/repositories`.
- Never place external tracking scripts or third-party data collection in the client.
