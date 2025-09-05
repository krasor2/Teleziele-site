# Tele‑Ziele – Netlify (Astro + Decap CMS)

Gotowy starter:
- **Astro** (SSG, mobile-first)
- **Decap CMS** pod `/admin` – edycja treści (rośliny, ustawienia dostawy)
- **Countdown** do następnej dostawy (Europe/Warsaw)
- Prosty katalog z wyszukiwarką i statusami **Dostępne / Mała ilość / Brak**
- **Netlify Function** `/api/image-search` (Openverse)

## Szybki start (lokalnie)
```bash
npm i
npm run dev
```
Otwórz `http://localhost:4321`.

## Deploy na Netlify
1. Stwórz nową stronę → **Import from Git** lub **Drag & Drop** z `dist/` (po `npm run build`).
2. Włącz **Identity** i **Git Gateway** (Settings → Identity → Enable; potem dokliknij "Enable Git Gateway").
3. Odwiedź `/admin/` i zaloguj się.

## Edycja dostawy
`/admin` → Ustawienia → Data i godzina następnej dostawy. Na stronie głównej pokaże się odliczanie.

## Wyszukiwanie zdjęć
Funkcja `/api/image-search?q=Nazwa` zwraca propozycje z Openverse (otwarte licencje).
W CMS wpisz URL do pola **Zdjęcie → URL obrazka** (w kolejnej wersji można dodać widget do panelu).

## Szybki deploy z GitHub (dla laików)
1) Załóż konto GitHub → kliknij **New** → nazwij repo: `teleziele-site` → **Create**.
2) Otwórz repo → **Add file → Upload files** → przeciągnij **wszystkie pliki z tego folderu** → na dole **Commit changes**.
3) W Netlify → **Add new site → Import from Git** → połącz GitHub → wybierz repo `teleziele-site` → **Deploy**.
4) W Netlify → **Identity**: kliknij **Enable Identity** → **Enable Git Gateway**.
5) Wejdź na `twoja-strona.netlify.app/admin/` → załóż konto lub zaloguj się (Netlify Identity) → edytuj treści.
6) Dodając roślinę możesz **przesłać zdjęcie** w polu „Zdjęcie → Plik obrazu” (CMS zapisze plik do repo).

