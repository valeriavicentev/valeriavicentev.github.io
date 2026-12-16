/* Motion: headline reveals, scroll fades, image reveals and the
   "published in" marquee. Runs after site.js has rendered. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
  if (reduce) return;
  root.classList.add("js-anim");

  /* ---------- Split headlines into masked words ---------- */
  function splitWords(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.append(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const inner = document.createElement("span"); inner.textContent = p;
            inner.style.setProperty("--i", i++);
            w.append(inner); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    };
    walk(el);
    el.classList.add("split");
  }

  /* Hero name: letters that react to the cursor */
  function splitLetters(el) {
    const text = el.textContent.trim();
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((word, wi) =>
      `<span class="w" aria-hidden="true"><span style="--i:${wi}">${[...word].map((c) => `<span class="ch">${c}</span>`).join("")}</span></span>`
    ).join(" ");
    el.classList.add("split", "letters");
  }

  const hero = document.getElementById("hero-name");
  if (hero) { hero.classList.remove("rise", "d1"); splitLetters(hero); }
  document.querySelectorAll(".display:not(#hero-name), .h2, .case-hero h1").forEach(splitWords);

  /* ---------- What fades in on scroll ---------- */
  const fadeSel = [
    ".lede", ".hero-grid > *", ".hero-meta", ".published", ".eyebrow", ".axis-head p",
    ".card", ".data-card", ".case-body", ".dossier", ".credits", ".av-meta",
    ".service", ".about-grid > *", ".contact-block", ".filters", ".print", ".footer-top > *",
  ].join(",");
  document.querySelectorAll(fadeSel).forEach((el) => {
    if (el.closest(".split")) return;
    el.classList.add("reveal");
  });
  // stagger siblings inside grids
  document.querySelectorAll(".cards, .featured, .data-grid, .services").forEach((g) =>
    [...g.children].forEach((c, k) => c.style.setProperty("--d", `${(k % 3) * 90}ms`)));

  /* Images open from a smaller window and settle */
  document.querySelectorAll(".frame:not(.empty):not(.carousel .frame), .video .poster, .carousel-track").forEach((f) => f.classList.add("reveal-img"));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".split, .reveal, .reveal-img").forEach((el) => io.observe(el));

  /* ---------- Published-in marquee ---------- */
  const pub = document.getElementById("published");
  if (pub) {
    const label = pub.querySelector(".mono");
    const names = [...pub.querySelectorAll("strong")].map((s) => s.outerHTML).join('<span class="dot">✳</span>');
    const run = `<span class="run">${names}<span class="dot">✳</span></span>`;
    pub.innerHTML = "";
    if (label) pub.append(label);
    const track = document.createElement("div");
    track.className = "marquee";
    track.innerHTML = `<div class="marquee-track">${run.repeat(4)}</div>`;
    pub.append(track);
    pub.classList.add("has-marquee");
  }

})();
