/* Motion: headline reveals, scroll fades, image reveals, liquid hover,
   cursor label and the "published in" marquee. Runs after site.js has rendered. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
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
  document.querySelectorAll(".frame:not(.empty), .video .poster").forEach((f) => f.classList.add("reveal-img"));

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

  /* ---------- Liquid hover on photos (SVG displacement) ---------- */
  if (finePointer) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0";
    svg.innerHTML = `<filter id="liquid" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="4" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    document.body.append(svg);
    const disp = svg.querySelector("feDisplacementMap");
    const turb = svg.querySelector("feTurbulence");
    let raf = 0;
    const ripple = (img) => {
      cancelAnimationFrame(raf);
      img.style.filter = "url(#liquid)";
      const t0 = performance.now(), dur = 900;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        const s = Math.sin(k * Math.PI) * 26;           // up and back down
        disp.setAttribute("scale", s.toFixed(2));
        turb.setAttribute("baseFrequency", `${(0.012 + k * 0.006).toFixed(4)} 0.02`);
        if (k < 1) raf = requestAnimationFrame(step); else img.style.filter = "";
      };
      raf = requestAnimationFrame(step);
    };
    // delegated, so cards re-rendered by the format filter keep the effect
    let lastHost = null;
    document.addEventListener("mouseover", (e) => {
      const host = e.target.closest && e.target.closest(".card, .data-card, .video");
      if (host === lastHost) return;
      lastHost = host;
      const img = host && host.querySelector(".frame img, .poster img");
      if (img) ripple(img);
    });

    /* ---------- Cursor label over clickable images ---------- */
    const cur = document.createElement("div");
    cur.className = "cursor-label"; cur.setAttribute("aria-hidden", "true");
    document.body.append(cur);
    let x = 0, y = 0, cx = 0, cy = 0, on = false;
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%) scale(${on ? 1 : 0})`;
      requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
    const label = (el) =>
      el.closest(".video") ? "Play" : el.closest(".data-card") ? "View" : el.closest(".print") ? "Open PDF" : "Read case";
    document.addEventListener("mouseover", (e) => {
      const f = e.target.closest && e.target.closest(".card .frame, .data-card .frame, .video .poster, .print img");
      if (f) { cur.textContent = label(f); on = true; } else on = false;
    });
    document.addEventListener("mouseleave", () => { on = false; });

    /* Gentle tilt toward the cursor on featured images */
    document.querySelectorAll(".featured .frame, .case-hero .frame").forEach((f) => {
      const img = f.querySelector("img"); if (!img) return;
      f.addEventListener("mousemove", (e) => {
        const r = f.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
        img.style.setProperty("--px", `${(-dx * 14).toFixed(1)}px`);
        img.style.setProperty("--py", `${(-dy * 14).toFixed(1)}px`);
      });
      f.addEventListener("mouseleave", () => { img.style.setProperty("--px", "0px"); img.style.setProperty("--py", "0px"); });
    });
  }
})();
