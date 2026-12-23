/* Jiang Lab — Interactive Scientific Conceptual Animations
   Three lightweight, responsive SVG+CSS conceptual schematics for research.html:
   1. OPD: SAM interface modification & dark-current leakage suppression
   2. SAM: Bare ITO vs. SAM / Co-SAM dipole interface engineering
   3. OPV: Grazing-incidence X-ray scattering (GIWAXS) molecular packing orientation */

(function () {
  const state = {
    track: "opd",
    lang: "zh",
    opdSam: true,
    opdLight: false,
    samMode: "cosam", // 'bare' | 'cosam'
    opvOrient: "face-on" // 'face-on' | 'edge-on' | 'disordered'
  };

  function isReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function escapeText(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const COPY = {
    zh: {
      disclaimer: "互動概念示意（非實測數據曲線）",
      opd: {
        noSam: "無 SAM 改質",
        withSam: "導入 SAM 改質",
        dark: "暗態逆偏壓",
        light: "光照偵測",
        labelTop: "頂部電極",
        labelActive: "有機主動層",
        labelSamOn: "SAM 介面層",
        labelSamOff: "未改質介面（缺陷態）",
        labelSub: "ITO 基板",
        statusDarkNoSam: "介面陷阱態導致載子漏電路徑較多，暗電流與雜訊偏高。",
        statusDarkSam: "SAM 形成介面能障並鈍化缺陷，有效抑制暗態漏電載子注入。",
        statusLightNoSam: "光生載子可分離收集，但部分載子易受介面缺陷捕獲複合。",
        statusLightSam: "入射光產生電子–電洞對並經由改質介面順暢收集，提升偵測對比。",
        qualHigh: "漏電傾向：偏高",
        qualLow: "漏電傾向：受抑制",
        qualLightNoSam: "載子收集：部分缺陷複合",
        qualLightSam: "載子收集：順暢分離"
      },
      sam: {
        bare: "未改質裸電極 (Bare ITO)",
        cosam: "SAM／Co-SAM 介面改質",
        labelActive: "有機主動層 (OPV / OPD)",
        labelSub: "ITO 導電玻璃基板",
        labelDipole: "偶極排列",
        badgeBare: "介面匹配：陷阱與能障不均",
        badgeCosam: "介面匹配：功函數對齊・順暢提取",
        captionBare:
          "裸 ITO 電極表面存在懸鍵與缺陷態，能階落差較大，容易造成電洞提取受阻、介面複合與批次效能波動。",
        captionCosam:
          "導入 SAM／Co-SAM 單分子層形成整齊介面偶極，調控電極功函數並鈍化缺陷，促進電荷順暢提取與元件再現性。"
      },
      opv: {
        faceOn: "Face-on 為主",
        edgeOn: "Edge-on 為主",
        disordered: "混亂／低結晶",
        labelBeam: "NSRRC X 光入射",
        labelFilm: "有機薄膜",
        labelSub: "基板",
        labelDet: "2D GIWAXS 偵測面",
        captions: {
          "face-on": "分子平面平行基板（Face-on）：π–π 堆疊訊號 (010) 集中於面外方向 qz，層間 (100) 位於面內 qxy，有利於垂直方向電荷傳輸。",
          "edge-on": "分子平面垂直基板（Edge-on）：層間堆疊訊號 (100) 位於面外方向 qz，π–π 堆疊 (010) 轉至面內方向 qxy。",
          "disordered": "分子排列較無偏好配向：繞射訊號展寬為均勻環狀（isotropic ring），結晶有序度與方向性較低。"
        }
      }
    },
    en: {
      disclaimer: "Interactive conceptual schematic (not experimental data)",
      opd: {
        noSam: "No SAM",
        withSam: "With SAM",
        dark: "Dark (Reverse Bias)",
        light: "Under Illumination",
        labelTop: "Top Electrode",
        labelActive: "Organic Active Layer",
        labelSamOn: "SAM Interface Layer",
        labelSamOff: "Unmodified Interface (Traps)",
        labelSub: "ITO Substrate",
        statusDarkNoSam: "Interfacial trap states enable unwanted leakage pathways, elevating dark current and noise.",
        statusDarkSam: "The ordered SAM passivates defects and creates an energetic barrier, suppressing dark-current leakage.",
        statusLightNoSam: "Photogenerated carriers separate under light, though interfacial traps can induce partial recombination.",
        statusLightSam: "Incident photons generate electron–hole pairs that extract efficiently across the modified interface.",
        qualHigh: "Leakage tendency: Elevated",
        qualLow: "Leakage tendency: Suppressed",
        qualLightNoSam: "Collection: Partial trap loss",
        qualLightSam: "Collection: Efficient extraction"
      },
      sam: {
        bare: "Bare ITO Electrode",
        cosam: "SAM / Co-SAM Modified",
        labelActive: "Organic Active Layer (OPV / OPD)",
        labelSub: "ITO Conductive Substrate",
        labelDipole: "Dipole",
        badgeBare: "Interface: Traps & barrier mismatch",
        badgeCosam: "Interface: Aligned work function & efficient extraction",
        captionBare:
          "Bare ITO carries surface defects and an energy-level mismatch, impeding hole extraction and increasing interfacial recombination and batch variation.",
        captionCosam:
          "An ordered SAM/co-SAM monolayer introduces a uniform interfacial dipole that tunes work function and passivates traps for efficient charge extraction and reproducibility."
      },
      opv: {
        faceOn: "Face-on",
        edgeOn: "Edge-on",
        disordered: "Disordered",
        labelBeam: "NSRRC X-ray beam",
        labelFilm: "Organic film",
        labelSub: "Substrate",
        labelDet: "2D GIWAXS detector",
        captions: {
          "face-on": "Face-on orientation: π–π stacking (010) concentrates out-of-plane along qz while lamellar (100) appears in-plane along qxy, favoring vertical charge transport.",
          "edge-on": "Edge-on orientation: lamellar stacking (100) sits out-of-plane along qz and π–π stacking (010) rotates in-plane along qxy.",
          "disordered": "Disordered packing: without preferred orientation, scattering broadens into a diffuse isotropic ring."
        }
      }
    }
  };

  function buildOpdMarkup(c) {
    const { opdSam, opdLight } = state;
    const isDark = !opdLight;
    const caption = isDark
      ? (opdSam ? c.statusDarkSam : c.statusDarkNoSam)
      : (opdSam ? c.statusLightSam : c.statusLightNoSam);
    const badgeText = isDark
      ? (opdSam ? c.qualLow : c.qualHigh)
      : (opdSam ? c.qualLightSam : c.qualLightNoSam);

    const statusTone = isDark
      ? (opdSam ? "is-good" : "is-warn")
      : (opdSam ? "is-good" : "is-neutral");

    const trapXs = [130, 210, 300, 390, 470];
    const trapsSvg = !opdSam
      ? trapXs
          .map(
            (x) =>
              `<polygon points="${x},142 ${x + 6},148 ${x},154 ${x - 6},148" fill="#b44d3c" fill-opacity="0.88" />`
          )
          .join("")
      : "";

    const samXs = [];
    for (let x = 96; x <= 504; x += 24) samXs.push(x);
    const samSvg = opdSam
      ? samXs
          .map(
            (x) =>
              `<g class="sci-sam-mol">
                <circle cx="${x}" cy="151" r="3.5" fill="#1e3f6e" />
                <line x1="${x}" y1="147" x2="${x}" y2="132" stroke="#1e3f6e" stroke-width="2" stroke-linecap="round" />
              </g>`
          )
          .join("")
      : "";

    let carriersSvg = "";
    if (isDark && !opdSam) {
      const paths = [130, 210, 300, 390, 470];
      carriersSvg = paths
        .map(
          (x, idx) =>
            `<circle class="sci-carrier sci-carrier--leak" cx="${x}" cy="154" r="4.5" fill="#b44d3c" style="animation-delay:${idx * 0.35}s" />`
        )
        .join("");
    } else if (isDark && opdSam) {
      const paths = [168, 288, 408];
      carriersSvg = paths
        .map(
          (x, idx) =>
            `<circle class="sci-carrier sci-carrier--blocked" cx="${x}" cy="176" r="4" fill="#b44d3c" fill-opacity="0.72" style="animation-delay:${idx * 0.45}s" />`
        )
        .join("");
    } else {
      const rayXs = [170, 300, 430];
      const rays = rayXs
        .map(
          (x, idx) =>
            `<line class="sci-photon-ray" x1="${x}" y1="210" x2="${x}" y2="112" stroke="#1e3f6e" stroke-width="1.6" stroke-dasharray="5 5" stroke-opacity="0.55" style="animation-delay:${idx * 0.25}s" />`
        )
        .join("");

      const pairXs = [170, 300, 430];
      const electrons = pairXs
        .map(
          (x, idx) =>
            `<circle class="sci-carrier sci-carrier--up" cx="${x + 12}" cy="100" r="4.2" fill="#1e3f6e" style="animation-delay:${idx * 0.3}s" />`
        )
        .join("");
      const holes = pairXs
        .map(
          (x, idx) =>
            `<circle class="sci-carrier ${opdSam ? "sci-carrier--down" : "sci-carrier--trapped"}" cx="${x - 12}" cy="100" r="4.2" fill="#ffffff" stroke="#1e3f6e" stroke-width="2" style="animation-delay:${idx * 0.3}s" />`
        )
        .join("");
      carriersSvg = rays + electrons + holes;
    }

    return `
      <div class="sci-controls">
        <div class="sci-btn-group" role="group" aria-label="Interface modification">
          <button type="button" class="sci-btn" data-sci-opd-sam="false" aria-pressed="${String(!opdSam)}">${escapeText(c.noSam)}</button>
          <button type="button" class="sci-btn" data-sci-opd-sam="true" aria-pressed="${String(opdSam)}">${escapeText(c.withSam)}</button>
        </div>
        <div class="sci-btn-group" role="group" aria-label="Illumination condition">
          <button type="button" class="sci-btn" data-sci-opd-light="false" aria-pressed="${String(isDark)}">${escapeText(c.dark)}</button>
          <button type="button" class="sci-btn" data-sci-opd-light="true" aria-pressed="${String(opdLight)}">${escapeText(c.light)}</button>
        </div>
      </div>

      <div class="sci-stage">
        <svg class="sci-svg" viewBox="0 0 600 216" role="img" aria-label="OPD interface charge transport schematic">
          <rect x="64" y="18" width="472" height="30" rx="4" fill="#e6e9ef" stroke="#b3bac7" stroke-width="1" />
          <text x="300" y="38" text-anchor="middle" fill="#15181e" font-size="13" font-weight="600">${escapeText(c.labelTop)}</text>

          <rect x="64" y="54" width="472" height="72" rx="4" fill="#dce7f5" stroke="#6f8eb5" stroke-width="1" />
          <text x="80" y="74" fill="#1e3f6e" font-size="12" font-weight="600">${escapeText(c.labelActive)}</text>

          <rect x="64" y="128" width="472" height="30" rx="2" fill="${opdSam ? "#ebf0f6" : "#f7ece9"}" stroke="${opdSam ? "#1e3f6e" : "#b44d3c"}" stroke-width="1" stroke-dasharray="${opdSam ? "none" : "4 3"}" />
          ${samSvg}
          ${trapsSvg}

          <rect x="64" y="164" width="472" height="30" rx="4" fill="#efefe9" stroke="#c0c5ce" stroke-width="1" />
          <text x="300" y="184" text-anchor="middle" fill="#434a58" font-size="13" font-weight="500">${escapeText(c.labelSub)}</text>

          ${carriersSvg}
        </svg>
      </div>

      <div class="sci-footer">
        <span class="sci-status ${statusTone}">${escapeText(badgeText)}</span>
        <p class="sci-caption">${escapeText(caption)}</p>
      </div>
    `;
  }

  function buildSamMarkup(c) {
    const isModified = state.samMode === "cosam";
    const statusTone = isModified ? "is-good" : "is-warn";
    const badgeText = isModified ? c.badgeCosam : c.badgeBare;
    const caption = isModified ? c.captionCosam : c.captionBare;

    let interfaceGraphic = "";
    let carriersSvg = "";

    if (isModified) {
      // Alternating SAM + Co-SAM ordered molecular monolayer with dipole arrows
      const molXs = [];
      for (let x = 92; x <= 508; x += 26) molXs.push(x);
      interfaceGraphic = molXs
        .map((x, idx) => {
          const isCo = idx % 3 === 1;
          const color = isCo ? "#4c72a3" : "#1e3f6e";
          const topY = isCo ? 114 : 106;
          return `<g class="sci-sam-mol">
            <circle cx="${x}" cy="144" r="3.6" fill="${color}" />
            <line x1="${x}" y1="140" x2="${x}" y2="${topY}" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />
            <circle cx="${x}" cy="${topY}" r="2.2" fill="${color}" />
          </g>`;
        })
        .join("");

      const flowXs = [156, 300, 444];
      carriersSvg = flowXs
        .map(
          (x, idx) =>
            `<circle class="sci-carrier sci-carrier--down" cx="${x}" cy="76" r="4.2" fill="#ffffff" stroke="#1e3f6e" stroke-width="2" style="animation-delay:${idx * 0.35}s" />`
        )
        .join("");
    } else {
      // Trap sites & uneven extraction barrier on Bare ITO
      const trapXs = [118, 194, 272, 348, 424, 492];
      interfaceGraphic = trapXs
        .map(
          (x) =>
            `<polygon points="${x},134 ${x + 7},142 ${x},150 ${x - 7},142" fill="#b44d3c" fill-opacity="0.86" />`
        )
        .join("");

      const trappedXs = [194, 348, 424];
      carriersSvg = trappedXs
        .map(
          (x, idx) =>
            `<circle class="sci-carrier sci-carrier--trapped" cx="${x}" cy="84" r="4.2" fill="#ffffff" stroke="#b44d3c" stroke-width="2" style="animation-delay:${idx * 0.35}s" />`
        )
        .join("");
    }

    return `
      <div class="sci-controls">
        <div class="sci-btn-group" role="group" aria-label="SAM interface comparison">
          <button type="button" class="sci-btn" data-sci-sam-mode="bare" aria-pressed="${String(!isModified)}">${escapeText(c.bare)}</button>
          <button type="button" class="sci-btn" data-sci-sam-mode="cosam" aria-pressed="${String(isModified)}">${escapeText(c.cosam)}</button>
        </div>
      </div>

      <div class="sci-stage">
        <svg class="sci-svg" viewBox="0 0 600 206" role="img" aria-label="Bare ITO vs SAM/Co-SAM interface comparison schematic">
          <!-- Organic Active Layer -->
          <rect x="64" y="28" width="472" height="68" rx="4" fill="#dce7f5" stroke="#6f8eb5" stroke-width="1" />
          <text x="80" y="50" fill="#1e3f6e" font-size="12.5" font-weight="600">${escapeText(c.labelActive)}</text>

          <!-- Interface Band -->
          <rect x="64" y="100" width="472" height="52" rx="3" fill="${isModified ? "#ebf0f6" : "#f7ece9"}" stroke="${isModified ? "#1e3f6e" : "#b44d3c"}" stroke-width="1" stroke-dasharray="${isModified ? "none" : "4 3"}" />
          ${interfaceGraphic}
          ${isModified ? `<text x="524" y="116" text-anchor="end" fill="#1e3f6e" font-size="11" font-weight="600">↑ ${escapeText(c.labelDipole)}</text>` : ""}

          <!-- ITO Substrate -->
          <rect x="64" y="156" width="472" height="34" rx="4" fill="#e6e9ef" stroke="#9aa3b2" stroke-width="1" />
          <text x="300" y="178" text-anchor="middle" fill="#15181e" font-size="13" font-weight="600">${escapeText(c.labelSub)}</text>

          ${carriersSvg}
        </svg>
      </div>

      <div class="sci-footer">
        <span class="sci-status ${statusTone}">${escapeText(badgeText)}</span>
        <p class="sci-caption">${escapeText(caption)}</p>
      </div>
    `;
  }

  function buildOpvMarkup(c) {
    const orient = state.opvOrient;

    let mols = "";
    if (orient === "face-on") {
      const cols = [110, 180, 250];
      const rows = [112, 126, 140];
      cols.forEach((cx) => {
        rows.forEach((ry) => {
          mols += `<rect x="${cx - 22}" y="${ry}" width="44" height="6" rx="3" fill="#1e3f6e" fill-opacity="0.86" />`;
        });
      });
    } else if (orient === "edge-on") {
      const xs = [94, 114, 134, 174, 194, 214, 250, 270];
      xs.forEach((x) => {
        mols += `<rect x="${x}" y="106" width="6" height="44" rx="3" fill="#1e3f6e" fill-opacity="0.86" />`;
      });
    } else {
      const items = [
        [102, 116, 22], [146, 134, -38], [188, 112, 48],
        [226, 136, -15], [262, 118, 65], [128, 140, 12],
        [170, 128, -62], [208, 142, 28], [252, 140, -45]
      ];
      items.forEach(([x, y, deg]) => {
        mols += `<rect x="${x - 16}" y="${y - 3}" width="32" height="6" rx="3" fill="#1e3f6e" fill-opacity="0.72" transform="rotate(${deg} ${x} ${y})" />`;
      });
    }

    let arcs = "";
    if (orient === "face-on") {
      arcs = `
        <path d="M 442 96 A 70 70 0 0 1 488 96" fill="none" stroke="#1e3f6e" stroke-width="8" stroke-linecap="round" />
        <path d="M 421 154 A 44 44 0 0 1 428 134" fill="none" stroke="#6f8eb5" stroke-width="7" stroke-linecap="round" />
        <path d="M 509 154 A 44 44 0 0 0 502 134" fill="none" stroke="#6f8eb5" stroke-width="7" stroke-linecap="round" />
        <text x="465" y="84" text-anchor="middle" fill="#1e3f6e" font-size="11.5" font-weight="600">(010) π–π</text>
        <text x="396" y="138" text-anchor="middle" fill="#434a58" font-size="11">(100)</text>
        <text x="534" y="138" text-anchor="middle" fill="#434a58" font-size="11">(100)</text>
      `;
    } else if (orient === "edge-on") {
      arcs = `
        <path d="M 448 122 A 44 44 0 0 1 482 122" fill="none" stroke="#6f8eb5" stroke-width="8" stroke-linecap="round" />
        <path d="M 398 158 A 68 68 0 0 1 406 130" fill="none" stroke="#1e3f6e" stroke-width="7" stroke-linecap="round" />
        <path d="M 532 158 A 68 68 0 0 0 524 130" fill="none" stroke="#1e3f6e" stroke-width="7" stroke-linecap="round" />
        <text x="465" y="110" text-anchor="middle" fill="#434a58" font-size="11.5" font-weight="600">(100)</text>
        <text x="388" y="120" text-anchor="middle" fill="#1e3f6e" font-size="11" font-weight="600">(010)</text>
        <text x="542" y="120" text-anchor="middle" fill="#1e3f6e" font-size="11" font-weight="600">(010)</text>
      `;
    } else {
      arcs = `
        <path d="M 405 162 A 60 60 0 0 1 525 162" fill="none" stroke="#6f8eb5" stroke-width="10" stroke-opacity="0.55" />
        <path d="M 426 162 A 39 39 0 0 1 504 162" fill="none" stroke="#1e3f6e" stroke-width="7" stroke-opacity="0.38" />
        <text x="465" y="88" text-anchor="middle" fill="#434a58" font-size="11.5">isotropic ring</text>
      `;
    }

    return `
      <div class="sci-controls">
        <div class="sci-btn-group" role="group" aria-label="Molecular packing orientation">
          <button type="button" class="sci-btn" data-sci-opv="face-on" aria-pressed="${String(orient === "face-on")}">${escapeText(c.faceOn)}</button>
          <button type="button" class="sci-btn" data-sci-opv="edge-on" aria-pressed="${String(orient === "edge-on")}">${escapeText(c.edgeOn)}</button>
          <button type="button" class="sci-btn" data-sci-opv="disordered" aria-pressed="${String(orient === "disordered")}">${escapeText(c.disordered)}</button>
        </div>
      </div>

      <div class="sci-stage">
        <svg class="sci-svg" viewBox="0 0 600 206" role="img" aria-label="GIWAXS grazing-incidence X-ray scattering orientation schematic">
          <rect x="64" y="96" width="232" height="62" rx="4" fill="#ebf0f6" stroke="#829abb" stroke-width="1" />
          ${mols}
          <rect x="64" y="160" width="232" height="24" rx="3" fill="#efefe9" stroke="#c0c5ce" stroke-width="1" />
          <text x="180" y="176" text-anchor="middle" fill="#434a58" font-size="11.5">${escapeText(c.labelSub)}</text>

          <line class="sci-xray-beam" x1="20" y1="68" x2="180" y2="128" stroke="#1e3f6e" stroke-width="2" stroke-dasharray="6 4" />
          <line class="sci-xray-beam" x1="180" y1="128" x2="342" y2="78" stroke="#6f8eb5" stroke-width="1.8" stroke-dasharray="6 4" />
          <text x="86" y="64" text-anchor="middle" fill="#1e3f6e" font-size="11.5" font-weight="600">${escapeText(c.labelBeam)}</text>

          <rect x="356" y="28" width="218" height="156" rx="6" fill="#fafaf7" stroke="#c0c5ce" stroke-width="1" />
          <text x="465" y="48" text-anchor="middle" fill="#434a58" font-size="12" font-weight="600">${escapeText(c.labelDet)}</text>
          <line x1="465" y1="60" x2="465" y2="170" stroke="rgba(21,24,30,0.22)" stroke-width="1" />
          <line x1="376" y1="164" x2="554" y2="164" stroke="rgba(21,24,30,0.22)" stroke-width="1" />
          <text x="478" y="68" fill="#434a58" font-size="11.5" font-weight="600">qz</text>
          <text x="546" y="156" text-anchor="end" fill="#434a58" font-size="11.5" font-weight="600">qxy</text>
          ${arcs}
        </svg>
      </div>

      <div class="sci-footer">
        <p class="sci-caption">${escapeText(c.captions[orient])}</p>
      </div>
    `;
  }

  function render() {
    const root = document.getElementById("sci-anim-root");
    if (!root) return;

    const c = COPY[state.lang] || COPY.zh;
    let body = "";
    if (state.track === "opd") body = buildOpdMarkup(c.opd);
    else if (state.track === "sam") body = buildSamMarkup(c.sam);
    else if (state.track === "opv") body = buildOpvMarkup(c.opv);

    root.innerHTML = `
      <div class="sci-anim-head">
        <span class="sci-disclaimer">${escapeText(c.disclaimer)}</span>
      </div>
      ${body}
    `;

    root.querySelectorAll("[data-sci-opd-sam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.opdSam = btn.getAttribute("data-sci-opd-sam") === "true";
        render();
      });
    });
    root.querySelectorAll("[data-sci-opd-light]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.opdLight = btn.getAttribute("data-sci-opd-light") === "true";
        render();
      });
    });

    root.querySelectorAll("[data-sci-sam-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.samMode = btn.getAttribute("data-sci-sam-mode") || "cosam";
        render();
      });
    });

    root.querySelectorAll("[data-sci-opv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.opvOrient = btn.getAttribute("data-sci-opv") || "face-on";
        render();
      });
    });

    if (isReducedMotion()) {
      root.classList.add("is-reduced-motion");
    }
  }

  window.updateSciAnimation = function (trackKey, lang) {
    if (trackKey && trackKey !== state.track) {
      state.track = trackKey;
    }
    if (lang) state.lang = lang;
    render();
  };

  document.addEventListener("DOMContentLoaded", () => {
    const langAttr = document.documentElement.lang || "zh-Hant";
    state.lang = langAttr.startsWith("en") ? "en" : "zh";
    const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    if (hash === "opd" || hash === "sam" || hash === "opv") {
      state.track = hash;
    }
    render();
  });
})();
