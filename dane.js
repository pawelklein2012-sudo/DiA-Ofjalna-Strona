// Edytuj dane poniżej, a strona sama podmieni treść po odświeżeniu.
// Zostaw cudzysłowy i przecinki. Link tymczasowy może zostać jako "#".
window.DIA_DANE = {
  nazwaKlubu: "DiA E-Sport Club",
  tytulStrony: "DiA E-Sport Club",
  opisStrony:
    "Oficjalna strona DiA E-Sport Club - drużyny e-sportowej z sekcjami historii, składów, osiągnięć i kontaktu.",
  logo: "assets/logo.jpeg",
  rokStopki: "2026",

  nawigacja: [
    { tekst: "Historia", link: "#historia" },
    { tekst: "Składy", link: "#sklady" },
    { tekst: "Osiągnięcia", link: "#osiagniecia" },
    { tekst: "Mecze", link: "#mecze" },
    { tekst: "Kontakt", link: "#kontakt" },
  ],

  start: {
    etykieta: "Polska organizacja e-sportowa",
    naglowek: "DiA E-Sport Club",
    opis:
      "Tu wpisz krótkie hasło drużyny: kim jesteście, w co gracie i z czego chcecie być znani na scenie.",
    przyciski: [
      { tekst: "Poznaj skład", link: "#sklady", styl: "primary" },
      { tekst: "Zobacz wyniki", link: "#osiagniecia", styl: "secondary" },
    ],
  },

  statystyki: [
    { wartosc: "2026", opis: "rok założenia" },
    { wartosc: "5+1", opis: "zawodników" },
    { wartosc: "0", opis: "turniejów" },
    { wartosc: "0", opis: "podiów" },
  ],

  historia: {
    etykieta: "Historia",
    naglowek: "Od pierwszego lobby do własnych barw.",
    opis:
      "Tu wpisz historię powstania DiA E-Sport Club: kto założył drużynę, od jakiej gry wszystko się zaczęło, jakie wartości trzymają ekipę razem i jaki jest kolejny cel.",
    osCzasu: [
      {
        rok: "2025",
        tytul: "Początek drużyny",
        opis: "Krótki opis pierwszego składu, serwera albo turnieju.",
      },
      {
        rok: "2026",
        tytul: "Pierwszy ważny wynik",
        opis: "Dodaj nazwę rozgrywek, miejsce i najważniejszy moment.",
      },
      {
        rok: "2026",
        tytul: "Nowy etap",
        opis: "Opisz rozwój, rekrutację, nową sekcję gry lub partnera.",
      },
    ],
  },

  sklady: {
    etykieta: "Składy",
    naglowek: "Zawodnicy i sekcje",
    opis:
      "Miejsce na aktualne roster'y, role graczy, nicki i gry, w których występuje klub.",
    sekcje: [
      {
        etykieta: "Sład",
        nazwa: "Pierwszy Skład",
        wyrozniona: false,
        osoby: [
          // Tylko jeden zawodnik w pierwszym składzie powinien mieć kapitan: true.
          { nick: "xKropka", rola: "IGL", kapitan: true },
          { nick: "Sornikos", rola: "AWP/SUPPORT" },
          { nick: "Svcrftjy", rola: "AWP/SUPPORT" },
          { nick: "xPotato", rola: "Frager" },
          { nick: "nie pokonany", rola: "???" },
        ],
      },
      {
        etykieta: "Rezerwa",
        nazwa: "Rezerwowy Skład",
        wyrozniona: true,
        osoby: [
          { nick: "ItzSm3sh", rola: "???" },
          { nick: "???", rola: "???" },
          { nick: "???", rola: "???" },
        ],
      },
      {
        etykieta: "Sztab",
        nazwa: "Management",
        wyrozniona: false,
        osoby: [
          { nick: "xKropka", rola: "owner" },
          { nick: "???", rola: "coach" },
          { nick: "???", rola: "media" },
          { nick: "???", rola: "analyst" },
        ],
      },
    ],
  },

  osiagniecia: {
    etykieta: "Osiągnięcia",
    naglowek: "Wyniki, które budują legendę klubu",
    lista: [
      {
        numer: "01",
        tytul: "1. miejsce - nazwa turnieju",
        opis: "Dodaj rok, grę, skład i krótki opis finału.",
      },
      {
        numer: "02",
        tytul: "Top 4 - nazwa ligi",
        opis: "Dodaj najważniejsze mecze i przeciwników.",
      },
      {
        numer: "03",
        tytul: "MVP / wyróżnienie",
        opis: "Dodaj nick zawodnika i za co dostał wyróżnienie.",
      },
      {
        numer: "04",
        tytul: "Rekord drużyny",
        opis: "Dodaj serię zwycięstw, wynik map albo inny mocny fakt.",
      },
    ],
  },

  mecze: {
    etykieta: "Mecze i aktualności",
    naglowek: "Najbliższe spotkania",
    nastepnyMecz: {
      status: "Następny mecz",
      gospodarz: "DiA",
      rywal: "Rywal",
      data: "DD.MM.RRRR, godz. 00:00",
      rozgrywki: "nazwa ligi / turnieju",
    },
    aktualnosci: [
      {
        dataWidoczna: "DD.MM.RRRR",
        dataISO: "2026-01-01",
        tytul: "Tytuł aktualności",
        opis: "Krótki opis transferu, meczu, partnerstwa albo rekrutacji.",
      },
      {
        dataWidoczna: "DD.MM.RRRR",
        dataISO: "2026-01-01",
        tytul: "Tytuł aktualności",
        opis: "Krótki opis wydarzenia z życia drużyny.",
      },
    ],
  },

  partnerzy: {
    etykieta: "Partnerzy",
    naglowek: "Miejsce na sponsorów i współprace",
    lista: [
      { nazwa: "Logo partnera", link: "#" },
      { nazwa: "Logo partnera", link: "#" },
      { nazwa: "Logo partnera", link: "#" },
      { nazwa: "Logo partnera", link: "#" },
    ],
  },

  kontakt: {
    etykieta: "Kontakt",
    naglowek: "Dołącz, zagraj albo napisz w sprawie współpracy.",
    linki: [
      { tekst: "kontakt@dia-esport.pl", link: "mailto:kontakt@dia-esport.pl" },
      { tekst: "Discord: link-do-serwera", link: "#" },
      { tekst: "Instagram: @diaesportclub", link: "#" },
      { tekst: "TikTok DiA", link: "https://www.tiktok.com/@dia.official2026?is_from_webapp=1&sender_device=pc" },
    ],
  },
};
