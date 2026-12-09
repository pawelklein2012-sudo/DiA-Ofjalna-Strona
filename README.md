# DiA E-Sport Club

Statyczna, responsywna strona społeczności Counter-Strike 2. Projekt nie wymaga Cursor ani instalowania bibliotek.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce albo uruchom `node server.mjs` i wejdź na `http://127.0.0.1:5173/`.

## Edycja treści

- `dane.js` zawiera zatwierdzone informacje o organizacji, składzie i historii.
- `i18n.js` zawiera tłumaczenia. Przy pierwszej wizycie strona wybiera język z ustawień przeglądarki (he, uk, pl, en lub ru); jeśli nie rozpoznaje języka, ustawia hebrajski. Flagi w nagłówku pozwalają zmienić język, a wybór jest zapamiętywany w tej przeglądarce.
- `assets/flags/` zawiera obrazy flag używane w przyciskach języka.
- `app.js` renderuje treść i obsługuje formularz zgłoszeniowy.
- `styles.css` zawiera wygląd strony, w tym podstawowe wsparcie układu RTL.

Nie dodawaj do strony niepotwierdzonych wyników, statystyk, terminów ani ról.

## Rekrutacja

Formularz sprawdza wymagane pola, a następnie tworzy wiadomość w lokalnym programie pocztowym użytkownika. Strona sama nie przesyła ani nie zapisuje zgłoszeń. Adres odbiorcy jest zdefiniowany w `app.js`.

## Panel administratora

Ta wersja strony nie ma panelu administratora ani bezpiecznego logowania. Nie należy dodawać hasła administratora do plików JavaScript: każdy odwiedzający może je odczytać. Panel wymagający logowania i zapisu treści potrzebuje serwera, uwierzytelniania oraz bazy danych. Obecny lokalny serwer służy wyłącznie do podglądu plików.

## SEO

Strona zawiera metadane, dane strukturalne, `robots.txt` i `sitemap.xml`. Po publikacji należy sprawdzić domenę w Google Search Console i przesłać mapę witryny. Sama mapa nie gwarantuje indeksowania.

## Informacje organizacji wykorzystane w tej wersji

- Początek: IV kwartał 2025; początki opisano jako wspólne granie czterech znajomych.
- Główna gra: Counter-Strike 2.
- Opublikowany skład: xKropka-Kapitan, Sornikos, Svcrftjy i xPotato_aim.
- Starter League: udział oraz dyskwalifikacja w sierpniu 2026 według informacji organizacji.
- Nie dodano wyników meczów ani indywidualnych statystyk.
