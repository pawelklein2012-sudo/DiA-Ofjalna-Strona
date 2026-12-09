(function () {
  const daneBaza = window.DIA_DANE;
  let dane = daneBaza;

  if (!dane) {
    return;
  }

  const byId = (id) => document.getElementById(id);

  function element(tag, className, text) {
    const node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    if (text !== undefined && text !== null) {
      node.textContent = text;
    }

    return node;
  }

  function setText(id, value) {
    const node = byId(id);

    if (node) {
      node.textContent = value || "";
    }
  }

  function setLogo(selector) {
    document.querySelectorAll(selector).forEach((image) => {
      image.src = dane.logo;
      image.alt = dane.nazwaKlubu ? `Logo ${dane.nazwaKlubu}` : "";
    });
  }

  const supportedLanguages = ["he", "uk", "pl", "en", "ru"];

  function getLanguage() {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (supportedLanguages.includes(requested)) return requested;
    try {
      const saved = localStorage.getItem("dia-language");
      if (supportedLanguages.includes(saved)) return saved;
    } catch {}

    const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
    for (const browserLanguage of browserLanguages) {
      const code = browserLanguage.split("-")[0].toLowerCase();
      if (supportedLanguages.includes(code)) return code;
    }
    return "he";
  }

  function translateData(value, translations) {
    if (typeof value === "string") return translations[value] || value;
    if (Array.isArray(value)) return value.map((item) => translateData(item, translations));
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateData(item, translations)]));
    }
    return value;
  }

  function applyStaticTranslations(language) {
    const pack = window.DIA_I18N?.[language] || window.DIA_I18N?.he;
    const dictionary = { ...(pack?.strings || {}), ...(pack?.ui || {}) };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const source = node.nodeValue.trim();
      if (dictionary[source]) node.nodeValue = node.nodeValue.replace(source, dictionary[source]);
    }
    document.documentElement.lang = language;
    document.documentElement.dir = pack?.dir || "ltr";
    document.querySelectorAll("[placeholder]").forEach((input) => {
      if (dictionary[input.placeholder]) input.placeholder = dictionary[input.placeholder];
    });
    document.querySelectorAll(".language-option").forEach((button) => {
      const selected = button.dataset.language === language;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.addEventListener("click", () => {
        const selectedLanguage = button.dataset.language;
        if (!supportedLanguages.includes(selectedLanguage)) return;
        try { localStorage.setItem("dia-language", selectedLanguage); } catch {}
        const url = new URL(window.location.href);
        url.searchParams.set("lang", selectedLanguage);
        window.location.assign(url);
      });
    });
  }

  function setupRecruitmentForm(language) {
    const form = byId("recruitment-form");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = new FormData(form);
      const subject = encodeURIComponent("DiA E-Sport Club — zgłoszenie rekrutacyjne");
      const body = encodeURIComponent(`Nick / imię: ${fields.get("name")}\nE-mail: ${fields.get("email")}\nGra i doświadczenie:\n${fields.get("experience")}\n\nJęzyk strony: ${language}`);
      window.location.href = `mailto:bartekmamalego2@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  function renderLinks(containerId, links, className) {
    const container = byId(containerId);

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...links.map((link) => {
        const anchor = element("a", className, link.tekst);
        anchor.href = link.link;
        return anchor;
      })
    );
  }

  function renderStats() {
    const container = byId("stats");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.statystyki.map((statystyka) => {
        const article = element("article");
        article.append(
          element("strong", "", statystyka.wartosc),
          element("span", "", statystyka.opis)
        );
        return article;
      })
    );
  }

  function renderTimeline() {
    const container = byId("timeline");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.historia.osCzasu.map((wpis) => {
        const article = element("article");
        const content = element("div");
        content.append(element("h3", "", wpis.tytul), element("p", "", wpis.opis));
        article.append(element("span", "", wpis.rok), content);
        return article;
      })
    );
  }

  function renderLeagueLinks() {
    const container = byId("league-links");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.liga.linki.map((link) => {
        const anchor = element("a", "", link.tekst);
        anchor.href = link.link;
        anchor.target = "_blank";
        anchor.rel = "noreferrer";
        return anchor;
      })
    );
  }

  function renderLeagueStats() {
    const container = byId("league-stats");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.liga.statystyki.map((statystyka) => {
        const article = element("article");
        article.append(
          element("strong", "", statystyka.wartosc),
          element("span", "", statystyka.opis)
        );
        return article;
      })
    );
  }

  function renderLeagueLive() {
    const container = byId("league-live");
    const live = dane.liga.live;

    if (!container || !live) {
      return;
    }

    const items = [element("span", "status", live.status)];
    if (live.data || live.format) items.push(element("p", "", [live.data, live.liga, live.format].filter(Boolean).join(" • ")));
    if (live.gospodarz && live.rywal) {
      const versus = element("div", "league-live-match");
      versus.append(element("strong", "", live.gospodarz), element("span", "", live.wynik || "vs"), element("strong", "", live.rywal));
      items.push(versus);
    }
    container.replaceChildren(...items);
  }

  function renderLeagueDivisions() {
    const container = byId("league-divisions");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.liga.dywizje.map((dywizja) => element("span", "", dywizja))
    );
  }

  function renderLeagueTeam() {
    const container = byId("league-team-card");
    const team = dane.liga.druzyna;

    if (!container || !team) {
      return;
    }

    const link = element("a", "", "Profil w Starter League");
    link.href = team.profil;
    link.target = "_blank";
    link.rel = "noreferrer";

    const meta = element("div", "league-team-meta");
    [
      ["Liga", team.liga],
      ["Status", team.status],
      ["Bilans", team.bilans],
      ["Zawodnicy", team.zawodnicy],
      ["Kapitan", team.kapitan],
      ["ID drużyny", team.id],
    ].forEach(([label, value]) => {
      const item = element("div");
      item.append(element("span", "", label), element("strong", "", value));
      meta.append(item);
    });

    container.replaceChildren(
      element("span", "game-label", "Nasza drużyna"),
      element("h3", "", team.nazwa),
      element("p", "", team.opis),
      meta,
      link
    );
  }

  function renderLeagueRules() {
    const container = byId("league-rules");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.liga.zasady.map((zasada) => element("li", "", zasada))
    );
  }

  function renderLeagueRows(containerId, rows, mapper) {
    const container = byId(containerId);

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...rows.map((row) => {
        const item = element("div", "league-row");
        const mapped = mapper(row);
        item.append(
          element("span", "", mapped.label),
          element("strong", "", mapped.title),
          element("small", "", mapped.meta)
        );
        return item;
      })
    );
  }

  function renderFixtures(containerId, fixtures) {
    const container = byId(containerId);

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...fixtures.map((fixture) => {
        const item = element("div", "fixture-item");
        item.append(
          element("span", "", `${fixture.data}${fixture.godzina ? ` • ${fixture.godzina}` : ""}`),
          element("strong", "", fixture.mecz),
          element("small", "", fixture.liga)
        );
        return item;
      })
    );
  }

  function renderLeaguePartner() {
    const container = byId("league-partner");
    const partner = dane.liga.partner;

    if (!container || !partner) {
      return;
    }

    const link = element("a", "", "Przejdź do partnera");
    link.href = partner.link;
    link.target = "_blank";
    link.rel = "noreferrer";

    container.replaceChildren(
      element("span", "game-label", "Źródło danych"),
      element("h3", "", partner.nazwa),
      element("p", "", partner.opis),
      link
    );
  }

  function renderLeague() {
    if (!dane.liga) {
      return;
    }

    setText("league-eyebrow", dane.liga.etykieta);
    setText("league-title", dane.liga.naglowek);
    setText("league-text", dane.liga.opis);
    setText("league-updated", dane.liga.aktualizacja);

    renderLeagueLinks();
    renderLeagueStats();
    renderLeagueLive();
    renderLeagueTeam();
    renderLeagueDivisions();
    renderLeagueRules();
    renderLeagueRows("league-leaders", dane.liga.liderzy, (lider) => ({
      label: lider.dywizja,
      title: lider.druzyna,
      meta: `${lider.punkty} • ${lider.bilans} • ${lider.rd}`,
    }));
    renderLeagueRows("league-player-ranking", dane.liga.rankingGraczy, (gracz) => ({
      label: gracz.dywizja,
      title: gracz.nick,
      meta: `${gracz.druzyna} • ${gracz.rating} • ${gracz.kd} • ${gracz.adr}`,
    }));
    renderFixtures("league-upcoming", dane.liga.nadchodzace);
    renderFixtures("league-results", dane.liga.ostatnieWyniki);
    renderLeaguePartner();
  }

  function renderTeams() {
    const container = byId("team-grid");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.sklady.sekcje.map((sekcja) => {
        const article = element(
          "article",
          sekcja.wyrozniona ? "team-card accent-card" : "team-card"
        );
        const list = element("ul");

        sekcja.osoby.forEach((osoba) => {
          const item = element("li");
          const playerName = element("strong", "player-name", osoba.nick);

          if (osoba.kapitan) {
            playerName.append(element("span", "captain-badge", "C"));
          }

          item.append(playerName, element("span", "", osoba.rola));
          list.append(item);
        });

        article.append(
          element("span", "game-label", sekcja.etykieta),
          element("h3", "", sekcja.nazwa),
          list
        );
        return article;
      })
    );
  }

  function renderAchievements() {
    const container = byId("achievement-grid");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.osiagniecia.lista.map((osiagniecie) => {
        const article = element("article", "achievement-card");
        article.append(
          element("span", "", osiagniecie.numer),
          element("h3", "", osiagniecie.tytul),
          element("p", "", osiagniecie.opis)
        );
        return article;
      })
    );
  }

  function renderNextMatch() {
    const mecz = dane.mecze.nastepnyMecz;

    setText("match-status", mecz.status);
    setText("match-home", mecz.gospodarz);
    setText("match-away", mecz.rywal);
    setText("match-date", `Data: ${mecz.data}`);
    setText("match-league", `Rozgrywki: ${mecz.rozgrywki}`);
  }

  function renderNews() {
    const container = byId("news-list");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.mecze.aktualnosci.map((news) => {
        const article = element("article");
        const time = element("time", "", news.dataWidoczna);
        time.dateTime = news.dataISO;
        article.append(time, element("h3", "", news.tytul), element("p", "", news.opis));
        return article;
      })
    );
  }

  function renderPartners() {
    const container = byId("partner-strip");

    if (!container) {
      return;
    }

    container.replaceChildren(
      ...dane.partnerzy.lista.map((partner) => {
        const tag = partner.link && partner.link !== "#" ? "a" : "span";
        const node = element(tag, "", partner.nazwa);

        if (tag === "a") {
          node.href = partner.link;
        }

        return node;
      })
    );
  }

  function renderContact() {
    renderLinks("contact-panel", dane.kontakt.linki);
  }

  function renderPage() {
    const language = getLanguage();
    const pack = window.DIA_I18N?.[language] || window.DIA_I18N?.he;
    dane = translateData(daneBaza, pack?.strings || {});
    document.title = dane.tytulStrony || dane.nazwaKlubu;
    const canonical = document.getElementById("canonical-link");
    if (canonical) canonical.href = `https://di-a-e-sport-club.vercel.app/?lang=${language}`;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = dane.opisStrony;
    }
    const socialDescription = document.querySelector('meta[property="og:description"]');
    if (socialDescription) socialDescription.content = dane.opisStrony;

    const brand = document.querySelector(".brand");
    if (brand) {
      brand.setAttribute("aria-label", `${dane.nazwaKlubu} - strona główna`);
    }

    setText("brand-name", dane.nazwaKlubu);
    setText("hero-eyebrow", dane.start.etykieta);
    setText("hero-title", dane.start.naglowek);
    setText("hero-text", dane.start.opis);
    setText("history-eyebrow", dane.historia.etykieta);
    setText("history-title", dane.historia.naglowek);
    setText("history-text", dane.historia.opis);
    setText("zone-eyebrow", dane.strefa.etykieta);
    setText("zone-title", dane.strefa.naglowek);
    setText("zone-text", dane.strefa.opis);
    setText("teams-eyebrow", dane.sklady.etykieta);
    setText("teams-title", dane.sklady.naglowek);
    setText("teams-text", dane.sklady.opis);
    setText("achievements-eyebrow", dane.osiagniecia.etykieta);
    setText("achievements-title", dane.osiagniecia.naglowek);
    setText("matches-eyebrow", dane.mecze.etykieta);
    setText("matches-title", dane.mecze.naglowek);
    setText("partners-eyebrow", dane.partnerzy.etykieta);
    setText("partners-title", dane.partnerzy.naglowek);
    setText("contact-eyebrow", dane.kontakt.etykieta);
    setText("contact-title", dane.kontakt.naglowek);
    setText("footer-brand", dane.nazwaKlubu);
    setText("footer-copy", `© ${dane.rokStopki}. Wszystkie prawa zastrzeżone.`);

    renderLinks("main-nav", dane.nawigacja);
    renderLinks("hero-actions", dane.start.przyciski, "button");

    document.querySelectorAll("#hero-actions .button").forEach((button, index) => {
      const styl = dane.start.przyciski[index]?.styl || "secondary";
      button.classList.add(styl);
    });

    setLogo(".brand img, .logo-frame img");
    document.querySelector(".logo-frame img")?.setAttribute("alt", "");

    renderStats();
    renderTimeline();
    renderLeague();
    renderTeams();
    renderAchievements();
    renderNextMatch();
    renderNews();
    renderPartners();
    renderContact();
    applyStaticTranslations(language);
    setupRecruitmentForm(language);
  }

  document.addEventListener("DOMContentLoaded", renderPage);
})();

