/* ============================================================
   Wan Lab shared rendering script.
   Reads data from data/*.js and renders nav, footer, and the
   page-specific sections. Pages opt in via <body data-page="...">.
   ============================================================ */

(function () {
  "use strict";

  const S = window.SITE;

  // ---------- helpers ----------

  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // [text](url) → <a>, **text** → <b>
  const mdLinks = (s) =>
    esc(s)
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtDate = (ym) => {
    const [y, m] = ym.split("-");
    return `${MONTHS[parseInt(m, 10) - 1]} ${y}`;
  };

  // Names to bold in author lists: PI, all current members, and past students.
  const labNames = (() => {
    const names = [];
    if (window.PEOPLE) {
      names.push(window.PEOPLE.pi.name);
      (window.PEOPLE.groups || []).forEach((g) => (g.members || []).forEach((m) => names.push(m.name)));
      (window.PEOPLE.pastMentees || []).forEach((m) => names.push(m.name));
      (window.PEOPLE.boldAlso || []).forEach((n) => names.push(n));
    }
    return names;
  })();

  const boldAuthors = (authors) => {
    let html = esc(authors);
    labNames.forEach((n) => {
      html = html.split(esc(n)).join(`<b>${esc(n)}</b>`);
    });
    return html;
  };

  // ---------- nav + footer ----------

  function renderNav() {
    const page = document.body.dataset.page || "";
    const items = [
      ["index.html", "home", "Home"],
      ["people.html", "people", "People"],
      ["research.html", "research", "Research"],
      ["publications.html", "publications", "Publications"],
      ["courses.html", "courses", "Courses"],
      ["news.html", "news", "News"],
      ["join.html", "join", "Join Us"],
    ];
    const nav = document.createElement("header");
    nav.className = "nav";
    nav.innerHTML = `
      <div class="nav-inner">
        <a class="brand" href="index.html">
          <span><span class="brand-mark">${esc(S.shortName)}</span> Lab</span>
          <span class="brand-sub">${esc(S.institution)}</span>
        </a>
        <button class="nav-toggle" aria-label="Menu" aria-expanded="false">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <ul class="nav-links">
          ${items
            .map(
              ([href, key, label]) =>
                `<li><a href="${href}" class="${key === page ? "active" : ""}">${label}</a></li>`
            )
            .join("")}
        </ul>
      </div>`;
    document.body.prepend(nav);
    const toggle = nav.querySelector(".nav-toggle");
    const links = nav.querySelector(".nav-links");
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  function renderFooter() {
    const f = document.createElement("footer");
    f.className = "footer";
    f.innerHTML = `
      <div class="footer-inner">
        <div>
          <h4>${esc(S.name)}</h4>
          <p>${esc(S.expansion)}<br>${esc(S.department)}${S.affiliatedDepartment ? `<br>${esc(S.affiliatedDepartment)}` : ""}<br>${esc(S.institution)}<br>${esc(S.address)}</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
          <div class="footer-links">
            <a href="${esc(S.links.scholar)}">Google Scholar</a>
            <a href="${esc(S.links.github)}">GitHub</a>
            <a href="${esc(S.links.linkedin)}">LinkedIn</a>
            <a href="join.html">Join Us</a>
          </div>
          <p class="footer-note">© ${new Date().getFullYear()} ${esc(S.name)}, ${esc(S.institution)}</p>
        </div>
      </div>`;
    document.body.appendChild(f);
  }

  // ---------- news ----------

  function newsItemHTML(n) {
    return `
      <div class="news-item">
        <span class="news-date">${fmtDate(n.date)}</span>
        <span class="news-tag" data-tag="${esc(n.tag)}">${esc(n.tag)}</span>
        <span class="news-text">${mdLinks(n.text)}</span>
      </div>`;
  }

  function renderNews(el, limit) {
    const items = limit ? window.NEWS.slice(0, limit) : window.NEWS;
    el.innerHTML = `<div class="news-list">${items.map(newsItemHTML).join("")}</div>`;
  }

  // Full news archive: tag filters + year grouping.
  function renderNewsPage(listEl, controlsEl) {
    const TAGS = ["All", "Lab", "Award", "Paper", "Talk", "Workshop", "Teaching", "Service", "Book"];
    let tag = "All";

    function draw() {
      const items = window.NEWS.filter((n) => tag === "All" || n.tag === tag);
      const byYear = {};
      items.forEach((n) => (byYear[n.date.slice(0, 4)] = byYear[n.date.slice(0, 4)] || []).push(n));
      const years = Object.keys(byYear).sort((a, b) => b - a);
      listEl.innerHTML = years
        .map(
          (y) =>
            `<div class="pub-year">${y}</div>` +
            `<div class="news-list">${byYear[y].map(newsItemHTML).join("")}</div>`
        )
        .join("");
      controlsEl.querySelector(".pub-count").textContent =
        `${items.length} item${items.length === 1 ? "" : "s"}`;
    }

    controlsEl.innerHTML =
      TAGS.map(
        (t) => `<button class="pub-filter ${t === "All" ? "active" : ""}" data-tag="${t}">${t}</button>`
      ).join("") + `<span class="pub-count"></span>`;

    controlsEl.querySelectorAll(".pub-filter").forEach((btn) =>
      btn.addEventListener("click", () => {
        tag = btn.dataset.tag;
        controlsEl.querySelectorAll(".pub-filter").forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      })
    );
    draw();
  }

  // ---------- publications ----------

  function pubItemHTML(p, opts) {
    const bold = !opts || opts.bold !== false;
    const titleLink = p.links && (p.links.Paper || Object.values(p.links)[0]);
    const title = titleLink
      ? `<a href="${esc(titleLink)}">${esc(p.title)}</a>`
      : esc(p.title);
    const awards = (p.awards || [])
      .map((a) => `<span class="award-badge">${esc(a)}</span>`)
      .join("");
    const links = Object.entries(p.links || {})
      .map(([k, v]) => `<a href="${esc(v)}">${esc(k)}</a>`)
      .join("");
    return `
      <div class="pub-item${p.type === "preprint" ? " is-preprint" : ""}">
        <div class="pub-title">${title}</div>
        <div class="pub-authors">${bold ? boldAuthors(p.authors) : esc(p.authors)}</div>
        <div class="pub-meta">
          <span class="venue-badge" title="${esc(p.venueFull || "")}">${esc(p.venue)} ${p.year}</span>
          ${awards}
          ${p.note ? `<span class="pub-note">${esc(p.note)}</span>` : ""}
          ${links ? `<span class="pub-links">${links}</span>` : ""}
        </div>
        ${opts && opts.tags ? areaChipsHTML(p) : ""}
      </div>`;
  }

  // Research areas: filter label, chip label, and accent color.
  // Keys match `tags` in data/publications.js; research blocks map
  // via RESEARCH_AREA_TAG (the Chips & VLSI block id is "chips").
  const AREAS = {
    architecture: { label: "Computer Architecture", chip: "Architecture", color: "#0b5cc4" },
    systems: { label: "Systems", chip: "Systems", color: "#0b7570" },
    silicon: { label: "Silicon & Circuits", chip: "Silicon", color: "#a0520f" },
    arch2: { label: "Agentic AI for Design", chip: "Agentic AI for Design", color: "#6c4cb3" },
  };
  const RESEARCH_AREA_TAG = { architecture: "architecture", systems: "systems", chips: "silicon", arch2: "arch2" };

  const areaChipsHTML = (p) => {
    const tags = (p.tags || []).filter((t) => AREAS[t]);
    if (!tags.length) return "";
    const chips = tags
      .map(
        (t) =>
          `<a class="area-chip" style="--chip:${AREAS[t].color}" data-area="${t}" ` +
          `href="publications.html?area=${t}" title="All ${esc(AREAS[t].label)} publications">${esc(AREAS[t].chip)}</a>`
      )
      .join("");
    return `<div class="pub-tags">${chips}</div>`;
  };

  function renderPublicationsPage(listEl, controlsEl) {
    const listedPubs = window.PUBLICATIONS.filter((p) => !p.researchOnly);
    const FILTERS = [
      ["all", "All"],
      ["selected", "Selected"],
      ...Object.entries(AREAS).map(([k, a]) => [k, a.label]),
    ];
    const counts = {
      all: listedPubs.length,
      selected: listedPubs.filter((p) => p.selected).length,
    };
    Object.keys(AREAS).forEach((k) => {
      counts[k] = listedPubs.filter((p) => (p.tags || []).includes(k)).length;
    });

    // Initial state comes from the URL (?area=...&q=...) so any
    // filtered view is linkable and shareable.
    const params = new URLSearchParams(location.search);
    let area = FILTERS.some(([k]) => k === params.get("area")) ? params.get("area") : "all";
    let query = (params.get("q") || "").trim();

    let urlTimer;
    function syncUrl() {
      clearTimeout(urlTimer);
      urlTimer = setTimeout(() => {
        const url = new URL(location.href);
        if (area === "all") url.searchParams.delete("area");
        else url.searchParams.set("area", area);
        if (query) url.searchParams.set("q", query);
        else url.searchParams.delete("q");
        history.replaceState(null, "", url);
      }, 150);
    }

    function matches(p) {
      if (area === "selected" && !p.selected) return false;
      if (area !== "all" && area !== "selected" && !(p.tags || []).includes(area)) return false;
      if (query) {
        const hay = `${p.title} ${p.authors} ${p.venue} ${p.venueFull || ""} ${p.year}`.toLowerCase();
        if (!query.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      return true;
    }

    function draw() {
      const pubs = listedPubs.filter(matches);
      const byYear = {};
      pubs.forEach((p) => (byYear[p.year] = byYear[p.year] || []).push(p));
      const years = Object.keys(byYear).sort((a, b) => b - a);
      listEl.innerHTML = pubs.length
        ? years
            .map(
              (y) =>
                `<div class="pub-year">${y}<span class="pub-year-count">${byYear[y].length} paper${byYear[y].length === 1 ? "" : "s"}</span></div>` +
                byYear[y].map((p) => pubItemHTML(p, { tags: true })).join("")
            )
            .join("")
        : `<p class="pub-empty">No publications match. Try a different search or filter.</p>`;
      controlsEl.querySelector(".pub-count").textContent =
        `${pubs.length} publication${pubs.length === 1 ? "" : "s"}`;
    }

    function setArea(next) {
      area = next;
      controlsEl.querySelectorAll(".pub-filter").forEach((b) =>
        b.classList.toggle("active", b.dataset.area === area)
      );
      draw();
      syncUrl();
    }

    controlsEl.innerHTML =
      FILTERS.map(
        ([k, label]) =>
          `<button class="pub-filter ${k === area ? "active" : ""}" data-area="${k}">${label}<span class="pub-filter-count">${counts[k]}</span></button>`
      ).join("") +
      `<input class="pub-search" type="search" placeholder="Search title, author, venue…" aria-label="Search publications" value="${esc(query)}">` +
      `<span class="pub-count" aria-live="polite"></span>`;

    controlsEl.querySelectorAll(".pub-filter").forEach((btn) =>
      btn.addEventListener("click", () => setArea(btn.dataset.area))
    );
    controlsEl.querySelector(".pub-search").addEventListener("input", (e) => {
      query = e.target.value.trim();
      draw();
      syncUrl();
    });

    // Area chips inside the list filter in place instead of reloading.
    listEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".area-chip");
      if (!chip) return;
      e.preventDefault();
      setArea(chip.dataset.area);
    });

    draw();
  }

  function renderBooks(el) {
    el.innerHTML = window.BOOKS.map(
      (b) => `
      <div class="book-card">
        <h3>${esc(b.title)}</h3>
        <div class="book-meta">${boldAuthors(b.authors)} · ${esc(b.venue)}, ${b.year}</div>
        <p>${esc(b.blurb)}</p>
        <div class="pub-links">${Object.entries(b.links)
          .map(([k, v]) => `<a href="${esc(v)}">${esc(k)}</a>`)
          .join("")}</div>
      </div>`
    ).join("");
  }

  function renderCollaborators(el) {
    // Home page marquee. Entries in SITE.collaborators are either a
    // plain string (text wordmark) or { name, logo } (logo image).
    // Items are duplicated once so the -50% keyframe loops seamlessly.
    const orgs = (S.collaborators || []).map((c) => (typeof c === "string" ? { name: c } : c));
    if (!orgs.length) return;
    const item = (o, hidden) =>
      `<span class="collab-item"${hidden ? ' aria-hidden="true"' : ""}>${
        o.logo ? `<img src="${esc(o.logo)}" alt="${hidden ? "" : esc(o.name)}">` : esc(o.name)
      }</span>`;
    el.innerHTML = `<div class="collab-track">${orgs.map((o) => item(o, false)).join("")}${orgs
      .map((o) => item(o, true))
      .join("")}</div>`;
  }

  // ---------- research ----------

  function renderPillars(el) {
    el.innerHTML = window.RESEARCH.map((r, i) => {
      const tag = RESEARCH_AREA_TAG[r.id];
      const style = tag ? ` style="--area-color:${AREAS[tag].color}"` : "";
      return `
      <a class="pillar"${style} href="research.html#${r.id}">
        <div class="pillar-num">0${i + 1}</div>
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.short)}</p>
      </a>`;
    }).join("");
  }

  function renderResearchPage(el) {
    const pubById = {};
    window.PUBLICATIONS.forEach((p) => (pubById[p.id] = p));
    el.innerHTML = window.RESEARCH.map((r) => {
      const reps = (r.pubs || [])
        .map((id) => pubById[id])
        .filter(Boolean)
        .map((p) => {
          const link = p.links && (p.links.Paper || Object.values(p.links)[0]);
          const t = link ? `<a href="${esc(link)}">${esc(p.title)}</a>` : esc(p.title);
          return `<div class="rep-pub">${t}<span class="rep-venue">${esc(p.venue)} ${p.year}</span></div>`;
        })
        .join("");
      const tag = RESEARCH_AREA_TAG[r.id];
      const style = tag ? ` style="--area-color:${AREAS[tag].color}"` : "";
      const moreLink = tag
        ? `<a class="research-more" href="publications.html?area=${tag}">All ${esc(AREAS[tag].label)} publications →</a>`
        : "";
      return `
      <div class="research-block" id="${r.id}"${style}>
        <h2>${esc(r.title)}</h2>
        ${r.subtitle ? `<div class="research-sub">${esc(r.subtitle)}</div>` : ""}
        <p class="research-long">${esc(r.long)}</p>
        <div class="keywords">${r.keywords.map((k) => `<span class="keyword">${esc(k)}</span>`).join("")}</div>
        <div class="rep-pubs">${reps}</div>
        ${moreLink}
      </div>`;
    }).join("");
  }

  // ---------- courses ----------

  function renderCoursesPage(currentEl, pastEl) {
    const courses = window.COURSES || [];

    currentEl.innerHTML = courses
      .filter((c) => c.current)
      .map((c) => {
        const meta = (c.meta || [])
          .map(([k, v]) => `<div class="course-meta-item"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
          .join("");
        const modules = (c.modules || [])
          .map((m) => {
            const color = AREAS[m.area] ? AREAS[m.area].color : "";
            return `
            <div class="course-module"${color ? ` style="--area-color:${color}"` : ""}>
              <div class="course-module-num">${esc(m.num)}</div>
              <h3>${esc(m.title)}</h3>
              <p>${esc(m.desc)}</p>
            </div>`;
          })
          .join("");
        const topics = (c.topics || [])
          .map((t) => `<span class="keyword">${esc(t)}</span>`)
          .join("");
        return `
        <article class="course-card">
          <div class="course-term">
            <span class="course-term-badge">${esc(c.term)}</span>
            <span>${esc(c.institution)}</span>
            ${c.role ? `<span>${esc(c.role)}</span>` : ""}
          </div>
          <h2 class="course-title">
            <span class="course-code">${esc(c.code)}</span>
            ${esc(c.title)}
          </h2>
          ${c.subtitle ? `<div class="course-sub">${esc(c.subtitle)}</div>` : ""}
          ${c.blurb ? `<p class="course-blurb">${esc(c.blurb)}</p>` : ""}
          ${meta ? `<dl class="course-meta">${meta}</dl>` : ""}
          ${modules ? `<div class="course-modules">${modules}</div>` : ""}
          ${topics ? `<div class="keywords course-topics">${topics}</div>` : ""}
          ${
            c.url
              ? `<a class="btn btn-primary" href="${esc(c.url)}" target="_blank" rel="noopener">Course website →</a>`
              : ""
          }
        </article>`;
      })
      .join("");

    const past = courses.filter((c) => !c.current);
    pastEl.innerHTML = past.length
      ? `
      <section class="section">
        <div class="section-head">
          <div>
            <div class="eyebrow">Archive</div>
            <h2>Previous teaching</h2>
          </div>
        </div>
        <div class="past-courses">
          ${past
            .map((c) => {
              const name = `${esc(c.code)}: ${esc(c.title)}`;
              return `
              <div class="past-course">
                <span class="past-course-term">${esc(c.term)}</span>
                <span>
                  <span class="past-course-title">${
                    c.url
                      ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${name}</a>`
                      : name
                  }</span>
                  <span class="past-course-meta">${esc(c.institution)}${
                    c.role ? " · " + esc(c.role) : ""
                  }</span>
                </span>
              </div>`;
            })
            .join("")}
        </div>
      </section>`
      : "";
  }

  // ---------- people ----------

  // Icon links on member cards: homepage (LinkedIn is used only when
  // there is no personal site), Google Scholar, and email. An entry
  // with no matching data is simply left out.
  const PERSON_ICONS = {
    website:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.8 2.4 15.2 0 18"/><path d="M12 3c-2.4 2.8-2.4 15.2 0 18"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3z"/><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 5.5 8.5-5.5"/></svg>',
  };

  function personIconsHTML(m) {
    const L = m.links || {};
    const items = [];
    // [svg key, modifier class for the brand color, href, label]
    if (L.Website) items.push(["website", "is-site", L.Website, "Homepage"]);
    else if (L.LinkedIn) items.push(["website", "is-linkedin", L.LinkedIn, "LinkedIn"]);
    if (L.Scholar) items.push(["scholar", "is-scholar", L.Scholar, "Google Scholar"]);
    if (m.email) items.push(["email", "is-email", `mailto:${m.email}`, "Email"]);
    if (!items.length) return "";
    const html = items
      .map(
        ([icon, mod, href, label]) =>
          `<a class="icon-link ${mod}" href="${esc(href)}" title="${esc(label)}" aria-label="${esc(m.name)}: ${esc(label)}">${PERSON_ICONS[icon]}</a>`
      )
      .join("");
    return `<div class="person-links">${html}</div>`;
  }

  function renderPeoplePage(piEl, groupsEl) {
    const pi = window.PEOPLE.pi;
    piEl.innerHTML = `
      <div class="pi-card">
        <div class="pi-photo"><img src="${esc(pi.photo)}" alt="${esc(pi.name)}"></div>
        <div>
          <div class="pi-name">${esc(pi.name)}</div>
          <div class="pi-role">${esc(pi.role)} at ${esc(S.institution)}<br>${esc(S.department)}${S.affiliatedDepartment ? `<br>${esc(S.affiliatedDepartment)}` : ""}</div>
          <div class="pi-bio">${pi.bio.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
          <div class="pi-links">${Object.entries(pi.links)
            .map(([k, v]) => `<a href="${esc(v)}">${esc(k)}</a>`)
            .join("")}</div>
          <div class="pi-email"><a href="mailto:${esc(pi.email)}">${esc(pi.email)}</a></div>
          ${pi.office ? `<div class="pi-office">${esc(pi.office)}</div>` : ""}
        </div>
      </div>`;

    const menteesHTML = (() => {
      const rows = window.PEOPLE.pastMentees || [];
      if (!rows.length) return "";
      return `
        <div class="people-group">
          <h2>Past Students</h2>
          ${window.PEOPLE.pastMenteesNote ? `<p class="group-note">${esc(window.PEOPLE.pastMenteesNote)}</p>` : ""}
          <div class="table-scroll">
            <table class="mentee-table">
              <thead>
                <tr><th>Name</th><th>Years</th><th>Background</th><th>Selected work</th><th>Next</th></tr>
              </thead>
              <tbody>
                ${rows
                  .map((m) => {
                    const name = m.link ? `<a href="${esc(m.link)}">${esc(m.name)}</a>` : esc(m.name);
                    return `<tr>
                      <td class="mentee-name">${name}</td>
                      <td class="mentee-years">${esc(m.years || "")}</td>
                      <td>${esc(m.background || "")}</td>
                      <td class="mentee-highlight">${esc(m.highlight || "")}</td>
                      <td>${m.next ? "→ " + esc(m.next) : ""}</td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    })();

    groupsEl.innerHTML = (window.PEOPLE.groups || [])
      .filter((g) => (g.members || []).length > 0)
      .map(
        (g) => `
        <div class="people-group">
          <h2>${esc(g.title)}</h2>
          <div class="people-grid">
            ${g.members
              .map((m) => {
                const avatar = m.photo
                  ? `<img class="avatar" src="${esc(m.photo)}" alt="${esc(m.name)}">`
                  : `<div class="monogram">${esc(m.name.trim()[0] || "?")}</div>`;
                const links = personIconsHTML(m);
                return `
                <div class="person">
                  ${avatar}
                  <h3>${esc(m.name)}</h3>
                  <div class="person-role">${esc(m.role || "")}${m.destination ? " " + esc(m.destination) : ""}</div>
                  ${m.note ? `<div class="person-note">${esc(m.note)}</div>` : ""}
                  ${m.edu ? `<div class="person-edu">${esc(m.edu)}</div>` : ""}
                  ${m.interests ? `<div class="person-interests">${esc(m.interests)}</div>` : ""}
                  ${links}
                </div>`;
              })
              .join("")}
          </div>
        </div>`
      )
      .join("") + menteesHTML;
  }

  // ---------- page dispatch ----------

  document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    renderFooter();

    const page = document.body.dataset.page;

    if (page === "home") {
      renderPillars(document.getElementById("pillars"));
      renderNews(document.getElementById("home-news"), 10);
      renderCollaborators(document.getElementById("collaborators"));
    }
    if (page === "news") {
      renderNewsPage(
        document.getElementById("all-news"),
        document.getElementById("news-controls")
      );
    }
    if (page === "publications") {
      renderPublicationsPage(
        document.getElementById("pub-list"),
        document.getElementById("pub-controls")
      );
      renderBooks(document.getElementById("books"));
    }
    if (page === "research") {
      renderPillars(document.getElementById("research-pillars"));
      renderResearchPage(document.getElementById("research-blocks"));
    }
    if (page === "courses") {
      renderCoursesPage(
        document.getElementById("courses-current"),
        document.getElementById("courses-past")
      );
    }
    if (page === "people") {
      renderPeoplePage(
        document.getElementById("pi"),
        document.getElementById("people-groups")
      );
    }
  });
})();
