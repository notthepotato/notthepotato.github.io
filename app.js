(() => {
  const P = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const narrowMQ = matchMedia("(max-width: 720px)");

  const all = [...P.featured, ...P.more, ...P.bench];
  const filters = P.filters.map((f) => ({ ...f, n: all.filter((p) => p.tags.includes(f.id)).length }));
  let active = null;

  // "A, B and C"
  const list = (items) =>
    items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  /* ---------- project list ---------- */

  function highlightAsm(text) {
    const reg = /^(zero|ra|sp|gp|tp|t[0-6]|s[0-9]|s1[01]|a[0-7]|x\d+)$/;
    return text
      .split("\n")
      .map((line) => {
        const hash = line.indexOf("#");
        const code = hash >= 0 ? line.slice(0, hash) : line;
        const comment = hash >= 0 ? line.slice(hash) : "";
        let first = true;
        const html = code
          .split(/([A-Za-z_][\w.]*:?|-?\d+)/)
          .map((tok, i) => {
            if (i % 2 === 0) return esc(tok);
            if (tok.endsWith(":")) return `<span class="l">${esc(tok)}</span>`;
            if (/^-?\d+$/.test(tok)) return `<span class="n">${tok}</span>`;
            if (first) { first = false; return `<span class="m">${esc(tok)}</span>`; }
            if (reg.test(tok)) return `<span class="r">${tok}</span>`;
            return `<span class="l">${esc(tok)}</span>`;
          })
          .join("");
        return html + (comment ? `<span class="c">${esc(comment)}</span>` : "");
      })
      .join("\n");
  }

  function fpgaSVG() {
    // Illustration only: a bird holding course between pipes, and a steady output trace below.
    const ripple = [];
    for (let x = 78; x <= 462; x += 6) ripple.push(`${x},${(262 + Math.sin(x / 5) * 1.6).toFixed(1)}`);
    const px = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
    const bx = 206, by = 112, s = 7;
    const bird = [
      [2, 0, 3, 1, "#E6E6E6"], [1, 1, 4, 1, "#E6E6E6"], [5, 1, 1, 1, "#000000"],
      [0, 2, 6, 1, "#E6E6E6"], [0, 2, 2, 1, "#9E9E9E"], [1, 3, 4, 1, "#E6E6E6"],
      [5, 3, 2, 1, "#FFFFFF"], [2, 4, 3, 1, "#E6E6E6"],
    ].map(([x, y, w, h, c]) => px(bx + x * s, by + y * s, w * s, h * s, c)).join("");
    const trail = [[150, 150], [166, 140], [182, 133], [198, 129]]
      .map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="5" fill="#555555"/>`).join("");
    const pipe = (x, top, gapTop, gapBot) =>
      px(x, 0, 46, top, "#4A4A4A") + px(x - 5, top - 14, 56, 14, "#6E6E6E") +
      px(x, gapBot, 46, 230 - gapBot, "#4A4A4A") + px(x - 5, gapBot, 56, 14, "#6E6E6E");
    return `<svg viewBox="0 0 480 300" role="img" aria-label="Illustration: a pixel bird flying between pipes, the score in the corner, and a steady output-voltage trace along the bottom.">
      <rect width="480" height="300" fill="#0A0A0A"/>
      ${pipe(108, 72, 72, 160)}${pipe(318, 104, 104, 196)}
      ${trail}${bird}
      ${px(0, 230, 480, 10, "#3D3D3D")}
      <rect y="240" width="480" height="60" fill="#000000"/>
      <text x="18" y="30" class="svg-ui" font-size="18" fill="#FFFFFF">Score 12</text>
      <text x="18" y="267" class="svg-ui" font-size="15" fill="#A3A3A3">Vout</text>
      <polyline points="78,292 78,${ripple[0].split(",")[1]} ${ripple.join(" ")}" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`;
  }

  const galleries = [];
  function galleryHTML(m) {
    const id = galleries.length;
    const items = m.groups.flatMap((g) => g.items);
    galleries.push(items);
    let k = 0;
    const groups = m.groups
      .map(
        (g) => `<div class="thumb-group"><p class="thumb-label">${esc(g.label)}</p><div class="thumbs">${g.items
          .map((it) => {
            const i = k++;
            return `<button type="button" class="thumb" data-i="${i}" aria-pressed="${i === 0}" aria-label="${esc(it.caption)}"><img src="${esc(it.thumb)}" alt="" loading="lazy" decoding="async"></button>`;
          })
          .join("")}</div></div>`
      )
      .join("");
    const first = items[0];
    return `<figure class="media gallery" data-gallery="${id}">
      <div class="frame" style="aspect-ratio:16 / 9"><img class="gallery-main" src="${esc(first.src)}" alt="${esc(first.alt || first.caption)}" decoding="async"></div>
      <div class="gallery-bar">
        <p class="gallery-caption" aria-live="polite">${esc(first.caption)}</p>
        <div class="gallery-nav"><button type="button" class="gallery-prev">Previous</button><span class="gallery-count">1 of ${items.length}</span><button type="button" class="gallery-next">Next</button></div>
      </div>
      ${groups}
    </figure>`;
  }

  function wireGalleries() {
    $$(".gallery").forEach((g) => {
      const items = galleries[+g.dataset.gallery];
      const main = $(".gallery-main", g), cap = $(".gallery-caption", g), count = $(".gallery-count", g);
      const thumbs = $$(".thumb", g);
      let cur = 0;
      const show = (i) => {
        cur = (i + items.length) % items.length;
        const it = items[cur];
        main.src = it.src;
        main.alt = it.alt || it.caption;
        cap.textContent = it.caption;
        count.textContent = `${cur + 1} of ${items.length}`;
        thumbs.forEach((t, j) => t.setAttribute("aria-pressed", j === cur ? "true" : "false"));
        new Image().src = items[(cur + 1) % items.length].src; // warm up the next one
      };
      thumbs.forEach((t) => t.addEventListener("click", () => show(+t.dataset.i)));
      $(".gallery-prev", g).addEventListener("click", () => show(cur - 1));
      $(".gallery-next", g).addEventListener("click", () => show(cur + 1));
      g.addEventListener("keydown", (e) => {
        if (!e.target.closest(".thumbs, .gallery-nav")) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const onThumb = e.target.classList.contains("thumb");
          const from = onThumb ? +e.target.dataset.i : cur;
          show(from + (e.key === "ArrowRight" ? 1 : -1));
          if (onThumb) thumbs[cur].focus();
        }
      });
    });
  }

  function mediaHTML(m) {
    if (m.type === "gallery") return galleryHTML(m);
    const ratio = m.ratio ? ` style="aspect-ratio:${esc(m.ratio)}"` : "";
    let inner = "";
    if (m.type === "img") {
      inner = `<img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" decoding="async" style="object-fit:${esc(m.fit || "cover")};object-position:${esc(m.position || "50% 50%")}">`;
    } else if (m.type === "pair") {
      inner = `<div class="pair">${m.items
        .map((it) => `<img src="${esc(it.src)}" alt="${esc(it.alt)}" loading="lazy" decoding="async">`)
        .join("")}</div>`;
    } else if (m.type === "code") {
      inner = `<pre class="asm"><code>${highlightAsm(m.text)}</code></pre>`;
    } else if (m.type === "fpga") {
      inner = fpgaSVG();
    }
    const frameRatio = m.type === "fpga" ? ' style="aspect-ratio:8 / 5"' : ratio;
    return `<figure class="media media-${m.type}"><div class="frame"${frameRatio}>${inner}</div>${
      m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : ""
    }</figure>`;
  }

  function renderProjects() {
    const paras = (p) => [].concat(p.body).map((t) => `<p>${esc(t)}</p>`).join("");
    const note = (p) => (p.note ? `<p class="note">${esc(p.note)}</p>` : "");
    $("#featured").innerHTML = P.featured
      .map((p, i) =>
        p.wide
          ? `<article class="feature wide" data-tags="${esc(p.tags.join(" "))}">
        <div class="wide-head"><h4>${esc(p.title)}</h4><p class="lead">${esc(p.lead)}</p></div>
        ${mediaHTML(p.media)}
        <div class="wide-body">
          <div class="wide-copy">${paras(p)}</div>
          <div class="wide-side">
            <p class="stack">Built with ${esc(list(p.stack))}.</p>
            ${note(p)}
            ${p.links.length ? `<ul class="link-list">${p.links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul>` : ""}
          </div>
        </div>
      </article>`
          : `<article class="feature${i % 2 ? " flip" : ""}" data-tags="${esc(p.tags.join(" "))}">
        ${mediaHTML(p.media)}
        <div class="feature-text">
          <h4>${esc(p.title)}</h4>
          <p class="lead">${esc(p.lead)}</p>
          ${paras(p)}
          <p class="stack">Built with ${esc(list(p.stack))}.</p>
          ${note(p)}
          ${p.links.length ? `<p class="links">${p.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join("")}</p>` : ""}
        </div>
      </article>`
      )
      .join("");
    wireGalleries();

    $("#more").innerHTML = P.more
      .map(
        (p) => `<tr data-tags="${esc(p.tags.join(" "))}">
        <th scope="row"><a href="${esc(p.href)}">${esc(p.title)}</a></th>
        <td>${esc(p.about)}${p.try ? ` <a href="${esc(p.try.href)}">${esc(p.try.label)}</a>.` : ""}</td>
        <td class="stack">${esc(p.stack.join(", "))}</td>
      </tr>`
      )
      .join("");

    $("#bench").innerHTML = P.bench
      .map(
        (p) => `<li data-tags="${esc(p.tags.join(" "))}">
        <h4>${esc(p.title)}</h4>
        <p>${esc(p.about)}</p>
        <p class="stack">${esc(p.stack.join(", "))}</p>
      </li>`
      )
      .join("");

    $("#filters").innerHTML =
      `<button type="button" data-id="" aria-pressed="true">All <span class="n">${all.length}</span></button>` +
      filters
        .map((f) => `<button type="button" data-id="${esc(f.id)}" aria-pressed="false">${esc(f.long || f.label)} <span class="n">${f.n}</span></button>`)
        .join("");
    $$("#filters button").forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.id || null)));
  }

  /* ---------- the board ---------- */

  function boardSVG(narrow) {
    const o = [];
    const pads = [];
    let W, H, chip, pinLen;

    if (!narrow) {
      W = 1200; H = 500; pinLen = 12;
      chip = { x: 510, y: 160, w: 180, h: 180 };
      const cy = 250, pinGap = 34, padGap = 96, padW = 210, padH = 50;
      filters.forEach((f, idx) => {
        const right = idx >= 4, i = idx % 4;
        const py = cy + (i - 1.5) * pinGap, Y = cy + (i - 1.5) * padGap;
        const sx = right ? chip.x + chip.w + pinLen : chip.x - pinLen;
        const d = Math.abs(Y - py), dir = right ? 1 : -1;
        const stub = Math.abs(i - 1.5) > 1 ? 30 : 64;
        const padX = right ? W - 95 - padW : 95;
        const ex = right ? padX : padX + padW;
        const path = `M${sx} ${py}H${sx + dir * stub}L${sx + dir * (stub + d)} ${Y}H${ex}`;
        pads.push({ f, idx, path, pin: { x: right ? chip.x + chip.w : chip.x - pinLen, y: py - 5, w: pinLen, h: 10 },
          pad: { x: padX, y: Y - padH / 2, w: padW, h: padH }, right, fs: 22, countBelow: true });
      });
    } else {
      W = 400; H = 560; pinLen = 10;
      const cy = 280, pinGap = 38, padGap = 58, padW = 150, padH = 42;
      chip = { x: 34, y: cy - 153, w: 96, h: 306 };
      filters.forEach((f, i) => {
        const py = cy + (i - 3.5) * pinGap, Y = cy + (i - 3.5) * padGap;
        const sx = chip.x + chip.w + pinLen, d = Math.abs(Y - py);
        const k = 3.5 - Math.abs(i - 3.5); // 0 for the outermost pair, 3 for the innermost
        const stub = 12 + k * 14, padX = W - 15 - padW;
        const path = `M${sx} ${py}H${sx + stub}L${sx + stub + d} ${Y}H${padX}`;
        pads.push({ f, idx: i, path, pin: { x: chip.x + chip.w, y: py - 5, w: pinLen, h: 10 },
          pad: { x: padX, y: Y - padH / 2, w: padW, h: padH }, right: true, fs: 17, countBelow: false });
      });
    }

    const holes = narrow
      ? [[30, 30], [W - 30, 30], [30, H - 30], [W - 30, H - 30]]
      : [[44, 44], [W - 44, 44], [44, H - 44], [W - 44, H - 44]];

    o.push(`<svg viewBox="0 0 ${W} ${H}" class="pcb" role="group" aria-label="A circuit board. The chip in the middle is wired to one pad for each skill; select a pad to filter the projects.">`);
    o.push(`<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="${narrow ? 18 : 26}" class="pcb-board"/>`);
    holes.forEach(([x, y]) => o.push(`<circle cx="${x}" cy="${y}" r="${narrow ? 12 : 16}" class="pcb-ring"/><circle cx="${x}" cy="${y}" r="${narrow ? 6.5 : 9}" class="pcb-hole"/>`));

    // fiducials and a pair of decoupling caps, for realism
    const fids = narrow ? [[200, 30]] : [[300, 38], [900, 462]];
    fids.forEach(([x, y]) => o.push(`<circle cx="${x}" cy="${y}" r="9" class="pcb-fid-clear"/><circle cx="${x}" cy="${y}" r="4" class="pcb-pad"/>`));
    if (!narrow) {
      [[556, 118, "C1"], [628, 118, "C2"]].forEach(([x, y, t]) =>
        o.push(`<rect x="${x}" y="${y}" width="10" height="12" class="pcb-pad"/><rect x="${x + 18}" y="${y}" width="10" height="12" class="pcb-pad"/><text x="${x + 14}" y="${y - 8}" class="silk" text-anchor="middle" font-size="13">${t}</text>`)
      );
    }

    // traces under the pads
    pads.forEach((p) => o.push(`<path d="${p.path}" class="trace" data-id="${p.f.id}" style="--d:${(p.idx * 0.07).toFixed(2)}s"/>`));

    // chip
    {
      // silkscreen corner marks around the chip
      const g = narrow ? 18 : 22, x0 = chip.x - pinLen - 8, y0 = chip.y - (narrow ? 8 : pinLen + 8);
      const x1 = chip.x + chip.w + pinLen + 8, y1 = chip.y + chip.h + (narrow ? 8 : pinLen + 8);
      o.push(`<path class="silk-outline" d="M${x0} ${y0 + g}V${y0}H${x0 + g} M${x1 - g} ${y0}H${x1}V${y0 + g} M${x1} ${y1 - g}V${y1}H${x1 - g} M${x0 + g} ${y1}H${x0}V${y1 - g}"/>`);
    }
    pads.forEach((p) => o.push(`<rect x="${p.pin.x}" y="${p.pin.y}" width="${p.pin.w}" height="${p.pin.h}" class="pin" data-id="${p.f.id}"/>`));
    if (!narrow) {
      for (let i = 0; i < 6; i++) {
        const x = chip.x + 25 + i * 26;
        o.push(`<rect x="${x}" y="${chip.y - pinLen}" width="10" height="${pinLen}" class="pin-idle"/><rect x="${x}" y="${chip.y + chip.h}" width="10" height="${pinLen}" class="pin-idle"/>`);
      }
    }
    o.push(`<rect x="${chip.x}" y="${chip.y}" width="${chip.w}" height="${chip.h}" rx="5" class="chip"/>`);
    o.push(`<circle cx="${chip.x + 16}" cy="${chip.y + 16}" r="5" class="chip-dot"/>`);
    if (!narrow) {
      o.push(`<text x="${chip.x + chip.w / 2}" y="${chip.y + chip.h / 2 - 4}" class="chip-mark" text-anchor="middle" font-size="21">notthepotato</text>`);
      o.push(`<text x="${chip.x + chip.w / 2}" y="${chip.y + chip.h / 2 + 22}" class="chip-mark dim" text-anchor="middle" font-size="14">2026 rev A</text>`);
      o.push(`<text x="${chip.x - pinLen - 8}" y="${chip.y - pinLen - 20}" class="silk" font-size="16">U1</text>`);
      o.push(`<text x="90" y="${H - 26}" class="silk" font-size="15">notthepotato portfolio</text>`);
      o.push(`<text x="${W - 90}" y="${H - 26}" class="silk" font-size="15" text-anchor="end">rev 2026.12</text>`);
    } else {
      const cx = chip.x + chip.w / 2, cy = chip.y + chip.h / 2;
      o.push(`<text x="${cx}" y="${cy}" class="chip-mark" text-anchor="middle" font-size="19" transform="rotate(-90 ${cx} ${cy})" dy="7">notthepotato</text>`);
      o.push(`<text x="${chip.x - 8}" y="${chip.y - 18}" class="silk" font-size="15">U1</text>`);
      o.push(`<text x="58" y="${H - 25}" class="silk" font-size="13">rev 2026.12</text>`);
    }

    // pads (the buttons)
    pads.forEach((p) => {
      const { x, y, w, h } = p.pad;
      const label = esc(p.f.label);
      const aria = `${p.f.label} ${plural(p.f.n, "project")}`; // starts with what the pad says, for voice control
      o.push(`<g class="pad" tabindex="0" role="button" aria-pressed="false" aria-label="${esc(aria)}" data-id="${p.f.id}" style="--d:${(p.idx * 0.07).toFixed(2)}s">`);
      o.push(`<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="8" class="pad-ring"/>`);
      o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="pad-copper"/>`);
      o.push(`<text x="${x + w / 2}" y="${y + h / 2}" dy="${(p.fs * 0.36).toFixed(1)}" text-anchor="middle" font-size="${p.fs}" class="pad-label">${label}</text> `);
      if (p.countBelow) {
        const tx = p.right ? x : x + w;
        o.push(`<text x="${tx}" y="${y + h + 20}" text-anchor="${p.right ? "start" : "end"}" font-size="14" class="silk dim">${plural(p.f.n, "project")}</text>`);
      }
      o.push(`</g>`);
    });

    o.push(`</svg>`);
    return o.join("");
  }

  let firstDraw = true;
  function drawBoard() {
    const host = $("#board");
    host.innerHTML = boardSVG(narrowMQ.matches);
    const animate = firstDraw && !reduceMotion.matches;
    firstDraw = false;
    $$(".trace", host).forEach((t) => {
      const len = Math.ceil(t.getTotalLength());
      t.style.setProperty("--len", len);
      if (animate) t.classList.add("draw");
    });
    if (animate) $$(".pad", host).forEach((p) => p.classList.add("draw"));

    $$(".pad", host).forEach((pad) => {
      const id = pad.dataset.id;
      const lit = (on) => {
        $$(`[data-id="${id}"]`, host).forEach((el) => el.classList.toggle("lit", on || active === id));
      };
      pad.addEventListener("mouseenter", () => lit(true));
      pad.addEventListener("mouseleave", () => lit(false));
      pad.addEventListener("focus", () => lit(true));
      pad.addEventListener("blur", () => lit(false));
      const choose = () => {
        setFilter(active === id ? null : id);
        if (active) $("#projects").scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      };
      pad.addEventListener("click", choose);
      pad.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); }
      });
    });
    syncBoard();
  }

  function syncBoard() {
    $$("#board [data-id]").forEach((el) => el.classList.toggle("lit", el.dataset.id === active));
    $$("#board .pad").forEach((p) => {
      const on = p.dataset.id === active;
      p.classList.toggle("on", on);
      p.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* ---------- filtering ---------- */

  function setFilter(id) {
    active = id || null;
    $$("[data-tags]").forEach((el) => {
      const tags = el.dataset.tags.split(" ");
      el.hidden = !!active && !tags.includes(active);
    });
    ["featured", "more", "bench"].forEach((g) => {
      const items = $$(`#${g} [data-tags]`);
      $(`#group-${g}`).hidden = items.every((el) => el.hidden);
    });
    $$("#filters button").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.id || null) === active ? "true" : "false"));

    const status = $("#filter-status");
    if (active) {
      const f = filters.find((x) => x.id === active);
      status.innerHTML = `Showing ${plural(f.n, "project")} that use ${esc(f.long || f.label)}. <button type="button" class="linklike">Show all</button>`;
      $("button", status).addEventListener("click", () => setFilter(null));
    } else {
      status.textContent = "";
    }
    syncBoard();
    // The address follows along, so a link can open the page with a filter on: ?skill=fpga
    const url = new URL(location.href);
    if (active) url.searchParams.set("skill", active);
    else url.searchParams.delete("skill");
    if (url.href !== location.href) {
      try { history.replaceState(null, "", url); } catch { /* opened as a file */ }
    }
  }

  renderProjects();
  drawBoard();
  const wanted = new URLSearchParams(location.search).get("skill");
  if (filters.some((f) => f.id === wanted)) {
    setFilter(wanted);
    if (!location.hash) $("#projects").scrollIntoView({ behavior: "instant" });
  }
  narrowMQ.addEventListener("change", drawBoard);
})();
