/* ==========================================================================
   宝くじ完全図鑑 — データ可視化モジュール
   1) 確率 × 最高賞金 インタラクティブ対数散布図（SVG）
   2) 令和6年度 売上配分バー ＆ 公営競技 払戻率比較バー
   ========================================================================== */

(function () {
  "use strict";

  const CAT_COLORS = {
    jumbo: "#C63527",
    number: "#1F4E79",
    instant: "#1E6F5C",
    sports: "#9E621C",
    archive: "#5E6775"
  };

  // ラベル重複を避けるための個別オフセット設定（dx, dy, anchor）
  const LABEL_OFFSETS = {
    "nenmatsu-jumbo": { dx: -8, dy: -12, anchor: "end", short: "年末ジャンボ" },
    "summer-premium": { dx: -8, dy: -12, anchor: "end", short: "サマープレミアム" },
    "loto7": { dx: 10, dy: 4, anchor: "start", short: "ロト7" },
    "mega-big": { dx: -10, dy: 14, anchor: "end", short: "MEGA BIG" },
    "summer-jumbo": { dx: -10, dy: 4, anchor: "end", short: "サマージャンボ" },
    "loto6": { dx: -10, dy: -10, anchor: "end", short: "ロト6" },
    "big": { dx: 10, dy: -8, anchor: "start", short: "BIG" },
    "dream-jumbo": { dx: 10, dy: 14, anchor: "start", short: "ドリーム" },
    "halloween-jumbo": { dx: 10, dy: 4, anchor: "start", short: "ハロウィン" },
    "valentine-jumbo": { dx: -10, dy: 14, anchor: "end", short: "バレンタイン" },
    "nenmatsu-mini": { dx: -10, dy: -10, anchor: "end", short: "年末ミニ" },
    "quickone": { dx: 10, dy: 14, anchor: "start", short: "クイックワン" },
    "miniloto": { dx: 10, dy: -8, anchor: "start", short: "ミニロト" },
    "bingo5": { dx: -10, dy: 14, anchor: "end", short: "ビンゴ5" },
    "scratch": { dx: 10, dy: 12, anchor: "start", short: "スクラッチ" },
    "numbers4": { dx: -10, dy: -10, anchor: "end", short: "ナンバーズ4" },
    "numbers3": { dx: 10, dy: -10, anchor: "start", short: "ナンバーズ3" },
    "kisekae-qoochan": { dx: 10, dy: 12, anchor: "start", short: "クーちゃん(終)" },
    "big-series": { dx: -10, dy: -10, anchor: "end", short: "BIG1000等" },
    "tsujyo-block": { dx: 10, dy: -10, anchor: "start", short: "通常・ブロック" }
  };

  function renderScatterPlot(lotteries, onSelectLottery) {
    const wrap = document.getElementById("scatter-wrap");
    const tooltip = document.getElementById("scatter-tooltip");
    if (!wrap) return;

    // 散布図ではサマージャンボミニを年末ミニと重複回避のため間引きつつ全主要種を掲載
    const items = lotteries.filter((d) => d.id !== "summer-mini");

    const W = 680;
    const H = 430;
    const pad = { top: 26, right: 28, bottom: 56, left: 74 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    // X: log10(firstProbDenom) from 2.4 (1/250) to 7.5 (1/31,600,000) -> 左ほど当たりやすい、右ほど難関
    const xMin = 2.5;
    const xMax = 7.55;
    // Y: log10(maxPrize) from 3.8 (約6,300円) to 9.35 (約22億円)
    const yMin = 3.8;
    const yMax = 9.35;

    const scaleX = (denom) => {
      const v = Math.log10(Math.max(100, denom));
      return pad.left + ((v - xMin) / (xMax - xMin)) * plotW;
    };

    const scaleY = (prize) => {
      const v = Math.log10(Math.max(1000, prize));
      return pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH;
    };

    const xTicks = [
      { exp: 3, label: "1/1,000" },
      { exp: 4, label: "1/1万" },
      { exp: 5, label: "1/10万" },
      { exp: 6, label: "1/100万" },
      { exp: 7, label: "1/1,000万" }
    ];

    const yTicks = [
      { exp: 4, label: "1万円" },
      { exp: 5, label: "10万円" },
      { exp: 6, label: "100万円" },
      { exp: 7, label: "1,000万円" },
      { exp: 8, label: "1億円" },
      { exp: 9, label: "10億円" }
    ];

    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("class", "scatter-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "宝くじの1等当選確率と最高賞金の対数散布図");

    // 背景プロット領域
    const bgRect = document.createElementNS(ns, "rect");
    bgRect.setAttribute("x", pad.left);
    bgRect.setAttribute("y", pad.top);
    bgRect.setAttribute("width", plotW);
    bgRect.setAttribute("height", plotH);
    bgRect.setAttribute("fill", "#FAF7F0");
    bgRect.setAttribute("stroke", "#DFD6C0");
    bgRect.setAttribute("rx", "4");
    svg.appendChild(bgRect);

    // 縦グリッド & X軸ラベル
    xTicks.forEach((t) => {
      const x = scaleX(Math.pow(10, t.exp));
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", x);
      line.setAttribute("y1", pad.top);
      line.setAttribute("x2", x);
      line.setAttribute("y2", pad.top + plotH);
      line.setAttribute("stroke", "#E7DFCD");
      line.setAttribute("stroke-dasharray", "3 4");
      svg.appendChild(line);

      const txt = document.createElementNS(ns, "text");
      txt.setAttribute("x", x);
      txt.setAttribute("y", pad.top + plotH + 20);
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("fill", "#5C6573");
      txt.setAttribute("font-size", "11");
      txt.setAttribute("font-family", "IBM Plex Mono, monospace");
      txt.textContent = t.label;
      svg.appendChild(txt);
    });

    // 横グリッド & Y軸ラベル
    yTicks.forEach((t) => {
      const y = scaleY(Math.pow(10, t.exp));
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", pad.left);
      line.setAttribute("y1", y);
      line.setAttribute("x2", pad.left + plotW);
      line.setAttribute("y2", y);
      line.setAttribute("stroke", "#E7DFCD");
      line.setAttribute("stroke-dasharray", "3 4");
      svg.appendChild(line);

      const txt = document.createElementNS(ns, "text");
      txt.setAttribute("x", pad.left - 10);
      txt.setAttribute("y", y + 4);
      txt.setAttribute("text-anchor", "end");
      txt.setAttribute("fill", "#5C6573");
      txt.setAttribute("font-size", "11");
      txt.setAttribute("font-family", "Noto Sans JP, sans-serif");
      txt.textContent = t.label;
      svg.appendChild(txt);
    });

    // 軸タイトル
    const xTitle = document.createElementNS(ns, "text");
    xTitle.setAttribute("x", pad.left + plotW / 2);
    xTitle.setAttribute("y", H - 10);
    xTitle.setAttribute("text-anchor", "middle");
    xTitle.setAttribute("fill", "#3F4A5A");
    xTitle.setAttribute("font-size", "12");
    xTitle.setAttribute("font-weight", "600");
    xTitle.textContent = "← 当たりやすい　　1等当せん確率（対数スケール）　　超難関 →";
    svg.appendChild(xTitle);

    const yTitle = document.createElementNS(ns, "text");
    yTitle.setAttribute("transform", `translate(18, ${pad.top + plotH / 2}) rotate(-90)`);
    yTitle.setAttribute("text-anchor", "middle");
    yTitle.setAttribute("fill", "#3F4A5A");
    yTitle.setAttribute("font-size", "12");
    yTitle.setAttribute("font-weight", "600");
    yTitle.textContent = "最高当せん金額（対数スケール）";
    svg.appendChild(yTitle);

    // ゾーン注釈（左上：高効率コツコツ／右上：一攫千金億ゾーン）
    const zoneHigh = document.createElementNS(ns, "text");
    zoneHigh.setAttribute("x", pad.left + plotW - 10);
    zoneHigh.setAttribute("y", pad.top + 18);
    zoneHigh.setAttribute("text-anchor", "end");
    zoneHigh.setAttribute("fill", "#B5892E");
    zoneHigh.setAttribute("font-size", "10.5");
    zoneHigh.setAttribute("font-weight", "700");
    zoneHigh.textContent = "▲ 超高額・一攫千金ゾーン（数億〜12億円）";
    svg.appendChild(zoneHigh);

    const zoneEasy = document.createElementNS(ns, "text");
    zoneEasy.setAttribute("x", pad.left + 10);
    zoneEasy.setAttribute("y", pad.top + plotH - 12);
    zoneEasy.setAttribute("text-anchor", "start");
    zoneEasy.setAttribute("fill", "#1E6F5C");
    zoneEasy.setAttribute("font-size", "10.5");
    zoneEasy.setAttribute("font-weight", "700");
    zoneEasy.textContent = "◀ 高確率・コツコツゾーン";
    svg.appendChild(zoneEasy);

    // プロット点とラベル
    items.forEach((item) => {
      const cx = scaleX(item.firstProbDenom);
      const cy = scaleY(item.maxPrize);
      const color = CAT_COLORS[item.category] || "#162133";
      const cfg = LABEL_OFFSETS[item.id] || { dx: 9, dy: 4, anchor: "start", short: item.name };

      const g = document.createElementNS(ns, "g");
      g.setAttribute("class", "scatter-point");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${item.name}：最高${item.maxPrizeLabel}、1等確率${item.firstProbLabel}`);

      // 外枠ハロー
      const halo = document.createElementNS(ns, "circle");
      halo.setAttribute("cx", cx);
      halo.setAttribute("cy", cy);
      halo.setAttribute("r", item.maxPrize >= 1000000000 ? "11" : "8.5");
      halo.setAttribute("fill", color);
      halo.setAttribute("fill-opacity", "0.16");
      g.appendChild(halo);

      // 本体ドット
      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", cx);
      dot.setAttribute("cy", cy);
      dot.setAttribute("r", item.maxPrize >= 1000000000 ? "6.5" : "5.2");
      dot.setAttribute("fill", color);
      dot.setAttribute("stroke", "#FFFFFF");
      dot.setAttribute("stroke-width", "1.6");
      g.appendChild(dot);

      // ラベル
      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", cx + cfg.dx);
      label.setAttribute("y", cy + cfg.dy);
      label.setAttribute("text-anchor", cfg.anchor);
      label.setAttribute("fill", "#1B2538");
      label.setAttribute("font-size", "10.5");
      label.setAttribute("font-weight", "600");
      label.textContent = cfg.short;
      g.appendChild(label);

      const showTip = () => {
        if (!tooltip) return;
        tooltip.innerHTML = `
          <strong>${item.name}</strong>
          <div>最高当せん金：<b>${item.maxPrizeLabel}</b></div>
          <div>1等当せん確率：${item.firstProbLabel}</div>
          <div>価格：${item.priceLabel}</div>
          <div style="margin-top:4px;font-size:0.72rem;color:#E6C775;">クリックで全等級の詳細を開く →</div>
        `;
        const rect = wrap.getBoundingClientRect();
        const xPct = cx / W;
        const yPct = cy / H;
        let left = xPct * rect.width + 14;
        let top = yPct * rect.height - 20;
        if (left + 230 > rect.width) left = Math.max(8, xPct * rect.width - 236);
        if (top < 6) top = 6;
        if (top + 110 > rect.height) top = Math.max(6, rect.height - 118);
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
        tooltip.classList.add("is-visible");
      };

      const hideTip = () => {
        if (tooltip) tooltip.classList.remove("is-visible");
      };

      g.addEventListener("mouseenter", showTip);
      g.addEventListener("focus", showTip);
      g.addEventListener("mouseleave", hideTip);
      g.addEventListener("blur", hideTip);
      g.addEventListener("click", () => onSelectLottery(item.id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectLottery(item.id);
        }
      });

      svg.appendChild(g);
    });

    // 既存SVGを差し替え
    const existing = wrap.querySelector("svg");
    if (existing) existing.remove();
    wrap.insertBefore(svg, tooltip);
  }

  function renderRevenueCharts(revenueData, payoutData) {
    const barEl = document.getElementById("revenue-stacked-bar");
    const listEl = document.getElementById("revenue-list");
    const payoutEl = document.getElementById("payout-compare-bars");

    if (barEl) {
      barEl.innerHTML = revenueData
        .map(
          (seg) =>
            `<div class="stacked-seg" style="width:${seg.percent}%;background-color:${seg.color};" title="${seg.label}：${seg.percent}%（${seg.amount}）"></div>`
        )
        .join("");
    }

    if (listEl) {
      listEl.innerHTML = revenueData
        .map(
          (seg) => `
          <li class="revenue-row">
            <span class="revenue-name">
              <span class="revenue-swatch" style="background-color:${seg.color};"></span>
              <span>${seg.label}</span>
            </span>
            <span class="revenue-val">${seg.percent.toFixed(1)}%（${seg.amount}）</span>
          </li>`
        )
        .join("");
    }

    if (payoutEl) {
      payoutEl.innerHTML = payoutData
        .map(
          (row) => `
          <div class="payout-bar-item">
            <div class="payout-bar-head">
              <span>${row.name}</span>
              <strong class="mono">${row.rate.toFixed(1)}%</strong>
            </div>
            <div class="payout-bar-track">
              <div class="payout-bar-fill" style="width:${row.rate}%;background-color:${row.color};"></div>
            </div>
          </div>`
        )
        .join("");
    }
  }

  window.TakarakujiCharts = {
    renderScatterPlot,
    renderRevenueCharts
  };
})();
