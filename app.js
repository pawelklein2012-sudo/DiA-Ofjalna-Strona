(function () {
  const dane = window.DIA_DANE;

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
    document.title = dane.tytulStrony || dane.nazwaKlubu;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = dane.opisStrony;
    }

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
    renderTeams();
    renderAchievements();
    renderNextMatch();
    renderNews();
    renderPartners();
    renderContact();
  }

  document.addEventListener("DOMContentLoaded", renderPage);
})();
