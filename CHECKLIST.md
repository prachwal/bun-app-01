# Checklist Projektu Bun + Preact

Oto podsumowanie postępu w projekcie z Bun i Preact. Podzielone na **zrobione** (✅) i **do zrobienia** (❌).

## ✅ Zrobione

- **Inicjalizacja projektu**: Skonfigurowano Bun z TypeScript (`bun init`), utworzono `package.json`, `tsconfig.json`, `index.ts`.
- **Dodanie Preact**: Zainstalowano Preact, skonfigurowano JSX z pragma `@jsxImportSource preact`.
- **Wyodrębnienie komponentów**: Utworzono `App.tsx` jako osobny plik komponentu.
- **Tracking performance**: Dodano mierzenie czasu renderowania w `App.tsx` za pomocą `useEffect` i `performance.now()`.
- **Dodanie Vite**: Zainstalowano Vite z presetem Preact dla dev servera z HMR (hot reload po zmianach).
- **Konfiguracja bundlowania**: Skonfigurowano `vite.config.ts`, `main.tsx` dla client-side rendering, folder `public` dla statycznych plików.
- **Dodanie clean script**: Dodano `"clean": "rm -rf dist"` do `package.json`.
- **Naprawa błędów**: Rozwiązano problemy z JSX, TypeScript (exclude dist), trailing commas w JSON.
- **Dodać testy**: Skonfigurowano `bun test` – utworzono `App.test.tsx` z testami renderowania i interakcji.
- **Optymalizować bundle**: Dodano `--minify` i `--sourcemap` do build script dla mniejszego i debugowalnego bundle'a.
- **Dodać więcej komponentów**: Rozszerzono `App.tsx` o interaktywne elementy (przycisk licznika z `useState`).
- **Konfiguracja CI/CD**: Dodano GitHub Actions w `.github/workflows/ci.yml` dla automatycznego builda/testów.
- **Deploy**: Skonfigurowano `netlify.toml` dla deployu na Netlify.
- **Dodanie backendu**: Dodano `server.ts` z prostym API używając `Bun.serve()`.
- **Aktualizacje**: Uruchomiono `bun update` – zależności były aktualne.

## ❌ Do zrobienia (opcjonalne optymalizacje)

## Jak używać projektu

- **Dev**: `bun run dev` – uruchamia Vite z HMR na `http://localhost:5173/`.
- **Build**: `bun run build` – tworzy bundle w `dist/`.
- **Clean**: `bun run clean` – usuwa `dist/`.
- **Test**: `bun run test` – uruchamia testy.
- **Server**: `bun run server` – uruchamia backend API na `http://localhost:3000`.

Projekt jest gotowy do dalszego rozwoju!
