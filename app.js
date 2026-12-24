/* ============================================================================
   星街すいせい《だって僕は》Phase II Digital Memorial Museum v2.0 Controller
   Data source: window.__MUSEUM_DATA__ (works identically over HTTP and file://)
   ============================================================================ */
(function () {
  "use strict";

  const DATA = window.__MUSEUM_DATA__;
  if (!DATA) {
    document.body.innerHTML = "<main style='padding:3rem;font-family:sans-serif'>数据文件 data.js 未能加载，请检查文件路径。</main>";
    return;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function gradeClass(g) {
    const first = String(g || "C").trim().charAt(0).toUpperCase();
    return ["S", "A", "B", "C", "D"].includes(first) ? `grade-${first}` : "grade-C";
  }

  function gradeBadge(g, labelOverride = "") {
    const label = labelOverride ? labelOverride : `${g} 级`;
    return `<span class="grade-pill ${gradeClass(g)}">${esc(label)}</span>`;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const m = Math.floor(s / 60);
    const rem = (s % 60).toFixed(1).padStart(4, "0");
    return `${String(m).padStart(2, "0")}:${rem}`;
  }

  /* --------------------------------------------------------------------------
     0. Header Atmosphere Switch & Mobile Menu
     -------------------------------------------------------------------------- */
  function initHeaderAndScroll() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");
    const navLinks = Array.from(document.querySelectorAll(".chapter-nav a"));
    const lightStart = document.getElementById("compare");
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

    function onScroll() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      progress.style.width = `${pct.toFixed(2)}%`;

      if (lightStart) {
        const rect = lightStart.getBoundingClientRect();
        header.classList.toggle("is-light", rect.top <= 68);
      }

      let currentId = "";
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 130) currentId = sec.id;
      }
      navLinks.forEach((a) => {
        a.classList.toggle("is-current", a.getAttribute("href") === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.hasAttribute("hidden");
        if (open) {
          drawer.removeAttribute("hidden");
          toggle.setAttribute("aria-expanded", "true");
        } else {
          drawer.setAttribute("hidden", "");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.setAttribute("hidden", "");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     1. Act II: 被忽略的瞬间 (Phase II Breakthroughs)
     -------------------------------------------------------------------------- */
  function renderBreakthroughs() {
    const grid = document.getElementById("breakthrough-grid");
    grid.innerHTML = DATA.breakthroughs.map((b, idx) => {
      const cls = idx === 0 ? "brk-item is-lead" : (idx === 1 || idx === 2 ? "brk-item is-wide" : "brk-item");
      return `
        <article class="${cls}">
          <img src="${esc(b.img)}" alt="${esc(b.title)}" class="brk-thumb" loading="lazy">
          <div class="brk-body">
            <h3>${esc(b.title)}</h3>
            <div class="brk-meta">
              ${gradeBadge(b.tag.charAt(0), b.tag)}
              <span class="mono">${esc(b.ts)}</span>
            </div>
            <p>${esc(b.lead)}</p>
            <a class="brk-jump" href="${esc(b.jump)}">前往对应展厅核验 →</a>
          </div>
        </article>`;
    }).join("");
  }

  /* --------------------------------------------------------------------------
     2. Act III: 八年记忆博物馆 (Verified Timeline + Bespoke SVG Curve)
     -------------------------------------------------------------------------- */
  function renderMuseum() {
    const { curve, events } = DATA.timeline;
    let activeId = events[0].id;

    const svgWrap = document.getElementById("timeline-svg-wrap");
    const rail = document.getElementById("timeline-rail");
    const dossier = document.getElementById("timeline-dossier");

    function drawCurve() {
      const W = 1040, H = 250;
      const padL = 62, padR = 32, padT = 26, padB = 38;
      const xMin = 2018.0, xMax = 2027.15;
      const yMin = 0, yMax = 3150;
      const sx = (yr) => padL + ((yr - xMin) / (xMax - xMin)) * (W - padL - padR);
      const sy = (k) => H - padB - ((k - yMin) / (yMax - yMin)) * (H - padT - padB);

      const pathPts = curve.map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.year_f).toFixed(1)},${sy(p.subs_k).toFixed(1)}`).join(" ");
      const areaPts = `${pathPts} L${sx(curve[curve.length - 1].year_f).toFixed(1)},${sy(0).toFixed(1)} L${sx(curve[0].year_f).toFixed(1)},${sy(0).toFixed(1)} Z`;

      const yTicks = [0, 500, 1000, 2000, 3000];
      const xTicks = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];

      const gridLines = yTicks.map((v) => {
        const y = sy(v).toFixed(1);
        const lbl = v === 0 ? "0" : `${v / 10}万`;
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(182,200,232,0.12)" stroke-width="1"/>
                <text x="${padL - 10}" y="${Number(y) + 4}" text-anchor="end" fill="#8d9dba" font-size="11" font-family="JetBrains Mono,monospace">${lbl}</text>`;
      }).join("");

      const yearTicks = xTicks.map((yr) => {
        const x = sx(yr).toFixed(1);
        return `<line x1="${x}" y1="${H - padB}" x2="${x}" y2="${H - padB + 5}" stroke="rgba(182,200,232,0.3)"/>
                <text x="${x}" y="${H - 12}" text-anchor="middle" fill="#8d9dba" font-size="11" font-family="JetBrains Mono,monospace">${yr}</text>`;
      }).join("");

      const eventNodes = events.map((ev) => {
        const cx = sx(ev.year_f).toFixed(1);
        const cy = sy(ev.subs_k_interp).toFixed(1);
        const isSel = ev.id === activeId;
        return `
          <g class="tl-node" data-tl-id="${ev.id}" style="cursor:pointer" tabindex="0" role="button" aria-label="${esc(ev.date)} ${esc(ev.title)}">
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${sy(0).toFixed(1)}" stroke="${isSel ? "#e5c37b" : "rgba(114,196,255,0.22)"}" stroke-dasharray="3 3" stroke-width="${isSel ? 1.5 : 1}"/>
            <circle cx="${cx}" cy="${cy}" r="${isSel ? 7.5 : 5}" fill="${isSel ? "#e5c37b" : "#72c4ff"}" stroke="#0c1324" stroke-width="2"/>
            ${isSel ? `<circle cx="${cx}" cy="${cy}" r="12" fill="none" stroke="rgba(229,195,123,0.5)" stroke-width="1.5"/>` : ""}
          </g>`;
      }).join("");

      svgWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="星街すいせい 2018-2026 经核验订阅曲线">
          <defs>
            <linearGradient id="subFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#72c4ff" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#72c4ff" stop-opacity="0.01"/>
            </linearGradient>
          </defs>
          ${gridLines}
          ${yearTicks}
          <path d="${areaPts}" fill="url(#subFill)"/>
          <path d="${pathPts}" fill="none" stroke="#72c4ff" stroke-width="2.4" stroke-linejoin="round"/>
          ${eventNodes}
          <text x="${sx(2019.43).toFixed(1)}" y="${(sy(10) - 14).toFixed(1)}" fill="#5ec99a" font-size="10.5" font-family="Noto Sans SC,sans-serif">2019.06.05 · 1万</text>
          <text x="${sx(2026.98).toFixed(1) - 6}" y="${(sy(2940) - 10).toFixed(1)}" text-anchor="end" fill="#e5c37b" font-size="11" font-family="JetBrains Mono,monospace">294万</text>
        </svg>`;

      svgWrap.querySelectorAll(".tl-node").forEach((g) => {
        const pick = () => {
          activeId = g.getAttribute("data-tl-id");
          updateMuseum();
        };
        g.addEventListener("click", pick);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
    }

    function updateMuseum() {
      drawCurve();
      rail.innerHTML = events.map((ev) => `
        <button type="button" class="tl-btn ${ev.id === activeId ? "is-active" : ""}" data-tl-id="${ev.id}" role="tab" aria-selected="${ev.id === activeId}">
          <span class="tl-date">${esc(ev.date)}</span>
          <span class="tl-title">${esc(ev.title)}</span>
        </button>`).join("");

      rail.querySelectorAll(".tl-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-tl-id");
          updateMuseum();
        });
      });

      const ev = events.find((x) => x.id === activeId) || events[0];
      dossier.innerHTML = `
        <img src="${esc(ev.img)}" alt="${esc(ev.title)}" class="dossier-img">
        <div class="dossier-head">
          <h3>${esc(ev.title)}</h3>
          ${gradeBadge(ev.grade)}
        </div>
        <p class="dossier-summary">${esc(ev.summary)}</p>
        <dl class="dossier-kv">
          <div><dt>历史日期与阶段</dt><dd class="mono">${esc(ev.date)} · ${esc(ev.era)}</dd></div>
          <div><dt>插值校验订阅规模</dt><dd class="mono">约 ${(ev.subs_k_interp / 10).toFixed(1)} 万人</dd></div>
          <div><dt>MV 对应锚点</dt><dd>${esc(ev.mv_anchor)}</dd></div>
          <div><dt>官方副音声关联</dt><dd>${ev.commentary_ref ? esc(ev.commentary_ref) : "副音声未直接点名该年份事件"}</dd></div>
        </dl>
        <div class="primary-quote-box">
          <p class="primary-quote-jp">「${esc(ev.quote.jp)}」</p>
          <p class="primary-quote-zh">${esc(ev.quote.zh)}</p>
          <div class="primary-quote-src">
            ${gradeBadge(ev.quote.grade)}
            <span>${esc(ev.quote.media)} · ${esc(ev.quote.date)}</span>
            ${ev.quote.url ? `<a href="${esc(ev.quote.url)}" target="_blank" rel="noopener">查看原始出处 ↗</a>` : ""}
          </div>
        </div>`;
    }

    updateMuseum();
  }

  /* --------------------------------------------------------------------------
     3. Act IV: 可交互终场软木板 (Group B 33-Object Sub-Pixel Layout)
     -------------------------------------------------------------------------- */
  function renderCorkboard() {
    const cb = DATA.corkboard;
    const items = cb.items.slice().sort((a, b) => a.z - b.z);
    const byId = Object.fromEntries(items.map((x) => [x.id, x]));
    let mode = "explore";
    let selectedId = "P17";

    const imgEl = document.getElementById("corkboard-img");
    const svgEl = document.getElementById("corkboard-svg");
    const dossierEl = document.getElementById("cork-dossier");
    const stripEl = document.getElementById("photo-strip");
    const competingEl = document.getElementById("cork-competing");
    const captionBar = document.getElementById("cork-caption-bar");

    competingEl.innerHTML = cb.competing_interpretations.map((ci) => `
      <div class="competing-item">
        ${gradeBadge(ci.grade)}
        <h4>${esc(ci.name)}</h4>
        <p>${esc(ci.summary)}</p>
      </div>`).join("");

    const quickIds = items.filter((x) => x.is_narrative || x.id.startsWith("N")).sort((a, b) => {
      if (a.is_narrative !== b.is_narrative) return a.is_narrative ? -1 : 1;
      return a.id.localeCompare(b.id);
    });

    function drawCorkboard() {
      imgEl.src = mode === "base" ? cb.base_image : cb.image;
      const W = 1000, H = 562.5;

      if (mode === "base") {
        svgEl.innerHTML = `
          <rect x="16" y="16" width="380" height="36" rx="4" fill="rgba(8,13,24,0.82)" stroke="rgba(229,195,123,0.45)"/>
          <text x="28" y="39" fill="#e5c37b" font-size="13" font-family="Noto Sans SC,sans-serif">01:57 基准空板（18 件留存物 · 59.89% 覆盖 · 裸露羊皮星图）</text>`;
        captionBar.innerHTML = `<span>01:57 基准底板（f2807）· 尚未钉入 16 张回忆炸弹</span><span>切回其他图层检视 03:55 终场 33 对象覆写</span>`;
        return;
      }

      captionBar.innerHTML = `<span>已测绘 ${cb.stats.total_objects} 对象（17 叙事照 + 11 底板 + 5 新增卡）· 遮挡 DAG ${cb.stats.dag_monotonic}</span><span>向心收敛 ρ = ${cb.stats.centripetal_rho}</span>`;

      let layerHtml = "";
      // Polygons in exact z-order
      for (const it of items) {
        if (!it.is_narrative && !it.id.startsWith("N")) continue;
        const pts = it.quad.map((p) => `${(p[0] * W).toFixed(1)},${(p[1] * H).toFixed(1)}`).join(" ");
        let cls = "cork-poly";
        if (it.id === selectedId) cls += " is-selected";
        if (mode === "xray" && it.id === "P16") cls += " is-p16-xray";
        if (mode === "xray" && it.id === "P17") cls += " is-p17-ghost";
        layerHtml += `<polygon class="${cls}" data-cid="${it.id}" points="${pts}" tabindex="0" role="button" aria-label="${esc(it.label)}"/>`;
      }

      // If X-ray mode, draw P16 outline ON TOP of translucent P17 so user sees hidden Budokan footprint!
      if (mode === "xray" && byId.P16) {
        const p16 = byId.P16;
        const pts = p16.quad.map((p) => `${(p[0] * W).toFixed(1)},${(p[1] * H).toFixed(1)}`).join(" ");
        layerHtml += `
          <polygon class="cork-poly is-p16-xray" data-cid="P16" points="${pts}"/>
          <text x="${(p16.cx * W).toFixed(1)}" y="${(p16.cy * H + 90).toFixed(1)}" text-anchor="middle" fill="#5ec99a" font-size="13.5" font-weight="600" font-family="Noto Sans SC,sans-serif">P16 武道馆（-8.19° · 内画 93.47% 遮挡 · L 带 RGB NCC=0.7658）</text>`;
      }

      // Centripetal 5-ring pinning spiral P01 -> P16 -> P17
      if (mode === "rings") {
        const seq = [];
        for (let i = 1; i <= 17; i++) {
          const obj = byId[`P${String(i).padStart(2, "0")}`];
          if (obj) seq.push(obj);
        }
        const polyLine = seq.map((o) => `${(o.cx * W).toFixed(1)},${(o.cy * H).toFixed(1)}`).join(" ");
        layerHtml += `<polyline points="${polyLine}" fill="none" stroke="#e5c37b" stroke-width="2.2" stroke-dasharray="6 4" opacity="0.9" pointer-events="none"/>`;
        seq.forEach((o, idx) => {
          const x = (o.cx * W).toFixed(1);
          const y = (o.cy * H).toFixed(1);
          layerHtml += `
            <g pointer-events="none">
              <circle cx="${x}" cy="${y}" r="13" fill="${idx === 16 ? "#72c4ff" : "#0b111f"}" stroke="#e5c37b" stroke-width="1.8"/>
              <text x="${x}" y="${Number(y) + 4}" text-anchor="middle" fill="${idx === 16 ? "#08101d" : "#f5e3b3"}" font-size="10.5" font-weight="600" font-family="JetBrains Mono,monospace">${idx + 1}</text>
            </g>`;
        });
      }

      // Axis & photometric gravity overlay
      if (mode === "axis" && byId.P15 && byId.P17 && byId.P11) {
        const p15 = byId.P15, p17 = byId.P17, p11 = byId.P11;
        const cxMid = 0.4999 * W;
        layerHtml += `
          <line x1="${cxMid}" y1="20" x2="${cxMid}" y2="${H - 20}" stroke="rgba(255,255,255,0.38)" stroke-dasharray="5 5" stroke-width="1.4" pointer-events="none"/>
          <line x1="${(p15.cx * W).toFixed(1)}" y1="${(p15.cy * H).toFixed(1)}" x2="${(p11.cx * W).toFixed(1)}" y2="${(p11.cy * H).toFixed(1)}" stroke="#ef7c7c" stroke-width="2.8" pointer-events="none"/>
          <circle cx="${(p15.cx * W).toFixed(1)}" cy="${(p15.cy * H).toFixed(1)}" r="7" fill="#ffffff" stroke="#ef7c7c" stroke-width="2.2" pointer-events="none"/>
          <circle cx="${(p17.cx * W).toFixed(1)}" cy="${(p17.cy * H).toFixed(1)}" r="7" fill="#72c4ff" stroke="#ffffff" stroke-width="2" pointer-events="none"/>
          <circle cx="${(p11.cx * W).toFixed(1)}" cy="${(p11.cy * H).toFixed(1)}" r="7" fill="#2d4166" stroke="#ef7c7c" stroke-width="2.2" pointer-events="none"/>
          <rect x="595" y="102" width="230" height="44" rx="4" fill="rgba(8,13,24,0.86)" stroke="#ef7c7c" pointer-events="none"/>
          <text x="606" y="121" fill="#ffffff" font-size="11.5" font-family="Noto Sans SC,sans-serif">P15 偏右 +310.7 px · L*=86.62</text>
          <text x="606" y="138" fill="#e5c37b" font-size="10.5" font-family="JetBrains Mono,monospace">斜轴 -21.06°（非严格垂直）</text>
          <rect x="260" y="478" width="224" height="36" rx="4" fill="rgba(8,13,24,0.86)" stroke="#72c4ff" pointer-events="none"/>
          <text x="272" y="500" fill="#eef2fa" font-size="11.5" font-family="Noto Sans SC,sans-serif">P11 偏左 -148.2 px · 沉底 L*=54.91</text>`;
      }

      // Labels in explore mode for selected item
      if (mode === "explore" && byId[selectedId]) {
        const s = byId[selectedId];
        layerHtml += `
          <g pointer-events="none">
            <circle cx="${(s.cx * W).toFixed(1)}" cy="${(s.cy * H).toFixed(1)}" r="5" fill="#72c4ff" stroke="#080d18" stroke-width="1.5"/>
          </g>`;
      }

      svgEl.innerHTML = layerHtml;
      svgEl.querySelectorAll("[data-cid]").forEach((el) => {
        const pick = () => {
          selectedId = el.getAttribute("data-cid");
          renderCorkDossier();
          drawCorkboard();
          renderStrip();
        };
        el.addEventListener("click", pick);
        el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
    }

    function renderCorkDossier() {
      const it = byId[selectedId] || byId.P17;
      const imgsHtml = it.is_narrative ? `
        <div class="cork-compare-imgs">
          <figure>
            <img src="${esc(it.flashback_frame)}" alt="${esc(it.label)} 闪回原帧">
            <figcaption>${it.flashback_s ? `闪回原帧 ${fmtTime(it.flashback_s[0])}–${fmtTime(it.flashback_s[1])}` : "终场专属新主照"}</figcaption>
          </figure>
          <figure>
            <img src="${esc(it.finale_crop)}" alt="${esc(it.label)} 终场软木板 4K 裁切">
            <figcaption>03:55 终场软木板裁切（可见 ${it.vis_pct}%）</figcaption>
          </figure>
        </div>` : "";

      const roughBadge = it.is_narrative
        ? (it.id === "P17"
          ? gradeBadge("D", "非 16 张草稿")
          : gradeBadge("S", "星街亲绘草稿 · S 级"))
        : "";

      dossierEl.innerHTML = `
        <h3>${esc(it.label)}</h3>
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.75rem;">
          ${gradeBadge(it.visual_grade, "视觉 " + it.visual_grade + " 级")}
          ${gradeBadge(it.bio_grade.charAt(0), "史实 " + it.bio_grade.split(" ")[0] + " 级")}
          ${roughBadge}
        </div>
        <div class="cork-metrics-row">
          <span>层级 z=${it.z}</span>
          <span>倾角 ${it.angle}°</span>
          <span>外框可见 ${it.vis_pct}%</span>
          ${it.ring ? `<span>向心第 ${it.ring} 环</span>` : ""}
          ${it.inner_vis_pct ? `<span>内画可见 ${it.inner_vis_pct}%</span>` : ""}
        </div>
        ${imgsHtml}
        <p><strong>4K 像素观察：</strong>${esc(it.visual_facts)}</p>
        <p><strong>终审史实归属：</strong>${esc(it.biographical_id)}</p>
        <p><strong>组 J 审定备注：</strong>${esc(it.adjudication)}</p>
        ${it.proof_img ? `<img src="${esc(it.proof_img)}" alt="${esc(it.id)} 亚像素取证放大图" class="cork-proof-img">` : ""}`;
    }

    function renderStrip() {
      stripEl.innerHTML = quickIds.map((it) => `
        <button type="button" class="strip-chip ${it.id === selectedId ? "is-active" : ""}" data-sid="${it.id}">${esc(it.id)}</button>`).join("");
      stripEl.querySelectorAll(".strip-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedId = btn.getAttribute("data-sid");
          if (mode === "base") {
            mode = "explore";
            document.querySelectorAll("[data-cork-mode]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-cork-mode") === mode));
          }
          renderCorkDossier();
          drawCorkboard();
          renderStrip();
        });
      });
    }

    document.querySelectorAll("[data-cork-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-cork-mode");
        document.querySelectorAll("[data-cork-mode]").forEach((b) => b.classList.toggle("is-active", b === btn));
        if (mode === "xray") selectedId = "P16";
        if (mode === "axis") selectedId = "P15";
        renderCorkDossier();
        drawCorkboard();
        renderStrip();
      });
    });

    renderCorkDossier();
    drawCorkboard();
    renderStrip();
  }

  /* --------------------------------------------------------------------------
     4. Act V: 4K 视觉显微镜 (Toggleable Annotations + Lossless Native Crops)
     -------------------------------------------------------------------------- */
  function renderMicroscope() {
    const specs = DATA.microscope;
    let activeIdx = 0;
    let showAnnotations = true;
    let imgView = "crop"; // crop | full | secondary

    const selEl = document.getElementById("micro-selector");
    const viewEl = document.getElementById("micro-viewer");

    function update() {
      selEl.innerHTML = specs.map((sp, i) => `
        <button type="button" class="micro-btn ${i === activeIdx ? "is-active" : ""}" data-mi="${i}" role="tab" aria-selected="${i === activeIdx}">
          <span class="micro-btn-top"><span>${esc(sp.id)} · ${esc(sp.timestamp)}</span><span>${esc(sp.grade)}</span></span>
          <span class="micro-btn-title">${esc(sp.title)}</span>
        </button>`).join("");

      selEl.querySelectorAll(".micro-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIdx = Number(btn.getAttribute("data-mi"));
          imgView = "crop";
          update();
        });
      });

      const sp = specs[activeIdx];
      const activeSrc = imgView === "full" ? sp.full_img : (imgView === "secondary" && sp.secondary_img ? sp.secondary_img : sp.crop_img);
      const showPins = showAnnotations && imgView === "crop";

      const overlayHtml = showPins ? `
        <div class="micro-anno-layer" aria-hidden="true">
          ${sp.callouts.map((c, idx) => `
            <div class="micro-pin" style="left:${c.x}%;top:${c.y}%;">
              <span class="micro-pin-dot">${idx + 1}</span>
              <span class="micro-pin-tag">${esc(c.label)}</span>
            </div>`).join("")}
        </div>` : "";

      viewEl.innerHTML = `
        <div class="micro-viewer-head">
          <h3>${esc(sp.title)}</h3>
          ${gradeBadge(sp.grade, sp.grade_detail)}
        </div>
        <div class="micro-toggle-bar">
          <button type="button" class="mode-btn ${imgView === "crop" ? "is-active" : ""}" data-mv="crop">局部 4K 无损裁切</button>
          <button type="button" class="mode-btn ${imgView === "full" ? "is-active" : ""}" data-mv="full">完整原始画面</button>
          ${sp.secondary_img ? `<button type="button" class="mode-btn ${imgView === "secondary" ? "is-active" : ""}" data-mv="secondary">补充对照取证图</button>` : ""}
          <button type="button" class="mode-btn ${showAnnotations ? "is-active" : ""}" id="micro-anno-toggle">${showAnnotations ? "隐藏取证标注" : "显示取证标注"}</button>
        </div>
        <div class="micro-frame-stage">
          <img src="${esc(activeSrc)}" alt="${esc(sp.title)}">
          ${overlayHtml}
        </div>
        <div class="micro-notes-grid">
          <div>
            <p><strong>处理方式：</strong><span class="mono">${esc(sp.method)}</span></p>
            <p><strong>可观察事实：</strong>${esc(sp.facts)}</p>
          </div>
          <div class="micro-counter">
            <strong>审慎边界与反方核查</strong><br>${esc(sp.counter)}
          </div>
        </div>`;

      viewEl.querySelectorAll("[data-mv]").forEach((b) => {
        b.addEventListener("click", () => {
          imgView = b.getAttribute("data-mv");
          update();
        });
      });
      const annoBtn = document.getElementById("micro-anno-toggle");
      if (annoBtn) {
        annoBtn.addEventListener("click", () => {
          showAnnotations = !showAnnotations;
          update();
        });
      }
    }

    update();
  }

  /* --------------------------------------------------------------------------
     5. Act VI: 跨作品意象星图 (32 Works × 23 Motifs Interactive Star Map)
     -------------------------------------------------------------------------- */
  function renderConstellation() {
    const { works, motifs } = DATA.constellation;
    const clusters = ["全部意象", ...Array.from(new Set(motifs.map((m) => m.cluster)))];
    let activeCluster = "全部意象";
    let selection = { type: "motif", id: motifs[0].id }; // default first motif or triad

    const filtersEl = document.getElementById("cluster-filters");
    const svgWrap = document.getElementById("constellation-svg-wrap");
    const inspector = document.getElementById("constellation-inspector");
    const resetBtn = document.getElementById("constellation-reset");

    const W = 760, H = 640, CX = 380, CY = 320;
    const R_MOTIF = 148;
    const R_WORK = 266;

    const motifPos = {};
    motifs.forEach((m, i) => {
      const ang = -Math.PI / 2 + (i / motifs.length) * Math.PI * 2;
      motifPos[m.id] = { x: CX + R_MOTIF * Math.cos(ang), y: CY + R_MOTIF * Math.sin(ang), ang };
    });

    const workPos = {};
    works.forEach((w, i) => {
      const ang = -Math.PI * 0.88 + (i / (works.length - 1)) * Math.PI * 1.76;
      workPos[w.id] = { x: CX + R_WORK * Math.cos(ang), y: CY + R_WORK * Math.sin(ang), ang };
    });

    function drawStarMap() {
      const visibleMotifIds = new Set(
        motifs.filter((m) => activeCluster === "全部意象" || m.cluster === activeCluster).map((m) => m.id)
      );

      let activeWorkIds = new Set();
      let activeMotifIds = new Set();
      if (selection.type === "motif") {
        activeMotifIds.add(selection.id);
        works.forEach((w) => { if (w.motif_ids.includes(selection.id)) activeWorkIds.add(w.id); });
      } else if (selection.type === "work") {
        activeWorkIds.add(selection.id);
        const w = works.find((x) => x.id === selection.id);
        if (w) w.motif_ids.forEach((mid) => activeMotifIds.add(mid));
      } else if (selection.type === "triad") {
        ["W08", "W18", "W23", "W32"].forEach((id) => activeWorkIds.add(id));
        motifs.forEach((m) => { if (visibleMotifIds.has(m.id)) activeMotifIds.add(m.id); });
      }

      const edgesHtml = [];
      works.forEach((w) => {
        w.motif_ids.forEach((mid) => {
          if (!visibleMotifIds.has(mid)) return;
          const isHot = (selection.type === "motif" && mid === selection.id)
            || (selection.type === "work" && w.id === selection.id)
            || (selection.type === "triad" && ["W08", "W18", "W23", "W32"].includes(w.id));
          if (!isHot && selection.type !== "triad") return;
          const p1 = motifPos[mid], p2 = workPos[w.id];
          if (!p1 || !p2) return;
          edgesHtml.push(`<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${isHot ? "rgba(229,195,123,0.62)" : "rgba(114,196,255,0.12)"}" stroke-width="${isHot ? 1.5 : 0.7}"/>`);
        });
      });

      const workNodesHtml = works.map((w) => {
        const p = workPos[w.id];
        const hot = activeWorkIds.has(w.id);
        const r = w.id === "W32" ? 8 : (w.pillar ? 6.5 : 4.2);
        const fill = w.id === "W32" ? "#e5c37b" : (hot ? "#72c4ff" : "rgba(182,195,219,0.42)");
        const tx = CX + (R_WORK + 16) * Math.cos(p.ang);
        const ty = CY + (R_WORK + 16) * Math.sin(p.ang);
        const anchor = Math.cos(p.ang) >= 0 ? "start" : "end";
        const shortTitle = w.title.length > 10 ? w.title.slice(0, 9) + "…" : w.title;
        return `
          <g class="star-node" data-stype="work" data-sid="${w.id}" style="cursor:pointer" tabindex="0" role="button" aria-label="${esc(w.year)} ${esc(w.title)}">
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${hot ? "#ffffff" : "none"}" stroke-width="1.4"/>
            <text x="${tx.toFixed(1)}" y="${(ty + 3).toFixed(1)}" text-anchor="${anchor}" fill="${hot ? "#ffffff" : "#8d9dba"}" font-size="${w.pillar || hot ? 10.5 : 9.2}" font-family="Noto Sans SC,sans-serif">${w.year.toString().slice(2)} ${esc(shortTitle)}</text>
          </g>`;
      }).join("");

      const motifNodesHtml = motifs.map((m) => {
        const p = motifPos[m.id];
        const vis = visibleMotifIds.has(m.id);
        const hot = activeMotifIds.has(m.id);
        const r = hot ? 7 : 4.8;
        const tx = CX + (R_MOTIF - 16) * Math.cos(p.ang);
        const ty = CY + (R_MOTIF - 16) * Math.sin(p.ang);
        const anchor = Math.cos(p.ang) >= 0 ? "end" : "start";
        return `
          <g class="star-node" data-stype="motif" data-sid="${m.id}" style="cursor:pointer;opacity:${vis ? 1 : 0.18}" tabindex="0" role="button" aria-label="意象 ${esc(m.zh)}">
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${hot ? "#e5c37b" : "#6cb8f6"}" stroke="#0d1729" stroke-width="1.6"/>
            <text x="${tx.toFixed(1)}" y="${(ty + 3.5).toFixed(1)}" text-anchor="${anchor}" fill="${hot ? "#f8e2a8" : "#cbd7ec"}" font-size="${hot ? 11.5 : 10}" font-weight="${hot ? 600 : 400}" font-family="Noto Serif SC,serif">${esc(m.zh)}</text>
          </g>`;
      }).join("");

      svgWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="32曲与23意象天文星图">
          <circle cx="${CX}" cy="${CY}" r="${R_WORK}" fill="none" stroke="rgba(182,200,232,0.16)" stroke-dasharray="3 5"/>
          <circle cx="${CX}" cy="${CY}" r="${R_MOTIF}" fill="none" stroke="rgba(229,195,123,0.24)" stroke-dasharray="2 4"/>
          <circle cx="${CX}" cy="${CY}" r="42" fill="rgba(229,195,123,0.06)" stroke="rgba(229,195,123,0.34)"/>
          <text x="${CX}" y="${CY - 4}" text-anchor="middle" fill="#e5c37b" font-size="13" font-family="Shippori Mincho,Noto Serif SC,serif">2018–2026</text>
          <text x="${CX}" y="${CY + 14}" text-anchor="middle" fill="#b6c3db" font-size="10" font-family="JetBrains Mono,monospace">32 曲 × 23 意象</text>
          ${edgesHtml.join("")}
          ${motifNodesHtml}
          ${workNodesHtml}
        </svg>`;

      svgWrap.querySelectorAll(".star-node").forEach((g) => {
        const pick = () => {
          selection = { type: g.getAttribute("data-stype"), id: g.getAttribute("data-sid") };
          drawStarMap();
          drawInspector();
        };
        g.addEventListener("click", pick);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
    }

    function drawInspector() {
      if (selection.type === "motif") {
        const m = motifs.find((x) => x.id === selection.id) || motifs[0];
        inspector.innerHTML = `
          <h3>意象：${esc(m.zh)}（${esc(m.jp)}）</h3>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.8rem;">
            ${gradeBadge("A", "出现于 " + m.count + " 首作品")}
            <span class="mono" style="font-size:0.78rem;color:#b6c3db;">${esc(m.cluster)}</span>
          </div>
          <p style="font-size:0.9rem;color:#f2dfaf;margin:0 0 0.65rem;"><strong>极性演进：</strong>${esc(m.shift)}</p>
          <p style="font-size:0.88rem;color:#b6c3db;margin:0 0 0.65rem;"><strong>八年弧线：</strong>${esc(m.arc)}</p>
          <p style="font-size:0.88rem;color:#dbe4f5;margin:0;"><strong>《だって僕は》收束：</strong>${esc(m.payoff)}</p>
          <ul class="occ-list">
            ${m.occurrences.map((o) => `
              <li>
                <div class="occ-head"><span>${esc(o.work_title)}</span><span class="mono">${esc(o.year)}</span></div>
                ${o.quote ? `<p class="occ-quote">「${esc(o.quote)}」</p>` : ""}
                ${o.note ? `<p class="occ-note">${esc(o.note)}</p>` : ""}
              </li>`).join("")}
          </ul>`;
      } else if (selection.type === "work") {
        const w = works.find((x) => x.id === selection.id) || works[works.length - 1];
        const mNames = w.motif_ids.map((id) => {
          const mm = motifs.find((x) => x.id === id);
          return mm ? `<button type="button" class="strip-chip" data-jump-m="${mm.id}">${esc(mm.zh)}</button>` : "";
        }).join("");
        inspector.innerHTML = `
          <h3>${esc(w.title)}</h3>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.8rem;">
            ${gradeBadge("S", w.date)}
            <span class="mono" style="font-size:0.78rem;color:#e5c37b;">覆盖 ${w.motif_count}/23 意象</span>
          </div>
          <p style="font-size:0.88rem;color:#b6c3db;margin:0 0 0.5rem;"><strong>词作：</strong>${esc(w.lyricists)} · <strong>MV 导演：</strong>${esc(w.director || "—")}</p>
          <p style="font-size:0.9rem;color:#eef2fa;margin:0 0 0.85rem;">${esc(w.role)}</p>
          <div style="margin-bottom:0.9rem;">
            ${w.lyrics_excerpt.map((l) => `<p class="occ-quote">「${esc(l)}」</p>`).join("")}
          </div>
          <div style="font-size:0.78rem;color:#8d9dba;margin-bottom:0.45rem;">点击以下意象追踪跨作品轨迹：</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.38rem;">${mNames}</div>`;
        inspector.querySelectorAll("[data-jump-m]").forEach((b) => {
          b.addEventListener("click", () => {
            selection = { type: "motif", id: b.getAttribute("data-jump-m") };
            drawStarMap();
            drawInspector();
          });
        });
      } else {
        inspector.innerHTML = `
          <h3>三角辩证主轴（2021 × 2023 × 2025 × 2026）</h3>
          <p style="font-size:0.9rem;color:#dbe4f5;line-height:1.74;">
            当前高亮星街八年创作体系的四座核心灯塔：<strong>W08《Stellar Stellar》</strong>（2021 正题，9 意象）→ <strong>W18 MGO《夜を待つよ》</strong>（2023 秘密枢纽，首次动摇永夜神话）→ <strong>W23《綺麗事》</strong>（2025 反题，星街首次独揽词曲，11 意象高居全谱系第二）→ <strong>W32《だって僕は》</strong>（2026 合题，描述性覆盖 23/23 意象）。
          </p>
          <p style="font-size:0.86rem;color:#b6c3db;line-height:1.7;">
            点击星图内环任意意象或外弧任意单曲，可展开逐曲日文一手歌词实证。
          </p>`;
      }
    }

    filtersEl.innerHTML = clusters.map((c) => `
      <button type="button" class="mode-btn ${c === activeCluster ? "is-active" : ""}" data-cl="${esc(c)}">${esc(c)}</button>`).join("");
    filtersEl.querySelectorAll("[data-cl]").forEach((b) => {
      b.addEventListener("click", () => {
        activeCluster = b.getAttribute("data-cl");
        filtersEl.querySelectorAll("[data-cl]").forEach((x) => x.classList.toggle("is-active", x === b));
        drawStarMap();
      });
    });

    resetBtn.addEventListener("click", () => {
      activeCluster = "全部意象";
      filtersEl.querySelectorAll("[data-cl]").forEach((x) => x.classList.toggle("is-active", x.getAttribute("data-cl") === "全部意象"));
      selection = { type: "triad", id: "triad" };
      drawStarMap();
      drawInspector();
    });

    drawStarMap();
    drawInspector();
  }

  /* --------------------------------------------------------------------------
     6. Act VII: 五年前与五年后 × 日语精读 × 42 句声乐微声学图谱
     -------------------------------------------------------------------------- */
  function renderCompareAndAcoustics() {
    const { pillars, linguistic_highlights, lines, vibrato, acoustics_summary } = DATA.triad;

    document.getElementById("triad-triptych").innerHTML = pillars.map((p, idx) => `
      <article class="triad-col ${idx === 2 ? "is-synthesis" : ""}">
        <span class="triad-year">${esc(p.year)}</span>
        <h3>${esc(p.title)}</h3>
        <p class="triad-role">${esc(p.role)}</p>
        <dl class="triad-dl">
          <dt>词曲署名</dt><dd>${esc(p.credits)}</dd>
          <dt>天空与时间色温</dt><dd>${esc(p.sky)}</dd>
          <dt>核心立场</dt><dd>${esc(p.attitude)}</dd>
          <dt>《小王子》五年问答链</dt><dd>${esc(p.little_prince)}</dd>
          <dt>谱系位置</dt><dd>${esc(p.stance)}</dd>
        </dl>
      </article>`).join("");

    document.getElementById("ling-grid").innerHTML = linguistic_highlights.map((lh) => `
      <article class="ling-item">
        <div class="ling-expr">${esc(lh.expr)}</div>
        <span class="ling-tag">${esc(lh.tag)}</span>
        <p>${esc(lh.detail)}</p>
      </article>`).join("");

    let metric = "aei";
    let activeLineId = "L40";
    const chartWrap = document.getElementById("acoustics-svg-wrap");
    const inspector = document.getElementById("line-inspector");

    function drawAcoustics() {
      if (metric === "vibrato") {
        const keyNotes = vibrato.filter((v) => v.delay_s !== null && v.rate_hz !== null);
        const W = 720, H = 310, padL = 56, padR = 26, padT = 30, padB = 56;
        const maxD = 1.85;
        const barW = (W - padL - padR) / Math.max(1, keyNotes.length);

        const bars = keyNotes.map((v, i) => {
          const x = padL + i * barW + barW * 0.16;
          const bw = barW * 0.68;
          const h = (v.delay_s / maxD) * (H - padT - padB);
          const y = H - padB - h;
          const isKey = ["SN05", "SN07", "SN09", "SN11"].includes(v.id);
          return `
            <g>
              <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${isKey ? "#1b4f91" : "#8aa6cb"}"/>
              <text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="#121b2e" font-size="10.5" font-family="JetBrains Mono,monospace">${v.delay_s}s / ${v.rate_hz}Hz</text>
              <text x="${(x + bw / 2).toFixed(1)}" y="${H - padB + 16}" text-anchor="middle" fill="#344460" font-size="10.5" font-family="Noto Sans SC,sans-serif">${esc(v.syllable)}</text>
              <text x="${(x + bw / 2).toFixed(1)}" y="${H - padB + 32}" text-anchor="middle" fill="#506180" font-size="9.5" font-family="JetBrains Mono,monospace">${esc(v.note)} · ${v.start_s}s</text>
            </g>`;
        }).join("");

        chartWrap.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" aria-label="核心长音直音延迟与颤音频率演化图">
            <text x="${padL}" y="18" fill="#121b2e" font-size="12" font-weight="600" font-family="Noto Serif SC,serif">核心长音“直音延时发射”拉长近 3 倍，颤音频率随叙事从 5.53 Hz 沉降至 4.89 Hz</text>
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="rgba(18,27,46,0.28)"/>
            ${bars}
          </svg>`;

        inspector.innerHTML = `
          <h4>核心长音指纹与声学审计摘要</h4>
          <div class="line-metrics-light">
            <span>真实旋律最高音：F5</span>
            <span>桥段甩音：F♯5 (745.6 Hz)</span>
            <span>最低轻触：G3 (58.7s)</span>
          </div>
          <p><strong>最高音重定位（S 级）：</strong>${esc(acoustics_summary.true_f5)}。已证伪旧判：${esc(acoustics_summary.refuted_f5)}。</p>
          <p><strong>克制的力量（A 级）：</strong>${esc(acoustics_summary.restraint_proof)}。</p>
          <p><strong>二分式用力拓扑（A 级）：</strong>${esc(acoustics_summary.bipartite_p)}。</p>
          <p><strong>204.9s C5 共振峰审计（A 级）：</strong>${esc(acoustics_summary.c5_h2)}。</p>`;
        return;
      }

      const W = 740, H = 310, padL = 52, padR = 20, padT = 30, padB = 40;
      const vals = lines.map((l) => l[metric]);
      const vMin = Math.min(...vals, metric === "hnr" ? 0 : -1.5);
      const vMax = Math.max(...vals, metric === "aei" ? 1.9 : 10);
      const sy = (v) => H - padB - ((v - vMin) / Math.max(0.01, vMax - vMin)) * (H - padT - padB);
      const zeroY = sy(0);
      const step = (W - padL - padR) / lines.length;

      const labelMap = {
        aei: "42 乐句声学用力指数 (AEI) — 红色=脆弱/呼告句，靛蓝=叙事/宣言句（点击乐句检视详情）",
        var_db: "42 乐句人声前景隔离度 (VAR dB) — 注意 02:31–02:49 弱奏副歌逆势冲高至 +8.1 dB",
        hnr: "42 乐句谐噪比声音纯净度 (HNR dB) — L29 弱奏副歌冲至全曲峰值 27.9 dB"
      };

      const bars = lines.map((l, i) => {
        const x = padL + i * step + 1.5;
        const bw = Math.max(4, step - 3);
        const yVal = sy(l[metric]);
        const yTop = Math.min(yVal, zeroY);
        const h = Math.max(2, Math.abs(yVal - zeroY));
        const isSel = l.id === activeLineId;
        const fill = isSel ? "#9b6114" : (l.is_vuln ? "#b84040" : "#1b4f91");
        return `
          <rect class="ac-bar" data-lid="${l.id}" x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${fill}" opacity="${isSel ? 1 : 0.82}" style="cursor:pointer" tabindex="0" role="button" aria-label="${esc(l.id)} ${esc(l.jp)}"/>`;
      }).join("");

      chartWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="${esc(labelMap[metric])}">
          <text x="${padL}" y="18" fill="#121b2e" font-size="11.5" font-weight="600" font-family="Noto Sans SC,sans-serif">${esc(labelMap[metric])}</text>
          <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="rgba(18,27,46,0.28)" stroke-width="1"/>
          <text x="${padL - 8}" y="${(sy(vMax) + 4).toFixed(1)}" text-anchor="end" fill="#506180" font-size="10" font-family="JetBrains Mono,monospace">${vMax.toFixed(1)}</text>
          <text x="${padL - 8}" y="${(zeroY + 4).toFixed(1)}" text-anchor="end" fill="#506180" font-size="10" font-family="JetBrains Mono,monospace">0</text>
          <text x="${padL - 8}" y="${(sy(vMin) + 4).toFixed(1)}" text-anchor="end" fill="#506180" font-size="10" font-family="JetBrains Mono,monospace">${vMin.toFixed(1)}</text>
          ${bars}
          <text x="${padL}" y="${H - 12}" fill="#506180" font-size="10" font-family="JetBrains Mono,monospace">L01 (00:18)</text>
          <text x="${(padL + (W - padL - padR) * 0.45).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#506180" font-size="10" font-family="JetBrains Mono,monospace">Bridge · 16写真 (01:57)</text>
          <text x="${(padL + (W - padL - padR) * 0.72).toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="#1b4f91" font-size="10" font-family="JetBrains Mono,monospace">弱奏副歌 (02:31)</text>
          <text x="${W - padR}" y="${H - 12}" text-anchor="end" fill="#506180" font-size="10" font-family="JetBrains Mono,monospace">L42 (03:44)</text>
        </svg>`;

      chartWrap.querySelectorAll(".ac-bar").forEach((r) => {
        const pick = () => {
          activeLineId = r.getAttribute("data-lid");
          drawAcoustics();
        };
        r.addEventListener("click", pick);
        r.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });

        const ln = lines.find((x) => x.id === activeLineId) || lines[0];
      const cleanBold = (s) => esc(s || "").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      inspector.innerHTML = `
        <h4>${esc(ln.id)} · ${esc(ln.jp)}</h4>
        <div class="line-metrics-light">
          <span>${fmtTime(ln.start_s)}–${fmtTime(ln.end_s)}</span>
          <span>AEI ${ln.aei >= 0 ? "+" : ""}${ln.aei} (#${ln.aei_rank}/42)</span>
          <span>VAR ${ln.var_db >= 0 ? "+" : ""}${ln.var_db} dB</span>
          <span>HNR ${ln.hnr} dB</span>
          <span>音拍 ${ln.mora_written}→实唱${ln.mora_sung}</span>
        </div>
        <p><strong>段落与实唱假名：</strong>${esc(ln.section)} · <span class="mono">${esc(ln.sung_kana || "—")}</span></p>
        ${ln.emotion ? `<p><strong>不可直译之日语余味：</strong>${cleanBold(ln.emotion)}</p>` : ""}
        ${ln.elliptical ? `<p><strong>省略主宾语多重指向：</strong>${cleanBold(ln.elliptical)}</p>` : ""}
        ${ln.prosody ? `<p><strong>声乐与呼吸实听：</strong>${cleanBold(ln.prosody)}</p>` : ""}
        ${ln.ortho ? `<p><strong>表記注记：</strong>${cleanBold(ln.ortho)}</p>` : ""}`;
    }

    document.querySelectorAll("[data-ac-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        metric = btn.getAttribute("data-ac-metric");
        document.querySelectorAll("[data-ac-metric]").forEach((b) => b.classList.toggle("is-active", b === btn));
        drawAcoustics();
      });
    });

    drawAcoustics();
  }

  /* --------------------------------------------------------------------------
     7. Act VIII: 研究档案馆 (Bedrock / Errata / Contested / Commentary / Authorship / Labs)
     -------------------------------------------------------------------------- */
  function renderArchive() {
    const ar = DATA.archive;
    let tab = "bedrock";
    let gradeFilter = "ALL";

    const tabsEl = document.getElementById("archive-tabs");
    const filtersEl = document.getElementById("archive-filters");
    const contentEl = document.getElementById("archive-content");

    function update() {
      const showGradeFilter = ["bedrock", "errata", "contested"].includes(tab);
      if (showGradeFilter) {
        const grades = ["ALL", "S", "A", "B", "C", "D"];
        filtersEl.innerHTML = grades.map((g) => `
          <button type="button" class="mode-btn-light ${gradeFilter === g ? "is-active" : ""}" data-gf="${g}">${g === "ALL" ? "全部等级" : `${g} 级`}</button>`).join("");
        filtersEl.querySelectorAll("[data-gf]").forEach((b) => {
          b.addEventListener("click", () => {
            gradeFilter = b.getAttribute("data-gf");
            update();
          });
        });
      } else {
        filtersEl.innerHTML = "";
      }

      const matchGrade = (str) => gradeFilter === "ALL" || String(str || "").toUpperCase().includes(gradeFilter);

      if (tab === "bedrock") {
        const rows = ar.bedrock_facts.filter((f) => matchGrade(f.grade));
        contentEl.innerHTML = `
          <div class="archive-table-wrap">
            <table class="archive-table">
              <thead><tr><th>编号</th><th>等级</th><th>领域</th><th>经组 J 独立复验锁定的基石事实</th></tr></thead>
              <tbody>${rows.map((r) => `
                <tr>
                  <td class="mono">${esc(r.id)}</td>
                  <td>${gradeBadge(r.grade)}</td>
                  <td><strong>${esc(r.domain)}</strong></td>
                  <td>${esc(r.fact)}</td>
                </tr>`).join("")}</tbody>
            </table>
          </div>`;
      } else if (tab === "errata") {
        const rows = ar.errata.filter((e) => matchGrade(e.new_grade));
        contentEl.innerHTML = `
          <div class="archive-table-wrap">
            <table class="archive-table">
              <thead><tr><th>编号</th><th>裁决</th><th>原先主张（已修正/推翻）</th><th>经复现核验的真相</th><th>新等级</th></tr></thead>
              <tbody>${rows.map((e) => `
                <tr>
                  <td class="mono">${esc(e.id)}</td>
                  <td><strong>${esc(e.verdict)}</strong></td>
                  <td>${esc(e.original_claim)}<br><span class="mono" style="font-size:0.76rem;color:#506180;">影响：${esc((e.source_affected || []).join(" / "))}</span></td>
                  <td>${esc(e.corrected_truth)}</td>
                  <td>${gradeBadge(e.new_grade)}</td>
                </tr>`).join("")}</tbody>
            </table>
          </div>`;
      } else if (tab === "contested") {
        const rows = ar.contested.filter((c) => matchGrade(c.audited_grade));
        contentEl.innerHTML = `
          <div class="archive-table-wrap">
            <table class="archive-table">
              <thead><tr><th>编号</th><th>原主张与来源</th><th>原等级 → 终审等级</th><th>反方审计理由与证据张力</th></tr></thead>
              <tbody>${rows.map((c) => `
                <tr>
                  <td class="mono">${esc(c.id)}</td>
                  <td><strong>${esc(c.claim)}</strong><br><span style="font-size:0.78rem;color:#506180;">${esc(c.origin_group)}</span></td>
                  <td><span class="mono">${esc(c.old_grade)}</span> → ${gradeBadge(c.audited_grade.charAt(0), c.audited_grade)}</td>
                  <td>${esc(c.reason)}</td>
                </tr>`).join("")}</tbody>
            </table>
          </div>`;
      } else if (tab === "commentary") {
        contentEl.innerHTML = `
          <div class="archive-table-wrap">
            <table class="archive-table">
              <thead><tr><th>时间</th><th>星街すいせい 日语逐字原文（251-0 官方副音声）</th><th>中文精译与 MV 同步锚点</th></tr></thead>
              <tbody>${ar.commentary.map((s) => `
                <tr>
                  <td class="mono" style="white-space:nowrap;">${esc(s.timestamp_label)}</td>
                  <td style="font-family:var(--font-serif);color:#121b2e;">${esc(s.ja_verbatim)}</td>
                  <td>${esc(s.zh_translation)}<br><span style="font-size:0.78rem;color:#506180;">${esc(s.mv_sync_target)} · ${esc(s.delivery_notes)}</span></td>
                </tr>`).join("")}</tbody>
            </table>
          </div>
          <div class="commentary-boundary-note">
            <strong>严格边界声明（副音声明确未提及之事项，严禁向外溢出引用）：</strong>
            ${ar.commentary_not_mentioned.map((x) => esc(typeof x === "string" ? x : (x.item || x.topic || JSON.stringify(x)))).join("；")}。
          </div>`;
      } else if (tab === "authorship") {
        contentEl.innerHTML = `
          <div class="archive-table-wrap">
            <table class="archive-table">
              <thead><tr><th>创作者 / 机构</th><th>官方署名角色</th><th>经一手核验的具体贡献</th><th>等级</th></tr></thead>
              <tbody>${ar.authorship.map((a) => `
                <tr>
                  <td><strong>${esc(a.creator)}</strong></td>
                  <td>${esc(a.official_credit)}</td>
                  <td>${(a.verified_contributions || []).map((c) => `• ${esc(c)}`).join("<br>")}</td>
                  <td>${gradeBadge(a.evidence_grade)}</td>
                </tr>`).join("")}</tbody>
            </table>
          </div>`;
      } else if (tab === "credits") {
        const creditRows = [
          ["Main Coordinator（主控编排与交付）", "gemini-4-neon-xhigh", "全案拆解、隐藏副音声提取、18 子智能体调度、总报告/终章长文撰稿、v2.0 网站开发与发布", "198 轮 / 341 工具", "新输入 1,888,722 · 缓存 46,776,640 · 输出 402,003（计 49,067,365）", "活跃 117.0 min"],
          ["Phase I · 6 组 /swarm 并行实验室", "gemini-4-neon-xhigh × 6", "acoustics / cinematography / narrative / philology / biography / sync_reviewer 六组基线实证", "317 轮 / 840 工具", "新输入 2,731,513 · 缓存 52,769,009 · 输出 802,867（计 56,303,389）", "并行累计 221.4 min"],
          ["Group A · 逐帧视觉考古", "gemini-4-neon-xhigh", "5,769 帧 4K 考古、145 张无损裁切、02:20 幽灵残影、P04 英文信、手机 -2:39 数学证伪", "35 轮 / 139 工具", "新输入 391,589 · 缓存 6,037,307 · 输出 166,815（计 6,595,711）", "28.4 min"],
          ["Group B · 终场软木板专项", "gemini-4-neon-xhigh", "33 对象亚像素测绘、P16 压底配准 (NCC=0.7658)、5 环向心塌缩、P14 去 HUD 重绘", "35 轮 / 99 工具", "新输入 321,718 · 缓存 5,616,235 · 输出 161,788（计 6,099,741）", "26.6 min"],
          ["Group C · 个人史日文考古", "gemini-4-neon-xhigh", "39 条核验日文一手原话、INNK/友人A/JTB 访谈与 6 项年表实物纠偏", "22 轮 / 129 工具", "新输入 436,066 · 缓存 5,124,262 · 输出 120,473（计 5,680,801）", "16.0 min"],
          ["Group D · 八年音乐互文", "gemini-4-neon-xhigh", "32 曲 × 23 意象星图、Stellar Stellar × 綺麗事 × だって僕は 辩证三角", "24 轮 / 89 工具", "新输入 346,496 · 缓存 4,733,756 · 输出 120,180（计 5,200,432）", "活跃 9.7 min"],
          ["Group E · 日语文学精读", "gemini-4-neon-xhigh", "42 单元显微镜语法/表記/实听音拍精注（ほほを、6 拍迷っている、のに→けど）", "22 轮 / 65 工具", "新输入 362,585 · 缓存 1,999,909 · 输出 118,709（计 2,481,203）", "活跃 14.9 min"],
          ["Group F · 导演与主创剥离", "gemini-4-neon-xhigh", "涌元/syo5/NERD 七人班底与青叶台 11 乐手档案考证、十项署名勘误", "24 轮 / 104 工具", "新输入 275,432 · 缓存 3,084,990 · 输出 133,099（计 3,493,521）", "18.0 min"],
          ["Group G · 声乐微声学", "gemini-4-neon-xhigh", "24-bit 全 42 句 DSP、重定位真声 F5/F♯5 甩音、反证 C5 F1:2f0 与克制法则", "35 轮 / 61 工具", "新输入 543,645 · 缓存 5,834,903 · 输出 145,051（计 6,523,599）", "31.3 min"],
          ["Group H · 心理叙事与时间", "gemini-4-neon-xhigh", "螺旋羊皮纸时间本体论、6 重时间层、无摄影师快照与 8 大互竞模型", "14 轮 / 58 工具", "新输入 159,324 · 缓存 1,649,801 · 输出 87,588（计 1,896,713）", "活跃 7.7 min"],
          ["Group I · 全球社群考古", "gemini-4-neon-xhigh", "1,180 净评 + 22 篇 note + 507 楼 5ch 深挖，首个捕捉隐藏官方副音声线索", "39 轮 / 259 工具", "新输入 611,482 · 缓存 8,194,693 · 输出 143,202（计 8,949,377）", "23.0 min"],
          ["Group X · X/Twitter 考古 (v1)", "grok-4.7 (High, Cursor CLI)", "逐条核验 78 条带 Status ID 主创/官方一手推文、镜头级分工与睡衣周边实物对照", "1 长程会话 / 79 工具", "未由 Cursor CLI 日志导出（严守零估算原则，不编造）", "16.6 min"],
          ["Group X-2 · 原生 Grok CLI 补全", "grok-4.7-build (High, 原生 grok CLI × 5)", "原生 x_keyword_search/x_thread_fetch 四路并行净增 110 条带 ID 推文（合并 188 条）：2018–2026 历史原推、副号感怀、实录弦乐与 TFT #736 四人证言、日语老粉冷门考据全网普查", "45 模型轮 / 54 本地工具", "新输入 1,090,506 · 缓存 7,070,976 · 输出 184,835（含推理 96,848；计 8,346,317）", "并行 9.5m / 累计 30.3 min"],
          ["Group K · 官方副音声破译", "gemini-4-neon-xhigh", "双轮盲听逐字转录 YouTube 251-0 官方副音声 36 段口述史，锁定 9 项 S 级实锤", "24 轮 / 35 工具", "新输入 167,183 · 缓存 786,870 · 输出 52,539（计 1,006,592）", "13.5 min"],
          ["Group J · 两轮反方对抗终审", "gemini-4-neon-xhigh", "推翻 12.5:1 编解码伪影与 10 项站点缺陷；跨 11 组复测与公开自我纠错，锁定 24 基石与 21 勘误", "39 轮 / 174 工具", "新输入 1,003,637 · 缓存 7,965,861 · 输出 205,544（计 9,175,042）", "活跃 33.8 min"]
        ];
        contentEl.innerHTML = `
          <div class="archive-table-wrap">
            <table class="archive-table">
              <thead><tr><th>署名角色</th><th>模型</th><th>承担工作</th><th>轮次 / 工具</th><th>日志实测 Token 计量</th><th>活跃耗时</th></tr></thead>
              <tbody>${creditRows.map((r) => `
                <tr>
                  <td><strong>${esc(r[0])}</strong></td>
                  <td class="mono" style="white-space:nowrap;">${esc(r[1])}</td>
                  <td>${esc(r[2])}</td>
                  <td class="mono" style="white-space:nowrap;">${esc(r[3])}</td>
                  <td class="mono" style="font-size:0.78rem;">${esc(r[4])}</td>
                  <td class="mono" style="white-space:nowrap;">${esc(r[5])}</td>
                </tr>`).join("")}</tbody>
            </table>
          </div>
          <div class="commentary-boundary-note">
            <strong>全案算力与人类署名总计（2026-12-24 实测）：</strong>人类发起、数据授权与总审阅：<strong>@lux032</strong> · Phase II 研究蓝图设计：<strong>Astra</strong>。<br>
            AI 共调度 <strong>24 个实例</strong>（18 × <code>gemini-4-neon-xhigh</code> + 1 × Cursor <code>grok-4.7</code> + 5 × 原生 <code>grok</code> CLI <code>grok-4.7-build</code>），工具调用 <strong>2,526+ 次</strong>；日志实测总吞吐 <strong>170,819,803+ tokens</strong>（Gemini Neon <code>162,473,486</code> + 原生 Grok CLI <code>8,346,317</code>；不含缓存净计 <code>13,174,591+</code>）。有效活跃挂钟耗时约 <strong>3 小时 15 分钟</strong>，等效并行累计单核研究工时 <strong>608.2 agent-min（约 10 小时 08 分钟）</strong>。
          </div>`;
      } else {
        contentEl.innerHTML = `
          <div class="archive-table-wrap">
            <table class="archive-table">
              <thead><tr><th>研究组</th><th>独立专题</th><th>实证产出规模</th><th>组 J 终审状态</th></tr></thead>
              <tbody>${ar.labs.map((l) => `
                <tr>
                  <td><strong>${esc(l.group)}</strong></td>
                  <td>${esc(l.name)}</td>
                  <td class="mono">${esc(l.count)}</td>
                  <td>${esc(l.verdict)}</td>
                </tr>`).join("")}</tbody>
            </table>
          </div>
          <div class="commentary-boundary-note">
            <strong>数据与样本透明声明：</strong>原生 4K 影片 <code>3840×2160 / 24.000 fps / 5,769 帧</code>；无损音频 <code>24-bit / 44.1 kHz WAV</code>；官方副音声 <code>YouTube 251-0 [ja-desc] 239.3s</code>；X/Twitter 一手核验 <code>${ar.tweets_count}</code> 条带 Status ID 推文；YouTube 评论语料净有效 <code>1,180</code> 条（含 103 条低赞长评）；第一阶段全部成果与网站已原封不动归档于 <a href="phase1/index.html" target="_blank" rel="noopener">Phase I 快照（/phase1/）</a>。
          </div>`;
      }
    }

    tabsEl.querySelectorAll(".archive-tab").forEach((b) => {
      b.addEventListener("click", () => {
        tab = b.getAttribute("data-tab");
        gradeFilter = "ALL";
        tabsEl.querySelectorAll(".archive-tab").forEach((x) => x.classList.toggle("is-active", x === b));
        update();
      });
    });

    update();
  }

  /* --------------------------------------------------------------------------
     8. Act IX: 终章阅读馆《当那颗星终于等到了天亮》
     -------------------------------------------------------------------------- */
  function renderEssay() {
    const { title, paragraphs } = DATA.essay;
    const el = document.getElementById("essay-article");
    const htmlParas = paragraphs.map((p) => {
      // Allow intentional bold spans (**...**) from markdown cleanly
      const formatted = esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      return `<p>${formatted}</p>`;
    }).join("");
    el.innerHTML = `<h2>${esc(title)}</h2>${htmlParas}`;
  }

  /* --------------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------------- */
  initHeaderAndScroll();
  renderBreakthroughs();
  renderMuseum();
  renderCorkboard();
  renderMicroscope();
  renderConstellation();
  renderCompareAndAcoustics();
  renderArchive();
  renderEssay();
})();
