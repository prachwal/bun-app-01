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

## ❌ Do zrobienia (opcjonalne optymalizacje)

- **Dodać testy**: Skonfiguruj `bun test` – utwórz plik `App.test.tsx` z prostymi testami komponentu.
- **Optymalizować bundle**: Dodaj `--minify` i `--sourcemap` do build script dla mniejszego i debugowalnego bundle'a.
- **Dodać więcej komponentów**: Rozszerz `App.tsx` o interaktywne elementy (np. przyciski, stany z `useState`).
- **Konfiguracja CI/CD**: Dodaj GitHub Actions lub podobny dla automatycznego builda/testów.
- **Deploy**: Prześlij `dist/` na hosting (np. Vercel, Netlify) lub skonfiguruj serwer z Bun.
- **Dodanie backendu**: Jeśli potrzebujesz API, użyj `Bun.serve()` dla prostego serwera.
- **Aktualizacje**: Sprawdzaj nowości Bun (np. 1.3.x) i aktualizuj pakiety (`bun update`).

## Jak używać projektu

- **Dev**: `bun run dev` – uruchamia Vite z HMR na `http://localhost:5173/`.
- **Build**: `bun run build` – tworzy bundle w `dist/`.
- **Clean**: `bun run clean` – usuwa `dist/`.

Projekt jest gotowy do dalszego rozwoju!
