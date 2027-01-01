# Frontend (Angular 22 + Vite)

Frontend aplikacji OmniFrame. UI działa na Angular 22 (standalone components)
i Vite.

## Wymagania

- Node.js 22.22.3+
- npm 10+

## Konfiguracja

Skopiuj plik środowiskowy:

```bash
cp .env.example .env
```

Zmienne:

- `VITE_API_BASE_URL` - bazowy adres API używany przez frontend (domyślnie `/api`).
- `VITE_GOOGLE_CLIENT_ID` - client ID Google OAuth (patrz sekcja „Google OAuth" poniżej).

Przykład (`.env.example`):

```env
VITE_API_BASE_URL=/api
VITE_GOOGLE_CLIENT_ID=...
```

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Domyślnie frontend działa na `http://localhost:4200`.

## Integracja z API i CORS

- w **dev** Vite proxy przekazuje `/api/*` do `https://apiomniframe.vercel.app`,
- w **produkcji** frontend woła `https://apiomniframe.vercel.app/api`
  (`DEFAULT_API_BASE_URL_PROD` w `shared/runtime-config.ts`).

Rewrite `/api/*` w `frontend/vercel.json` jest gotowy, ale frontend jeszcze z niego
nie korzysta. Po sprawdzeniu go na produkcji zmień stałą na `/api`: cookie sesji
będą wtedy własne (first-party). Przy osobnej domenie API Safari, tryb prywatny
i blokady cookie innych firm psują logowanie. Zmienną
`VITE_API_BASE_URL` ustawiaj tylko, gdy backend jest gdzie indziej.

Odpowiedzi `/api/auth/*` mają `Cache-Control: private, no-store`, więc CDN ich
nie zapisuje.

### Logowanie i wylogowanie

- `state` logowania jest pobierany tuż przed wysłaniem tokena Google, bo wygasa
  po 10 minutach i unieważnia go druga karta.
- Wylogowanie czeka na odpowiedź serwera: tylko on może usunąć cookie `HttpOnly`.
- Sesję kończy wyłącznie `401` z `/auth/refresh`. Błąd `503` lub brak sieci
  zostawia użytkownika zalogowanego.

### ApiClient i błędy API

Serwisy wołają backend przez `ApiClient` (`src/app/core/api/api-client.ts`),
nie przez `HttpClient` bezpośrednio:

- `get` / `post` / `put` / `patch` / `delete` przyjmują ścieżkę względną
  (`'/users'`) i budują URL z `API_BASE_URL`,
- domyślnie rozpakowują kopertę `ApiResponse<T>` (`{ data }`); dla endpointów
  bez koperty (np. `/highscores-snapshots`) przekaż `{ unwrapData: false }`,
- opcje `params` i `context` (np. `withSkippedAuthInterceptor()`) trafiają do
  `HttpClient` bez zmian,
- `HttpErrorResponse` jest mapowany na `ApiError` (`code`, `message`, `status`)
  z `src/app/core/api/api-error.ts` na podstawie `ApiErrorResponseDto`; gdy body
  ma inny kształt, `code` to `UNKNOWN_ERROR` (lub `NETWORK_ERROR` przy braku
  połączenia), a `message` to bezpieczny komunikat zastępczy. Strażnik typu:
  `isApiErrorResponseDto()`.

Wyszukiwanie postaci (`/character`) działa jako zadanie w tle:
`TibiaCharacterService` wysyła `POST /api/character-lookups`, a potem odpytuje
`GET /api/character-lookups/:jobId` co `CHARACTER_LOOKUP_POLL_INTERVAL_MS`, najwyżej
przez `CHARACTER_LOOKUP_MAX_WAIT_MS`. Status `failed`, przekroczenie czasu i `429`
trafiają do widoku jako `ApiError`.

Interceptory (`credentials`, `auth` z odświeżaniem sesji i globalny
`httpErrorInterceptor`) nadal widzą surowy `HttpErrorResponse`. Komunikat dla
UI bierz z `extractApiErrorMessage()` / `resourceErrorMessage()`, a status
sprawdzaj przez `isHttpErrorStatus()` - obsługują oba typy błędów.

Ponieważ cookie są wysyłane cross-site, backend odrzuca mutacje (`POST`, `PUT`,
`PATCH`, `DELETE`) z nagłówkiem `Origin` spoza listy zaufanych originów
(`403 CSRF_ORIGIN_NOT_ALLOWED`, `backend/src/proxy.ts`).

## Format daty i godziny

Backend zwraca każdy timestamp w jednym formacie - ISO 8601 w UTC
(`2026-08-26T13:36:00.000Z`). Frontend ma **jeden** format wyświetlania, trzymany
w stałych w `src/app/core/date-time.ts`:

- `DATE_TIME_FORMAT = 'dd.MM.yyyy HH:mm'` - data z godziną,
- `DATE_FORMAT = 'dd.MM.yyyy'` - sama data,
- `EMPTY_DATE_PLACEHOLDER = '-'` - brak wartości.

**Zawsze używaj pipe'ów** z `src/app/core/date-time.pipe.ts`, nigdy nie renderuj
surowego stringa z API ani nie wywołuj `| date: '...'` z własnym wzorcem:

```html
<span>{{ user.lastLoginAt | appDateTime }}</span>
<span>{{ currentUser()?.birthDate | appDate }}</span>
```

W kodzie TypeScript (poza szablonem) korzystaj z `formatDateTime()`,
`formatDateOnly()` i `toLocalDayKey()` z tego samego modułu.

Pipe'y przeliczają czas na **strefę przeglądarki**, dlatego godzina jest ta sama
lokalnie i po wdrożeniu na Vercela (serwer chodzi w UTC). `appDate` traktuje
wartości typu `YYYY-MM-DD` (kolumny `DATE`, np. data urodzenia) jako datę
kalendarzową i nie przesuwa ich strefą.

## Routing

Strony z danymi o grze są publiczne. Zalogowania (`authGuard`, przekierowuje na
`/login`) wymagają `/profile`, `/character` i `/highscores-snapshots`, a roli `admin`
`/users` (`adminGuard`, przekierowuje na `/news`). `/login` wymaga braku sesji
(`guestGuard`).

- `/login` - logowanie przez Google Identity Services,
- `/` - aktualności, a dla admina dashboard z metrykami, wykresem i tabelą użytkowników (`adminMatch`),
- `/users` - lista użytkowników z oznaczeniem kont z polecenia (tylko admin),
- `/profile` - dane bieżącego użytkownika i link polecający,
- `/about` - opis portalu i źródeł danych,
- `/privacy` - polityka prywatności,
- `/news` - aktualności z TibiaData, filtry, sortowanie, stronicowanie,
- `/boosted` - boostowany boss i potwór (alias `/boostable-bosses`),
- `/character` - wyszukiwanie postaci, EXP z highscores, historia sprawdzeń,
- `/hunting-places`, `/hunting-places/:id` - rozpiska miejsc polowań per profesja (TibiaPal) oraz szczegóły z mapą,
- `/creature/:slug` - potwór albo boss: odporności, loot, miejsca polowań,
- `/charm-places`, `/charm-places/:id` - miejsca na charm'y z filtrami i mapą Tibii,
- `/quests`, `/quests/:id` - questy z opisem i spoilerem wykonania,
- `/loot` - baza itemów z kategoriami, wyszukiwaniem, filtrami i market value,
- `/highscores-snapshots` - snapshoty highscores z paginacją i sortowaniem,
- `/killstatistics` - statystyki zabójstw TibiaData per świat,
- `/worlds`, `/world/:name` - lista światów Tibii i szczegóły świata z listą online,
- `/spells`, `/spell/:spellId` - lista zaklęć i run oraz szczegóły zaklęcia,
- `/houses`, `/house/:world/:houseId` - domy i guildhalle per świat i miasto,
- `/fansites` - fansite'y promowane i wspierane przez CipSoft,
- `/guild/:name` - szczegóły gildii (członkowie, zaproszenia, guildhalle).

## SEO i indeksowanie

Tytuły i opisy stron są w `src/app/core/seo-pages.ts`. Korzystają z nich aplikacja
(`SeoService`, strony szczegółów przez `injectPageSeo`) i build.

`npm run build` po zbudowaniu aplikacji uruchamia `prerender-plugin.ts`, który z tych
samych danych (`src/prerender/`) zapisuje w `dist`:

- `<ścieżka>/index.html` z gotową treścią, tytułem, canonicalem i JSON-LD dla stron
  z danymi statycznymi (boty AI zwykle nie uruchamiają JavaScriptu),
- `app.html` - szablon dla stron z danymi na żywo (`/world/:name`, `/guild/:name`),
- `sitemap.xml`, `robots.txt` (z listą botów AI), `llms.txt` i `llms-full.txt`,
- `ads.txt`, gdy `ADSENSE_PUBLISHER_ID` w `shared/runtime-config.ts` nie jest puste.

Aplikacja ustawia też per-route:

- unikalny `<title>`,
- `meta description`,
- `meta robots`,
- `canonical URL`,
- Open Graph / Twitter meta,
- podstawowy `schema.org` JSON-LD.

Ścieżki prywatne (`/login`, `/profile`, `/users`, `/character`, `/highscores-snapshots`) są oznaczane jako
`noindex,nofollow`, a publiczne widoki danych Tibii jako `index,follow`.

To jest reguła domyślna dla **wszystkich obecnych i przyszłych stron**: nowe
publiczne widoki mają być projektowane jak dobre źródło danych dla wyszukiwarek,
robotów i modeli AI, z opisowym routingiem, czytelnym `<h1>`, spójnymi etykietami,
canonicalem i danymi strukturalnymi.

## Internacjonalizacja (i18n)

Aplikacja obsługuje dwa języki: **angielski (en)** i **polski (pl)**.

### Jak dodać nową tłumaczenie?

1. Edytuj pliki XLF w `src/i18n/`:
   - `messages.en.xlf` - tłumaczenia angielskie
   - `messages.pl.xlf` - tłumaczenia polskie

2. Dodaj nową `<trans-unit>` z unikalnym ID:

   ```xml
   <trans-unit id="my-key" datatype="html">
     <source>English text</source>
     <target>Polish translation</target>
   </trans-unit>
   ```

3. W szablonie HTML użyj `$localize`:

   ```html
   <p i18n="@@my-key">English text</p>
   ```

4. W TypeScript/komponencie użyj `LocalizationService`:
   ```typescript
   readonly localizationService = inject(LocalizationService);
   locale = this.localizationService.currentLocale(); // 'en' | 'pl'
   ```

### Switcher języków

Language switcher jest dostępny w topbarze. Zmiana języka jest przechowywana w pamięci sesji.

### Struktura

```
src/i18n/
  ├── messages.en.xlf    # Angielskie tłumaczenia
  └── messages.pl.xlf    # Polskie tłumaczenia

src/app/services/
  ├── localization.service.ts  # Serwis zarządzania językami
  └── theme.service.ts         # Serwis zarządzania dark mode

src/app/components/
  ├── language-switcher/
  │   ├── language-switcher.component.ts      # Logika switcher języków
  │   ├── language-switcher.component.html    # Szablon
  │   └── language-switcher.component.scss    # Style
  └── theme-switcher/
      ├── theme-switcher.component.ts         # Logika switcher trybu
      ├── theme-switcher.component.html       # Szablon
      └── theme-switcher.component.scss       # Style
```

## Komendy

```bash
npm run dev
npm run start
npm run build
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run test
npm run preview
```

## Google OAuth (frontend only)

Aplikacja ma logowanie przez Google bez backendu:

- `/login` - strona logowania z Google Identity Services,
- po poprawnym logowaniu użytkownik trafia na dashboard,
- dashboard wyświetla imię i nazwisko z konta Google,
- przycisk `Logout` wylogowuje i przenosi z powrotem na `/login`,
- sesja logowania jest trwała (remember me) - refresh cookie żyje 30 dni i
  odnawia się przy każdym wywołaniu API (sliding), access cookie żyje 15 minut
  i odnawia się w tle,
- backend weryfikuje Google ID token i ustawia własne cookie sesji
  `HttpOnly`/`Secure`,
- lista użytkowników pokazuje też rolę `admin`, `user` albo `moderator`
  pobieraną z backendu.

Konfiguracja klienta OAuth:

```env
VITE_GOOGLE_CLIENT_ID=181921852616-kqff26dgukqpg5o46ulkik3ir2hcri4r.apps.googleusercontent.com
```
