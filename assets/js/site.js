/* Shared layout + page renderers. Content lives in content.js. */
(function () {
  const S = window.SITE, AX = window.AXES, INV = window.INVESTIGATIONS;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page;

  const NAV = [
    ["index.html", "Home", "home"],
    ["investigations.html", "Investigations", "investigations"],
    ["data.html", "Data & Code", "data"],
    ["audiovisual.html", "Audiovisual", "audiovisual"],
    ["about.html", "About", "about"],
    ["work-with-me.html", "Work with me", "work"],
  ];

  /* ---------- Chrome ---------- */
  function chrome() {
    const current = page === "case" ? "investigations" : page;
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `<div class="wrap">
      <a class="wordmark" href="index.html">${esc(S.name)}</a>
      <button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(([h, l, k]) => `<a href="${h}"${k === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
      </nav></div>`;
    document.querySelector(".page").prepend(header);
    $("#menu-btn").addEventListener("click", (e) => {
      const n = $("#nav"); const open = n.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", open);
    });

    const rail = document.createElement("aside");
    rail.className = "margin-rail"; rail.setAttribute("aria-hidden", "true");
    rail.innerHTML = `<span>${esc(S.name)}</span><span>${esc(S.role)}</span><span>${esc(S.location)} | ${new Date().getFullYear()}</span>`;
    document.body.append(rail);

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `<div class="wrap">
      <div class="footer-top">
        <p class="lede">Have a story that needs digging? Let's talk.</p>
        <div class="footer-links">
          <a class="email" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
          ${S.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}
        </div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><span>${esc(S.role)} · ${esc(S.location)}</span></div>
    </div>`;
    $(".page").append(footer);
  }

  /* ---------- Pieces ---------- */
  const axisTitle = (id) => (AX.find((a) => a.id === id) || {}).title || "";
  const chips = (fs = []) => `<div class="chips">${fs.map((f) => `<span class="chip f-${esc(f)}">${esc(f)}</span>`).join("")}</div>`;
  const frame = (src, alt, cls = "", empty = "Photo to be added") =>
    src ? `<div class="frame ${cls}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></div>`
        : `<div class="frame empty ${cls}"><span>${esc(empty)}</span></div>`;

  /* Photo carousel for case files: inv.gallery = [{ src, caption, credit }] */
  function gallery(inv) {
    const g = inv.gallery || [];
    if (g.length < 2) return `${frame(inv.image, inv.title, inv.imageFit || "")}
          ${inv.imageCaption ? `<p class="carousel-caption"><span class="cap">${esc(inv.imageCaption)}</span> <span class="mono muted credit">${esc(inv.imageCredit || "")}</span></p>`
            : inv.imageCredit ? `<p class="mono muted" style="margin:0">${esc(inv.imageCredit)}</p>` : ""}`;
    const pad = (n) => String(n).padStart(2, "0");
    return `<div class="carousel" data-carousel aria-roledescription="carousel" aria-label="Photos: ${esc(inv.title)}">
      <div class="carousel-track" tabindex="0">
        ${g.map((p, k) => `<figure class="carousel-slide" aria-roledescription="slide" aria-label="${k + 1} of ${g.length}"
            data-caption="${esc(p.caption || "")}" data-credit="${esc(p.credit || inv.imageCredit || "")}">
          <div class="frame ${esc(p.fit || "")}"><img src="${esc(p.src)}" alt="${esc(p.caption || inv.title)}" ${k ? 'loading="lazy"' : ""}></div></figure>`).join("")}
      </div>
      <div class="carousel-bar">
        <span class="mono carousel-count"><b>01</b> / ${pad(g.length)}</span>
        <div class="carousel-dots">${g.map((_, k) => `<button type="button" aria-label="Go to photo ${k + 1}"${k ? "" : ' aria-current="true"'}></button>`).join("")}</div>
        <div class="carousel-nav">
          <button type="button" class="prev" aria-label="Previous photo">←</button>
          <button type="button" class="next" aria-label="Next photo">→</button>
        </div>
      </div>
      <p class="carousel-caption"><span class="cap"></span> <span class="mono muted credit"></span></p>
    </div>`;
  }
  function initCarousels() {
    document.querySelectorAll("[data-carousel]").forEach((c) => {
      const track = c.querySelector(".carousel-track");
      const slides = [...c.querySelectorAll(".carousel-slide")];
      const dots = [...c.querySelectorAll(".carousel-dots button")];
      const count = c.querySelector(".carousel-count b");
      const cap = c.querySelector(".cap"), credit = c.querySelector(".credit");
      let i = 0;
      const show = (k) => {
        i = k;
        count.textContent = String(k + 1).padStart(2, "0");
        dots.forEach((d, n) => d.toggleAttribute("aria-current", n === k));
        cap.textContent = slides[k].dataset.caption;
        credit.textContent = slides[k].dataset.credit;
        c.querySelector(".prev").disabled = k === 0;
        c.querySelector(".next").disabled = k === slides.length - 1;
      };
      const go = (k) => {
        k = Math.max(0, Math.min(slides.length - 1, k));
        track.scrollTo({ left: slides[k].offsetLeft - track.offsetLeft, behavior: "smooth" });
      };
      c.querySelector(".prev").addEventListener("click", () => go(i - 1));
      c.querySelector(".next").addEventListener("click", () => go(i + 1));
      dots.forEach((d, n) => d.addEventListener("click", () => go(n)));
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
      });
      let t;
      track.addEventListener("scroll", () => {
        clearTimeout(t);
        t = setTimeout(() => show(Math.round(track.scrollLeft / track.clientWidth)), 60);
      }, { passive: true });
      show(0);
    });
  }

  function card(inv) {
    return `<a class="card${inv.placeholder ? " is-placeholder" : ""}" href="case.html?id=${encodeURIComponent(inv.id)}">
      ${frame(inv.image, inv.title, inv.imageFit || "")}
      <div class="card-meta"><span>${esc(inv.outlet)} · ${esc(inv.year)}</span><span>${esc(axisTitle(inv.axis))}</span></div>
      <h3 class="card-title">${inv.placeholder ? '<span class="tag-todo">To be added</span> ' : ""}<span class="hl">${esc(inv.title)}</span></h3>
      <p class="card-dek">${esc(inv.dek)}</p>
      ${chips(inv.formats)}
      <div class="card-role"><span class="muted">Role</span><span>${esc(inv.role)}</span></div>
    </a>`;
  }

  /* ---------- Home ---------- */
  function home() {
    $("#hero-name").textContent = S.name;
    $("#hero-tagline").textContent = S.tagline;
    $("#hero-intro").textContent = S.intro;
    $("#hero-meta").innerHTML = [S.role, S.location, AX.map((a) => a.title).join(" / ")].map((t) => `<span class="mono">${esc(t)}</span>`).join("");
    $("#published").innerHTML = `<span class="mono muted">Published in</span>` + S.publishedIn.map((p) => `<strong>${esc(p)}</strong>`).join("");
    const feat = INV.filter((i) => i.featured).slice(0, 4);
    $("#featured").innerHTML = feat.map(card).join("");
  }

  /* ---------- Investigations ---------- */
  function investigations() {
    const wrap = $("#axes"); const bar = $("#filters");
    const formats = [...new Set(INV.flatMap((i) => i.formats))];
    let fmt = "all";
    bar.innerHTML = `<span class="label">Format</span>` +
      ["all", ...formats].map((f) => `<button type="button" data-f="${esc(f)}" aria-pressed="${f === "all"}">${f === "all" ? "All" : esc(f[0].toUpperCase() + f.slice(1))}</button>`).join("");
    function render() {
      wrap.innerHTML = AX.map((a) => {
        const items = INV.filter((i) => i.axis === a.id && (fmt === "all" || i.formats.includes(fmt)));
        if (!items.length) return "";
        return `<section class="axis" id="${esc(a.id)}">
          <div class="axis-head"><h2 class="h2">${esc(a.title)}</h2></div>
          <div class="cards">${items.map(card).join("")}</div></section>`;
      }).join("") || `<p class="body-l" style="padding-block:48px">No investigations in this format yet.</p>`;
    }
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      fmt = b.dataset.f; bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      render();
    });
    render();
  }

  /* ---------- Case file ---------- */
  const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  function pubDate(inv) {
    if (!inv.date) return String(inv.year);
    const [y, m] = inv.date.split("-").map(Number);
    return `${MONTHS[m - 1]} ${y}`;
  }

  function caseFile() {
    const id = new URLSearchParams(location.search).get("id");
    const inv = INV.find((i) => i.id === id) || INV[0];
    document.title = `${inv.title} — ${S.name}`;
    const c = inv.caseFile || {};
    const list = (arr) => arr && arr.length ? `<ol class="case-list">${arr.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ol>` : `<p class="muted">To be added.</p>`;
    const idx = INV.indexOf(inv), next = INV[(idx + 1) % INV.length];
    $("#case").innerHTML = `
      <div class="case-hero">
        <div style="display:grid;gap:24px">
          <a class="eyebrow" href="investigations.html#${esc(inv.axis)}" style="text-decoration:none">${esc(axisTitle(inv.axis))}</a>
          <h1 class="h2">${esc(inv.title)}</h1>
          <p class="body-l">${esc(inv.dek)}</p>
          ${chips(inv.formats)}
          <p class="published-line">Published in <strong>${esc(inv.outlet)}</strong> · ${esc(pubDate(inv))}</p>
          ${inv.funding ? `<p class="mono muted funding-line">${esc(inv.funding)}</p>` : ""}
        </div>
        <div style="display:grid;gap:16px">
          ${gallery(inv)}
        </div>
      </div>
      ${inv.excerpt && inv.excerpt.length ? `<div class="case-body"><h3>From the story</h3><div class="excerpt" lang="${esc(inv.excerptLang || "es")}">${inv.excerpt.map((x) => `<p>${esc(x)}</p>`).join("")}${inv.links && inv.links[0] ? `<a class="arrow-link" href="${esc(inv.links[0].url)}" target="_blank" rel="noopener">${(inv.excerptLang || "es") === "es" ? "Seguir leyendo en" : "Keep reading at"} ${esc(inv.outlet.replace(/ \(print\)$/, ""))}</a>` : ""}</div></div>` : ""}
      ${c.method && c.method.length ? `<div class="case-body"><h3>Method</h3>${list(c.method)}</div>` : ""}
      ${c.sources && c.sources.length ? `<div class="case-body"><h3>Sources</h3><div class="products">${c.sources.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="mono muted">${esc(l.type || "link")}</span><span>${esc(l.label)}</span></a>`).join("")}</div></div>` : ""}
      ${c.team && c.team.length ? `<div class="case-body"><h3>Team</h3><div class="credits" style="max-width:640px"><ul>${c.team.map((t) => `<li><span>${esc(t.name)}</span><span>${esc(t.role)}</span></li>`).join("")}</ul></div></div>` : ""}
      ${inv.print ? `<div class="case-body"><h3>Print edition</h3><a class="print" href="${esc(inv.print.pdf)}" target="_blank" rel="noopener"><img src="${esc(inv.print.image)}" alt="Printed pages of ${esc(inv.title)}" loading="lazy"><span class="mono">${esc(inv.print.caption)} ↗</span></a></div>` : ""}
      <div class="case-body"><h3>Published</h3>${inv.links && inv.links.length ? `<div class="products">${inv.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="mono muted">${esc(l.type || "link")}</span><span>${esc(l.label)}</span></a>`).join("")}</div>` : `<p class="muted">Links to be added.</p>`}</div>
      <div class="section" style="border-bottom:0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px">
        <a class="arrow-link" href="investigations.html">All investigations</a>
        <a class="arrow-link" href="case.html?id=${encodeURIComponent(next.id)}">Next: ${esc(next.title.slice(0, 48))}${next.title.length > 48 ? "…" : ""}</a>
      </div>`;
  }

  /* ---------- Data & code ---------- */
  function data() {
    $("#data-grid").innerHTML = window.DATA_PROJECTS.map((d) => {
      const rel = d.related ? INV.find((i) => i.id === d.related) : null;
      return `<article class="data-card${d.placeholder ? " is-placeholder" : ""}">
        ${frame(d.image, d.title, "wide", "Chart to be added")}
        <div class="inner">
          <div class="card-meta"><span>${esc(d.type)}</span>${d.placeholder ? '<span class="tag-todo">To be added</span>' : ""}</div>
          <h2 class="h3">${esc(d.title)}</h2>
          <p class="card-dek">${esc(d.summary)}</p>
          <dl class="kv">
            <dt>Tools</dt><dd>${esc(d.tools.join(", "))}</dd>
            <dt>Data</dt><dd>${esc(d.data.join(" · "))}</dd>
            ${rel ? `<dt>Story</dt><dd><a href="case.html?id=${encodeURIComponent(rel.id)}">${esc(rel.title)}</a></dd>` : ""}
          </dl>
          ${d.repo ? `<a class="repo" href="${esc(d.repo)}" target="_blank" rel="noopener"><span>${esc(d.repo.replace("https://github.com/", "github / ").replace("/tree/main/", " / "))}</span><span>↗</span></a>`
                   : `<span class="repo missing"><span>Repository to be added</span></span>`}
          ${d.demo ? `<a class="arrow-link" href="${esc(d.demo)}" target="_blank" rel="noopener">${esc(d.demoLabel || "Open map / demo")}</a>` : ""}
        </div></article>`;
    }).join("");
  }

  /* ---------- Audiovisual ---------- */
  function audiovisual() {
    $("#av-list").innerHTML = window.AUDIOVISUAL.map((v) => `
      <article class="av">
        <div style="display:grid;gap:20px">
          <div class="video" data-yt="${esc(v.youtubeId)}">
            <a class="poster" href="${esc(v.url)}" target="_blank" rel="noopener" aria-label="Play ${esc(v.title)}">
              ${v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy">` : v.youtubeId ? `<img src="https://i.ytimg.com/vi/${esc(v.youtubeId)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : ""}
              <span class="play">▶</span>
            </a>
          </div>
          <div class="card-meta"><span>${esc(v.outlet)} · ${esc(v.year)}</span><span>${esc(v.duration)}</span></div>
          <h2 class="h2" style="font-size:clamp(30px,3.6vw,48px)">${esc(v.title)}</h2>
          <p class="body-l">${esc(v.summary)}</p>
        </div>
        <aside class="credits" aria-label="Credits">
          <div class="credits-head"><span>Credits</span><span>${esc(v.year)}</span></div>
          <div class="my">
            <span class="mono muted">My work</span>
            <div class="chips">${v.myRoles.map((r) => `<span class="chip solid">${esc(r)}</span>`).join("")}</div>
            <p style="margin:0">${esc(v.myWork)}</p>
          </div>
          <ul>${v.credits.map((c) => `<li><span>${esc(c.name)}</span><span>${esc(c.role)}</span></li>`).join("")}</ul>
          ${v.funding ? `<p class="mono muted" style="margin:0;padding:12px 18px;border-top:1px solid var(--rule)">${esc(v.funding)}</p>` : ""}
        </aside>
      </article>`).join("");
    // Swap poster for the player on click (keeps pages light)
    document.querySelectorAll(".video[data-yt]").forEach((box) => {
      const id = box.dataset.yt; if (!id) return;
      box.querySelector(".poster").addEventListener("click", (e) => {
        e.preventDefault();
        box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      });
    });
  }

  /* ---------- About ---------- */
  function about() {
    const A = window.ABOUT;
    $("#about-photo").innerHTML = frame(A.portrait, S.name, "tall");
    const bioBox = $("#about-bio");
    const renderBio = (lang) => {
      const paras = lang === "es" && A.bioEs ? A.bioEs : A.bio;
      bioBox.innerHTML = `${A.bioEs ? `<div class="lang-toggle" role="group" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
          <button type="button" data-lang="es" aria-pressed="${lang === "es"}">ES</button></div>` : ""}
        <div class="bio-text" lang="${lang}">${paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`;
      bioBox.querySelectorAll(".lang-toggle button").forEach((b) => b.addEventListener("click", () => renderBio(b.dataset.lang)));
    };
    renderBio("en");
    const ul = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const tl = (arr) => arr.length ? `<ul class="timeline">${arr.map((x) => `<li><span>${esc(x.year)}</span><span>${esc(x.text)}</span></li>`).join("")}</ul>` : `<p class="muted">To be added.</p>`;
    $("#about-lists").innerHTML = `
      <div><h3>Focus</h3>${ul(A.focus)}</div>
      <div><h3>Skills</h3>${ul(A.skills)}<h3 style="margin-top:40px">Languages</h3>${ul(A.languages)}</div>
      <div><h3>Experience</h3>${tl(A.experience)}</div>
      ${A.recognition && A.recognition.length ? `<div><h3>Recognition & grants</h3>${tl(A.recognition)}</div>` : ""}`;
  }

  /* ---------- Work with me ---------- */
  function work() {
    $("#services").innerHTML = window.SERVICES.map((s, i) => `
      <div class="service"><span class="n">0${i + 1}</span><h2 class="h3">${esc(s.title)}</h2><p>${esc(s.text)}</p></div>`).join("");
    const mail = $("#mail"); mail.textContent = S.email; mail.href = `mailto:${S.email}`;
    $("#contact-links").innerHTML = S.socials.map((s) => `<a class="btn ghost" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("") +
      (S.cv ? `<a class="btn" href="${esc(S.cv)}">Download CV</a>` : "");
  }

  chrome();
  ({ home, investigations, case: caseFile, data, audiovisual, about, work }[page] || (() => {}))();
  initCarousels();
})();
